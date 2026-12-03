/* WorkSphere AI - static prototype script.
   Front-end only: builds the sidebar, toggles UI, and shows pre-written demo answers.
   No network requests, no backend, no database, no AI model. */

const PAGES = [
  ["dashboard.html", "Dashboard"],
  ["employees.html", "Employees and attendance"],
  ["tasks.html", "Tasks and teams"],
  ["assistant.html", "Ask WorkSphere"],
  ["rules.html", "Rules and alerts"],
  ["documents.html", "Documents"],
];

function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = msg; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(() => (t.hidden = true), 2600);
}

function buildSidebar() {
  const side = document.getElementById("sidebar");
  if (!side) return;
  const here = document.body.dataset.page;
  const links = PAGES.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  side.innerHTML = `
    <a class="brand" href="dashboard.html">WorkSphere AI<span class="dot">.</span></a>
    <div class="company"><b>Evan Textiles Ltd.</b>Owner: Mr. Evan (demo company)</div>
    <nav class="nav" aria-label="Main">${links}</nav>
    <div class="side-foot">
      <span class="pill lime">Prototype: demo data only</span>
      <a href="index.html">Sign out</a>
    </div>`;
  const btn = document.getElementById("menu-btn");
  if (btn) btn.addEventListener("click", () => {
    const open = side.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

function wireDialogs() {
  document.querySelectorAll("[data-open]").forEach(b =>
    b.addEventListener("click", () => document.getElementById(b.dataset.open).showModal()));
  document.querySelectorAll("[data-close]").forEach(b =>
    b.addEventListener("click", () => b.closest("dialog").close()));
  document.querySelectorAll("dialog form").forEach(f =>
    f.addEventListener("submit", e => {
      e.preventDefault(); f.closest("dialog").close();
      toast(f.dataset.toast || "Saved (demo only, nothing is stored)");
    }));
}

function wireToasts() {
  document.querySelectorAll("[data-toast]").forEach(el => {
    if (el.tagName === "FORM") return;
    el.addEventListener("click", () => toast(el.dataset.toast));
  });
  document.querySelectorAll(".switch input").forEach(i =>
    i.addEventListener("change", () => toast(i.checked ? "Rule turned on (demo only)" : "Rule turned off (demo only)")));
}

function wireEmployees() {
  const q = document.getElementById("search"), d = document.getElementById("dept");
  if (!q || !d) return;
  const rows = [...document.querySelectorAll("tbody tr[data-name]")];
  const apply = () => {
    const term = q.value.trim().toLowerCase();
    rows.forEach(r => {
      const okName = r.dataset.name.toLowerCase().includes(term);
      const okDept = d.value === "all" || r.dataset.dept === d.value;
      r.hidden = !(okName && okDept);
    });
  };
  q.addEventListener("input", apply); d.addEventListener("change", apply);
}

/* ---- pre-written chat answers (not AI) ---- */
const ANSWERS = {
  late: {
    q: "Who came late this month?",
    a: `Three people were late more than twice in November.
      <table><thead><tr><th>Employee</th><th>Late days</th><th>Last late</th></tr></thead><tbody>
      <tr><td>Rafi Ahmed</td><td>5</td><td>6 Dec, 9:12</td></tr>
      <tr><td>Imran Hossain</td><td>4</td><td>3 Dec, 9:25</td></tr>
      <tr><td>Kamrul Hasan</td><td>3</td><td>1 Dec, 9:18</td></tr></tbody></table>
      Approved leave days are not counted.
      <div class="src">Source: attendance records, 1 to 30 Nov. Rule: late after 9:10 AM.</div>`
  },
  bn: {
    q: "এই মাসে কে দেরিতে এসেছে?",
    a: `<span class="bn">এই মাসে তিনজন একাধিকবার দেরিতে এসেছেন: রাফি আহমেদ (৫ দিন), ইমরান হোসেন (৪ দিন) এবং কামরুল হাসান (৩ দিন)। অনুমোদিত ছুটির দিন গণনা করা হয়নি।</span>
      <div class="src">Source: attendance records, 1 to 30 Nov.</div>`
  },
  overdue: {
    q: "Which tasks are overdue?",
    a: `Five tasks are overdue.
      <table><thead><tr><th>Task</th><th>Owner</th><th>Due</th></tr></thead><tbody>
      <tr><td>Packing report</td><td>Nusrat Jahan</td><td>5 Dec</td></tr>
      <tr><td>Fabric order check</td><td>Abdul Karim</td><td>4 Dec</td></tr>
      <tr><td>Sewing line audit</td><td>Shirin Sultana</td><td>3 Dec</td></tr>
      <tr><td>Supplier call notes</td><td>Mitu Rahman</td><td>2 Dec</td></tr>
      <tr><td>Stock count</td><td>Kamrul Hasan</td><td>1 Dec</td></tr></tbody></table>
      Two of them are waiting for manager approval.
      <div class="src">Source: task records. Rule: overdue after the deadline passes.</div>`
  },
  team: {
    q: "Which team made the most progress this week?",
    a: `Quality finished the highest share of tasks on time.
      <table><thead><tr><th>Team</th><th>On time</th><th>Open tasks</th></tr></thead><tbody>
      <tr><td>Quality</td><td>91%</td><td>2</td></tr>
      <tr><td>Cutting</td><td>88%</td><td>4</td></tr>
      <tr><td>Packing</td><td>64%</td><td>7</td></tr></tbody></table>
      Packing needs support: it has the most open tasks and two people on approved leave.
      <div class="src">Source: task records and approved leave. This is a suggestion, the owner decides.</div>`
  },
  contract: {
    q: "এই চুক্তিতে কি কোনো অতিরিক্ত জরিমানা আছে?",
    a: `<span class="bn">হ্যাঁ। ধারা ৭.২ অনুযায়ী ডেলিভারি দেরি হলে প্রতিদিন মোট অর্ডার মূল্যের ১% জরিমানা হবে, সর্বোচ্চ ২৫% পর্যন্ত।</span>
      <div class="src">Source: Supplier contract, page 7, clause 7.2. AI-assisted review, not legal advice.</div>`
  },
};

function addMsg(box, cls, html) {
  const m = document.createElement("div");
  m.className = "msg " + cls; m.innerHTML = html;
  box.appendChild(m); box.scrollTop = box.scrollHeight;
}
function ask(box, key) {
  const item = ANSWERS[key]; if (!item) return;
  addMsg(box, "user", item.q);
  setTimeout(() => addMsg(box, "bot", item.a), 350);
}
function wireChat() {
  document.querySelectorAll("[data-chat]").forEach(box => {
    const scope = box.closest("[data-chat-scope]") || document;
    scope.querySelectorAll(".chip[data-ask]").forEach(c =>
      c.addEventListener("click", () => ask(box, c.dataset.ask)));
    const form = scope.querySelector("form.composer");
    if (form) form.addEventListener("submit", e => {
      e.preventDefault();
      const input = form.querySelector("input"); const text = input.value.trim();
      if (!text) return;
      addMsg(box, "user", text.replace(/</g, "&lt;"));
      setTimeout(() => addMsg(box, "bot",
        "This prototype only answers the suggested questions above. The working version will answer from your company data."), 350);
      input.value = "";
    });
  });
}

function wireDocs() {
  const mark = document.getElementById("clause");
  const panel = document.getElementById("clause-panel");
  if (!mark || !panel) return;
  mark.addEventListener("click", () => { panel.hidden = !panel.hidden; });
  mark.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); panel.hidden = !panel.hidden; } });
}

function wireAuth() {
  const tabs = document.querySelectorAll(".tab"); if (!tabs.length) return;
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-selected", x === t));
    document.querySelectorAll(".auth form").forEach(f => (f.hidden = f.id !== t.dataset.form));
  }));
  document.querySelectorAll(".auth form").forEach(f =>
    f.addEventListener("submit", e => { e.preventDefault(); location.href = "dashboard.html"; }));
}

document.addEventListener("DOMContentLoaded", () => {
  buildSidebar(); wireDialogs(); wireToasts(); wireEmployees(); wireChat(); wireDocs(); wireAuth();
});
