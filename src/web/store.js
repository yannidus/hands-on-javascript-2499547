// Tiny JSON-file storage for users and reports. Good for a single server;
// swap for a real database if you need multiple instances.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DATA_DIR = path.resolve(process.env.DATA_DIR || "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const REPORTS_DIR = path.join(DATA_DIR, "reports");

fs.mkdirSync(REPORTS_DIR, { recursive: true });

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

// ---------- passwords ----------

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = (stored || "").split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return expected.length === candidate.length && crypto.timingSafeEqual(candidate, expected);
}

// ---------- users ----------

export const ROLES = ["admin", "member", "viewer"];

export function listUsers() {
  return readJson(USERS_FILE, []);
}

export function publicUser(u) {
  return u && { id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.createdAt };
}

export function findUserByEmail(email) {
  const e = String(email || "").trim().toLowerCase();
  return listUsers().find((u) => u.email === e);
}

export function findUserById(id) {
  return listUsers().find((u) => u.id === id);
}

export function createUser({ email, name, password, role = "member" }) {
  const e = String(email || "").trim().toLowerCase();
  if (!e || !e.includes("@")) throw new Error("A valid email is required.");
  if (!password || password.length < 8) throw new Error("Password must be at least 8 characters.");
  if (!ROLES.includes(role)) throw new Error(`Role must be one of: ${ROLES.join(", ")}.`);
  const users = listUsers();
  if (users.some((u) => u.email === e)) throw new Error("A user with that email already exists.");
  const user = {
    id: crypto.randomUUID(),
    email: e,
    name: String(name || e.split("@")[0]).trim(),
    role,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeJson(USERS_FILE, users);
  return user;
}

export function updateUser(id, changes) {
  const users = listUsers();
  const user = users.find((u) => u.id === id);
  if (!user) throw new Error("User not found.");
  if (changes.role !== undefined) {
    if (!ROLES.includes(changes.role)) throw new Error("Invalid role.");
    user.role = changes.role;
  }
  if (changes.name !== undefined) user.name = String(changes.name).trim();
  if (changes.password !== undefined) {
    if (changes.password.length < 8) throw new Error("Password must be at least 8 characters.");
    user.passwordHash = hashPassword(changes.password);
  }
  writeJson(USERS_FILE, users);
  return user;
}

export function deleteUser(id) {
  writeJson(USERS_FILE, listUsers().filter((u) => u.id !== id));
}

// Create the first admin from env vars if there are no users yet.
export function ensureBootstrapAdmin() {
  if (listUsers().length > 0) return null;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn(
      "No users exist yet. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env and restart to create the first admin."
    );
    return null;
  }
  const user = createUser({ email, password, name: "Admin", role: "admin" });
  console.log(`Created first admin account: ${user.email}`);
  return user;
}

// ---------- reports ----------

function reportFile(id) {
  if (!/^[0-9a-f-]{36}$/.test(id)) throw new Error("Bad report id.");
  return path.join(REPORTS_DIR, `${id}.json`);
}

export function saveReport(report) {
  report.updatedAt = new Date().toISOString();
  writeJson(reportFile(report.id), report);
  return report;
}

export function getReport(id) {
  try {
    return readJson(reportFile(id), null);
  } catch {
    return null;
  }
}

export function listReports() {
  return fs
    .readdirSync(REPORTS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJson(path.join(REPORTS_DIR, f), null))
    .filter(Boolean)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function deleteReport(id) {
  fs.rmSync(reportFile(id), { force: true });
}

// Reports left "running" by a server restart can never finish.
export function markInterruptedReports() {
  for (const r of listReports()) {
    if (r.status === "running" || r.status === "queued") {
      r.status = "failed";
      r.error = "Interrupted by a server restart. Run it again.";
      saveReport(r);
    }
  }
}
