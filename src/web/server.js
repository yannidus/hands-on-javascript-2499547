import "dotenv/config";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { Orchestrator } from "../orchestrator.js";
import { isMockMode } from "../claudeClient.js";
import { reportToMarkdown } from "./markdown.js";
import * as store from "./store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const SESSION_HOURS = Number(process.env.SESSION_HOURS || 12);
const MAX_CONCURRENT_JOBS = Number(process.env.MAX_CONCURRENT_JOBS || 2);
const SECURE_COOKIE = process.env.NODE_ENV === "production";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(__dirname, "public")));

// ---------- sessions ----------

const sessions = new Map(); // token -> { userId, expiresAt }

function readCookie(req, name) {
  const header = req.headers.cookie || "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

function setSessionCookie(res, token, maxAgeSec) {
  const parts = [
    `sid=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSec}`,
  ];
  if (SECURE_COOKIE) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function currentUser(req) {
  const token = readCookie(req, "sid");
  const session = token && sessions.get(token);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return store.findUserById(session.userId) || null;
}

function requireAuth(...roles) {
  return (req, res, next) => {
    const user = currentUser(req);
    if (!user) return res.status(401).json({ error: "Please sign in." });
    if (roles.length && !roles.includes(user.role)) {
      return res.status(403).json({ error: "You don't have permission to do that." });
    }
    req.user = user;
    next();
  };
}

// Simple brute-force guard for the login endpoint.
const loginAttempts = new Map(); // ip -> { count, resetAt }
function tooManyAttempts(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

// ---------- auth routes ----------

app.post("/api/login", (req, res) => {
  if (tooManyAttempts(req.ip)) {
    return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
  }
  const { email, password } = req.body || {};
  const user = store.findUserByEmail(email);
  if (!user || !store.verifyPassword(String(password || ""), user.passwordHash)) {
    return res.status(401).json({ error: "Wrong email or password." });
  }
  loginAttempts.delete(req.ip);
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { userId: user.id, expiresAt: Date.now() + SESSION_HOURS * 3600 * 1000 });
  setSessionCookie(res, token, SESSION_HOURS * 3600);
  res.json({ user: store.publicUser(user) });
});

app.post("/api/logout", (req, res) => {
  const token = readCookie(req, "sid");
  if (token) sessions.delete(token);
  setSessionCookie(res, "", 0);
  res.json({ ok: true });
});

app.get("/api/me", requireAuth(), (req, res) => {
  res.json({ user: store.publicUser(req.user), mockMode: isMockMode() });
});

app.post("/api/me/password", requireAuth(), (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!store.verifyPassword(String(currentPassword || ""), req.user.passwordHash)) {
    return res.status(400).json({ error: "Current password is wrong." });
  }
  try {
    store.updateUser(req.user.id, { password: String(newPassword || "") });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---------- user management (admins) ----------

app.get("/api/users", requireAuth("admin"), (_req, res) => {
  res.json({ users: store.listUsers().map(store.publicUser) });
});

app.post("/api/users", requireAuth("admin"), (req, res) => {
  try {
    const user = store.createUser(req.body || {});
    res.status(201).json({ user: store.publicUser(user) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch("/api/users/:id", requireAuth("admin"), (req, res) => {
  const { role, name, password } = req.body || {};
  if (req.params.id === req.user.id && role && role !== "admin") {
    return res.status(400).json({ error: "You can't remove your own admin role." });
  }
  try {
    const user = store.updateUser(req.params.id, { role, name, password });
    res.json({ user: store.publicUser(user) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/users/:id", requireAuth("admin"), (req, res) => {
  if (req.params.id === req.user.id) {
    return res.status(400).json({ error: "You can't delete your own account." });
  }
  store.deleteUser(req.params.id);
  for (const [token, s] of sessions) if (s.userId === req.params.id) sessions.delete(token);
  res.json({ ok: true });
});

// ---------- report jobs ----------

const STAGE_NAMES = [
  "Intake & Profiling Agent",
  "Market Research Agent",
  "Opportunity Qualification Agent",
  "Outreach Strategy Agent",
  "Introduction & Matchmaking Agent",
  "Relationship Nurture Agent",
];

const queue = [];
let running = 0;

function enqueue(reportId) {
  queue.push(reportId);
  pump();
}

function pump() {
  while (running < MAX_CONCURRENT_JOBS && queue.length) {
    const id = queue.shift();
    running += 1;
    runReport(id).finally(() => {
      running -= 1;
      pump();
    });
  }
}

async function runReport(id) {
  const report = store.getReport(id);
  if (!report) return;
  report.status = "running";
  report.error = null;
  report.stages = [];
  store.saveReport(report);

  try {
    const orchestrator = new Orchestrator();
    const { report: result, stages } = await orchestrator.run(report.intake, {
      onStage: (stage) => {
        report.stages.push({ agent: stage.agent, durationMs: stage.meta.durationMs });
        store.saveReport(report);
      },
    });
    report.result = result;
    report.stages = stages;
    report.status = "complete";
    report.completedAt = new Date().toISOString();
  } catch (err) {
    console.error(`Report ${id} failed:`, err.message);
    report.status = "failed";
    report.error = err.message.split("\n")[0];
  }
  store.saveReport(report);
}

function summarize(r) {
  return {
    id: r.id,
    title: r.title,
    status: r.status,
    error: r.error,
    createdAt: r.createdAt,
    completedAt: r.completedAt,
    createdBy: r.createdBy,
    stagesDone: r.stages?.length || 0,
    stagesTotal: STAGE_NAMES.length,
  };
}

function canModify(user, report) {
  return user.role === "admin" || (user.role === "member" && report.createdBy?.id === user.id);
}

const asList = (v) =>
  Array.isArray(v)
    ? v.map((s) => String(s).trim()).filter(Boolean)
    : String(v || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

function cleanIntake(body) {
  const intake = {
    businessName: String(body.businessName || "").trim(),
    industry: String(body.industry || "").trim(),
    stage: String(body.stage || "").trim(),
    productsAndServices: String(body.productsAndServices || "").trim(),
    teamSize: body.teamSize ? Number(body.teamSize) : undefined,
    currentCustomers: String(body.currentCustomers || "").trim(),
    strengths: asList(body.strengths),
    growthGoals: asList(body.growthGoals),
    constraints: asList(body.constraints),
    successLooksLike: String(body.successLooksLike || "").trim(),
  };
  if (!intake.businessName) throw new Error("Business name is required.");
  if (!intake.productsAndServices) throw new Error("Describe the products and services.");
  if (!intake.growthGoals.length) throw new Error("Add at least one growth goal.");
  return intake;
}

app.get("/api/reports", requireAuth(), (_req, res) => {
  res.json({ reports: store.listReports().map(summarize), stageNames: STAGE_NAMES });
});

app.post("/api/reports", requireAuth("admin", "member"), (req, res) => {
  let intake;
  try {
    intake = cleanIntake(req.body || {});
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
  const report = store.saveReport({
    id: crypto.randomUUID(),
    title: intake.businessName,
    status: "queued",
    intake,
    stages: [],
    result: null,
    error: null,
    createdAt: new Date().toISOString(),
    createdBy: { id: req.user.id, name: req.user.name, email: req.user.email },
  });
  enqueue(report.id);
  res.status(201).json({ report: summarize(report) });
});

app.get("/api/reports/:id", requireAuth(), (req, res) => {
  const report = store.getReport(req.params.id);
  if (!report) return res.status(404).json({ error: "Report not found." });
  res.json({ report, stageNames: STAGE_NAMES, canModify: canModify(req.user, report) });
});

app.get("/api/reports/:id/export.:format", requireAuth(), (req, res) => {
  const report = store.getReport(req.params.id);
  if (!report || report.status !== "complete") {
    return res.status(404).json({ error: "No finished report to export." });
  }
  const base = report.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "report";
  if (req.params.format === "md") {
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${base}-growth-report.md"`);
    return res.send(reportToMarkdown(report));
  }
  if (req.params.format === "json") {
    res.setHeader("Content-Disposition", `attachment; filename="${base}-growth-report.json"`);
    return res.json(report.result);
  }
  res.status(400).json({ error: "Format must be md or json." });
});

app.post("/api/reports/:id/rerun", requireAuth("admin", "member"), (req, res) => {
  const report = store.getReport(req.params.id);
  if (!report) return res.status(404).json({ error: "Report not found." });
  if (!canModify(req.user, report)) return res.status(403).json({ error: "Not allowed." });
  if (report.status === "running" || report.status === "queued") {
    return res.status(409).json({ error: "This report is already being built." });
  }
  report.status = "queued";
  report.error = null;
  store.saveReport(report);
  enqueue(report.id);
  res.json({ report: summarize(report) });
});

app.delete("/api/reports/:id", requireAuth("admin", "member"), (req, res) => {
  const report = store.getReport(req.params.id);
  if (!report) return res.status(404).json({ error: "Report not found." });
  if (!canModify(req.user, report)) return res.status(403).json({ error: "Not allowed." });
  if (report.status === "running") {
    return res.status(409).json({ error: "Wait for the report to finish first." });
  }
  store.deleteReport(report.id);
  res.json({ ok: true });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found." }));

// Single-page app fallback
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

// ---------- start ----------

store.ensureBootstrapAdmin();
store.markInterruptedReports();

app.listen(PORT, () => {
  console.log(`Report app running at http://localhost:${PORT}`);
  if (isMockMode()) {
    console.log("Demo mode: no ANTHROPIC_API_KEY set, so reports use sample AI output.");
  }
});
