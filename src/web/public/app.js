// Single-page front end. Hash routes: #/, #/new, #/report/:id, #/team, #/account

const view = document.getElementById("view");
let me = null;
let pollTimer = null;

const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (iso) => (iso ? new Date(iso).toLocaleString() : "");
const can = (...roles) => me && roles.includes(me.role);

async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== "/api/login") {
    me = null;
    renderLogin();
    throw new Error(data.error || "Please sign in.");
  }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function showError(form, err) {
  const box = form.querySelector(".error");
  if (box) box.textContent = err.message;
}

// ---------- shell ----------

function setShell(visible) {
  document.getElementById("topbar").hidden = !visible;
  if (!visible) return;
  document.getElementById("who").textContent = `${me.name} (${me.role})`;
  for (const a of document.querySelectorAll("[data-role]")) {
    a.hidden = !a.dataset.role.split(" ").includes(me.role);
  }
  const route = location.hash || "#/";
  for (const a of document.querySelectorAll(".topbar nav a")) {
    a.classList.toggle("active", a.getAttribute("href") === route);
  }
}

document.getElementById("logout").addEventListener("click", async () => {
  await api("/api/logout", { method: "POST" }).catch(() => {});
  me = null;
  location.hash = "#/";
  renderLogin();
});

// ---------- login ----------

function renderLogin() {
  clearInterval(pollTimer);
  setShell(false);
  document.getElementById("demo-banner").hidden = true;
  view.innerHTML = `
    <form class="card auth" id="login">
      <h1>Sign in</h1>
      <p class="muted">Only people who've been given access can build reports.</p>
      <label>Email <input name="email" type="email" autocomplete="username" required /></label>
      <label>Password <input name="password" type="password" autocomplete="current-password" required /></label>
      <p><button class="primary" type="submit">Sign in</button></p>
      <div class="error"></div>
    </form>`;
  const form = document.getElementById("login");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/login", { method: "POST", body: formData(form) });
      await boot();
    } catch (err) {
      showError(form, err);
    }
  });
}

// ---------- reports list ----------

async function renderReports() {
  const { reports } = await api("/api/reports");
  view.innerHTML = `
    <div class="row spread">
      <h1>Reports</h1>
      ${can("admin", "member") ? `<a class="btn primary" href="#/new">+ New report</a>` : ""}
    </div>
    <div class="card">
      ${
        reports.length === 0
          ? `<div class="empty">No reports yet.${can("admin", "member") ? ` <a href="#/new">Build the first one.</a>` : ""}</div>`
          : `<table>
              <thead><tr><th>Business</th><th>Status</th><th>Created by</th><th>Created</th></tr></thead>
              <tbody>
                ${reports
                  .map(
                    (r) => `<tr class="clickable" data-id="${esc(r.id)}">
                      <td><strong>${esc(r.title)}</strong></td>
                      <td><span class="pill ${esc(r.status)}">${esc(r.status)}</span>
                        ${r.status === "running" ? `<span class="muted">${r.stagesDone}/${r.stagesTotal}</span>` : ""}</td>
                      <td>${esc(r.createdBy?.name)}</td>
                      <td class="muted">${esc(fmtDate(r.createdAt))}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>`
      }
    </div>`;
  for (const tr of view.querySelectorAll("tr[data-id]")) {
    tr.addEventListener("click", () => (location.hash = `#/report/${tr.dataset.id}`));
  }
  if (reports.some((r) => r.status === "running" || r.status === "queued")) {
    pollTimer = setTimeout(() => location.hash === "#/" && renderReports().catch(() => {}), 3000);
  }
}

// ---------- new report ----------

function renderNew() {
  if (!can("admin", "member")) {
    view.innerHTML = `<div class="card">Your role can view reports but not create them.</div>`;
    return;
  }
  view.innerHTML = `
    <h1>New growth report</h1>
    <p class="muted">Describe the business. The AI agents will profile it, research opportunities,
      score them, plan outreach, and draft introductions. Takes a few minutes.</p>
    <form class="card" id="new-report">
      <div class="grid2">
        <label>Business name * <input name="businessName" required /></label>
        <label>Industry <input name="industry" placeholder="e.g. Custom metal fabrication" /></label>
        <label>Stage <input name="stage" placeholder="e.g. 8 years, profitable, plateaued" /></label>
        <label>Team size <input name="teamSize" type="number" min="1" /></label>
      </div>
      <label>Products & services * <textarea name="productsAndServices" required></textarea></label>
      <label>Current customers <textarea name="currentCustomers"></textarea></label>
      <label>Strengths <span class="hint">(one per line)</span> <textarea name="strengths"></textarea></label>
      <label>Growth goals * <span class="hint">(one per line)</span> <textarea name="growthGoals" required></textarea></label>
      <label>Constraints <span class="hint">(one per line)</span> <textarea name="constraints"></textarea></label>
      <label>What does success look like? <textarea name="successLooksLike"></textarea></label>
      <p class="row">
        <button class="primary" type="submit">Build report</button>
        <button type="button" id="fill-example">Fill with example</button>
      </p>
      <div class="error"></div>
    </form>`;
  const form = document.getElementById("new-report");
  document.getElementById("fill-example").addEventListener("click", () => {
    const ex = {
      businessName: "Rivera & Sons Precision Metalworks",
      industry: "Custom metal fabrication / light manufacturing",
      stage: "8 years in operation, profitable but growth has plateaued",
      teamSize: 14,
      productsAndServices: "CNC machining and custom metal fabrication for small-batch and prototype orders",
      currentCustomers: "Local small businesses and individual engineers, word-of-mouth driven",
      strengths: "Fast turnaround on small-batch orders\nIn-house tool-and-die expertise\nStrong quality reputation",
      growthGoals: "Land an enterprise or mid-market manufacturing contract within 12 months\nFind a strategic supplier to reduce material costs\nExplore a growth loan for a second CNC line",
      constraints: "Limited BD budget\nRegional (Midwest US)",
      successLooksLike: "A signed supply agreement with one enterprise customer plus an investor introduction",
    };
    for (const [k, v] of Object.entries(ex)) form.elements[k].value = v;
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      const { report } = await api("/api/reports", { method: "POST", body: formData(form) });
      location.hash = `#/report/${report.id}`;
    } catch (err) {
      showError(form, err);
      btn.disabled = false;
    }
  });
}

// ---------- single report ----------

async function renderReport(id) {
  const { report, stageNames, canModify } = await api(`/api/reports/${encodeURIComponent(id)}`);
  const busy = report.status === "running" || report.status === "queued";
  const r = report.result;

  const actions = `
    <div class="row">
      ${report.status === "complete"
        ? `<a class="btn" href="/api/reports/${esc(report.id)}/export.md">Download Markdown</a>
           <a class="btn" href="/api/reports/${esc(report.id)}/export.json">Download JSON</a>
           <button id="print">Print / PDF</button>`
        : ""}
      ${canModify && !busy ? `<button id="rerun">Rebuild</button><button class="danger" id="delete">Delete</button>` : ""}
    </div>`;

  let body = "";
  if (busy) {
    const done = report.stages.length;
    body = `<div class="card"><h2>Building report…</h2>
      <ul class="progress">${stageNames
        .map((n, i) => `<li class="${i < done ? "done" : i === done && report.status === "running" ? "current" : "todo"}">${esc(n)}</li>`)
        .join("")}</ul></div>`;
  } else if (report.status === "failed") {
    body = `<div class="card"><h2>Build failed</h2><p class="error">${esc(report.error)}</p></div>`;
  } else if (r) {
    body = renderResult(r);
  }

  view.innerHTML = `
    <p><a href="#/">← All reports</a></p>
    <div class="row spread">
      <div><h1>${esc(report.title)}</h1>
        <p class="muted">By ${esc(report.createdBy?.name)} · ${esc(fmtDate(report.createdAt))}
          · <span class="pill ${esc(report.status)}">${esc(report.status)}</span></p></div>
      ${actions}
    </div>
    ${body}`;

  view.querySelector("#print")?.addEventListener("click", () => window.print());
  view.querySelector("#rerun")?.addEventListener("click", async () => {
    await api(`/api/reports/${report.id}/rerun`, { method: "POST" });
    renderReport(id);
  });
  view.querySelector("#delete")?.addEventListener("click", async () => {
    if (!confirm(`Delete the report for ${report.title}?`)) return;
    await api(`/api/reports/${report.id}`, { method: "DELETE" });
    location.hash = "#/";
  });

  if (busy) {
    pollTimer = setTimeout(() => location.hash === `#/report/${id}` && renderReport(id).catch(() => {}), 2000);
  }
}

function renderResult(r) {
  const p = r.clientProfile || {};
  const ul = (items) => `<ul>${(items || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  return `
    <div class="card">
      <h2>Client profile</h2>
      <p><strong>${esc(p.industry)}</strong> · ${esc(p.stage)}</p>
      <p>${esc(p.summary)}</p>
      <div class="grid2">
        <div><h3>Strengths</h3>${ul(p.strengths)}</div>
        <div><h3>Growth goals</h3>${ul(p.growthGoals)}</div>
      </div>
      <h3>Constraints</h3>${ul(p.constraints)}
      <h3>Ideal profiles</h3>
      <ul>
        <li><strong>Partner:</strong> ${esc(p.idealPartnerProfile)}</li>
        <li><strong>Customer:</strong> ${esc(p.idealCustomerProfile)}</li>
        <li><strong>Investor:</strong> ${esc(p.idealInvestorProfile)}</li>
        <li><strong>Supplier:</strong> ${esc(p.idealSupplierProfile)}</li>
      </ul>
    </div>

    <div class="card">
      <h2>Qualified opportunities</h2>
      <table>
        <thead><tr><th>Name</th><th>Category</th><th>Fit</th><th>Feasibility</th><th>Value</th><th>Call</th><th>Why</th></tr></thead>
        <tbody>${(r.qualifiedShortlist || [])
          .map(
            (o) => `<tr><td><strong>${esc(o.name)}</strong></td><td>${esc(o.category)}</td>
              <td class="score">${esc(o.fitScore)}/10</td><td class="score">${esc(o.feasibilityScore)}/10</td>
              <td>${esc(o.estimatedValue)}</td><td><span class="pill ${esc(o.recommendation)}">${esc(o.recommendation)}</span></td>
              <td class="muted">${esc(o.reasoning)}</td></tr>`
          )
          .join("")}</tbody>
      </table>
    </div>

    <div class="card">
      <h2>Outreach plans</h2>
      ${(r.outreachPlans || [])
        .map(
          (pl) => `<h3>${esc(pl.name)}</h3>
            <ul><li><strong>Channel:</strong> ${esc(pl.channel)}</li>
            <li><strong>Value proposition:</strong> ${esc(pl.valueProposition)}</li>
            <li><strong>Timing:</strong> ${esc(pl.suggestedTiming)}</li>
            <li><strong>Risks:</strong> ${esc(pl.riskNotes)}</li></ul>`
        )
        .join("") || `<p class="muted">No opportunities marked "pursue".</p>`}
    </div>

    <div class="card">
      <h2>Draft introductions</h2>
      ${(r.introductions || [])
        .map(
          (i) => `<div class="intro"><h3>${esc(i.name)}</h3>
            <p><strong>Subject:</strong> ${esc(i.subject)}</p>
            <pre>${esc(i.message)}</pre>
            <p><strong>Call to action:</strong> ${esc(i.callToAction)}<br />
            <strong>If no reply:</strong> ${esc(i.followUpSuggestion)}</p></div>`
        )
        .join("")}
    </div>

    <div class="card">
      <h2>Relationship next steps</h2>
      <table><thead><tr><th>Name</th><th>Status</th><th>Next step</th></tr></thead>
      <tbody>${(r.relationships || [])
        .map((x) => `<tr><td>${esc(x.name)}</td><td><span class="pill">${esc(x.status)}</span></td><td>${esc(x.nextStep)}</td></tr>`)
        .join("")}</tbody></table>
    </div>`;
}

// ---------- team (admins) ----------

async function renderTeam() {
  if (!can("admin")) {
    view.innerHTML = `<div class="card">Only admins can manage access.</div>`;
    return;
  }
  const { users } = await api("/api/users");
  view.innerHTML = `
    <h1>Team access</h1>
    <div class="card">
      <p class="muted"><strong>Admin</strong>: everything, including managing people ·
        <strong>Member</strong>: build reports, edit their own ·
        <strong>Viewer</strong>: read and download reports only</p>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
        <tbody>${users
          .map(
            (u) => `<tr data-id="${esc(u.id)}"><td>${esc(u.name)}</td><td>${esc(u.email)}</td>
              <td><select class="role" ${u.id === me.id ? "disabled" : ""}>
                ${["admin", "member", "viewer"].map((r) => `<option ${r === u.role ? "selected" : ""}>${r}</option>`).join("")}
              </select></td>
              <td>${u.id === me.id ? `<span class="muted">you</span>` : `<button class="danger remove">Remove</button>`}</td></tr>`
          )
          .join("")}</tbody>
      </table>
    </div>
    <form class="card" id="add-user">
      <h2>Give someone access</h2>
      <div class="grid2">
        <label>Name <input name="name" /></label>
        <label>Email * <input name="email" type="email" required /></label>
        <label>Temporary password * <span class="hint">(8+ characters, share it privately)</span>
          <input name="password" type="text" minlength="8" required /></label>
        <label>Role <select name="role"><option>member</option><option>viewer</option><option>admin</option></select></label>
      </div>
      <p><button class="primary" type="submit">Add person</button></p>
      <div class="error"></div>
    </form>`;

  for (const tr of view.querySelectorAll("tr[data-id]")) {
    const id = tr.dataset.id;
    tr.querySelector(".role")?.addEventListener("change", async (e) => {
      try {
        await api(`/api/users/${id}`, { method: "PATCH", body: { role: e.target.value } });
      } catch (err) {
        alert(err.message);
        renderTeam();
      }
    });
    tr.querySelector(".remove")?.addEventListener("click", async () => {
      if (!confirm("Remove this person's access?")) return;
      await api(`/api/users/${id}`, { method: "DELETE" });
      renderTeam();
    });
  }
  const form = document.getElementById("add-user");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/users", { method: "POST", body: formData(form) });
      renderTeam();
    } catch (err) {
      showError(form, err);
    }
  });
}

// ---------- account ----------

function renderAccount() {
  view.innerHTML = `
    <h1>Your account</h1>
    <div class="card"><p>${esc(me.name)} · ${esc(me.email)} · <span class="pill">${esc(me.role)}</span></p></div>
    <form class="card" id="pw">
      <h2>Change password</h2>
      <label>Current password <input name="currentPassword" type="password" required /></label>
      <label>New password <input name="newPassword" type="password" minlength="8" required /></label>
      <p><button class="primary" type="submit">Update password</button></p>
      <div class="error"></div>
    </form>`;
  const form = document.getElementById("pw");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/me/password", { method: "POST", body: formData(form) });
      form.reset();
      form.querySelector(".error").textContent = "";
      alert("Password updated.");
    } catch (err) {
      showError(form, err);
    }
  });
}

// ---------- router ----------

async function route() {
  clearTimeout(pollTimer);
  if (!me) return renderLogin();
  setShell(true);
  const hash = location.hash || "#/";
  try {
    if (hash === "#/new") return renderNew();
    if (hash === "#/team") return await renderTeam();
    if (hash === "#/account") return renderAccount();
    const m = hash.match(/^#\/report\/([\w-]+)$/);
    if (m) return await renderReport(m[1]);
    return await renderReports();
  } catch (err) {
    if (me) view.innerHTML = `<div class="card error">${esc(err.message)}</div>`;
  }
}

async function boot() {
  try {
    const data = await api("/api/me");
    me = data.user;
    document.getElementById("demo-banner").hidden = !data.mockMode;
    route();
  } catch {
    renderLogin();
  }
}

window.addEventListener("hashchange", route);
boot();
