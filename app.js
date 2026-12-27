"use strict";
/* ============================================================
   Vibe Coding Arena — INFORMATIQUE LABS
   Phase 1 / démo locale : toutes les données vivent dans le
   navigateur (localStorage). Aucun backend, aucun compte.
   Phase 2 prévue : Supabase (Auth, PostgreSQL, RLS, anti-fraude).
   ============================================================ */

const LS = {
  profile: "vca_profile",
  submissions: "vca_submissions",
  votes: "vca_votes",          // { challengeId: projectId }
  draft: "vca_draft",
  theme: "vca_theme",
};

/* Date limite : 29 décembre 2026, 23h59 Africa/Porto-Novo (UTC+1) */
const DEADLINE = Date.UTC(2026, 11, 29, 22, 59, 0);
const CURRENT_CHALLENGE_ID = "arena-dec-2026";

/* ---------------- Données de démonstration ----------------
   Projets fictifs, clairement étiquetés « Démonstration ».
   Aucun vrai participant n'est inventé. */
const CHALLENGES = [
  {
    id: CURRENT_CHALLENGE_ID,
    title: "Arena de Décembre 2026 — Crée ton outil du quotidien",
    status: "en-cours",
    theme: "Un outil web utile au quotidien, créé avec l'IA : éducation, santé, commerce, sécurité, productivité…",
    start: "25 décembre 2026",
    deadline: "29 décembre 2026, 23h59 (Bénin)",
    categories: "Débutant & Avancé",
    prize: "🏆 Trophée Arena + mise en avant par INFORMATIQUE LABS",
  },
  {
    id: "arena-jan-2027",
    title: "Arena de Janvier 2027 — IA & Éducation",
    status: "a-venir",
    theme: "Des outils d'apprentissage propulsés par l'IA pour les élèves et étudiants.",
    start: "12 janvier 2027",
    deadline: "19 janvier 2027, 23h59 (Bénin)",
    categories: "Débutant & Avancé",
    prize: "🏆 Trophée Arena + mise en avant par INFORMATIQUE LABS",
  },
  {
    id: "arena-fev-2027",
    title: "Arena de Février 2027 — Sécurité & Confiance",
    status: "a-venir",
    theme: "Protéger les utilisateurs : anti-arnaque, mots de passe, vie privée, sensibilisation.",
    start: "9 février 2027",
    deadline: "16 février 2027, 23h59 (Bénin)",
    categories: "Débutant & Avancé",
    prize: "🏆 Trophée Arena + mise en avant par INFORMATIQUE LABS",
  },
  {
    id: "arena-nov-2026",
    title: "Arena de Novembre 2026 — Premier défi",
    status: "termine",
    theme: "Le tout premier challenge de la communauté : une page web qui impressionne.",
    start: "16 novembre 2026",
    deadline: "23 novembre 2026, 23h59 (Bénin)",
    categories: "Débutant & Avancé",
    prize: "🏆 Trophée Arena",
  },
];

const DEMO_PROJECTS = [
  {
    id: "demo-1", demo: true, status: "valide", challengeId: CURRENT_CHALLENGE_ID,
    name: "BudgetKif", slogan: "Ton argent, enfin clair comme de l'eau.",
    description: "Application de suivi de budget pensée pour les étudiants : dépenses en FCFA, catégories simples, alertes avant la fin du mois. Entièrement créée en vibe coding.",
    author: "Équipe Démo Alpha", mode: "equipe", category: "debutant",
    techs: ["HTML", "CSS", "JavaScript"], demoUrl: "https://example.com", github: "",
    baseVotes: 128, submittedAt: "2026-12-26T09:14:00+01:00",
  },
  {
    id: "demo-2", demo: true, status: "valide", challengeId: CURRENT_CHALLENGE_ID,
    name: "PhishGuard Démo", slogan: "Colle un message suspect, il te dit si c'est une arnaque.",
    description: "Analyseur de messages suspects (faux MTN, faux gains, liens piégés) avec score de danger et explications signal par signal. 100 % côté navigateur.",
    author: "Pseudo Démo", mode: "individuel", category: "avance",
    techs: ["JavaScript", "IA générative"], demoUrl: "https://example.com", github: "",
    baseVotes: 164, submittedAt: "2026-12-26T11:02:00+01:00",
  },
  {
    id: "demo-3", demo: true, status: "valide", challengeId: CURRENT_CHALLENGE_ID,
    name: "Révisions Express", slogan: "Tes fiches de révision générées en 30 secondes.",
    description: "Colle ton cours, obtiens une fiche claire, un QCM d'entraînement et un plan de révision avant l'examen.",
    author: "Équipe Démo Beta", mode: "equipe", category: "debutant",
    techs: ["React", "API IA"], demoUrl: "https://example.com", github: "",
    baseVotes: 97, submittedAt: "2026-12-27T08:45:00+01:00",
  },
  {
    id: "demo-4", demo: true, status: "valide", challengeId: CURRENT_CHALLENGE_ID,
    name: "MarchéConnect Démo", slogan: "Le marché du quartier, dans ta poche.",
    description: "Mini-vitrine pour commerçants : catalogue, prix du jour et commande par WhatsApp en un clic.",
    author: "Pseudo Démo 2", mode: "individuel", category: "avance",
    techs: ["Vue", "Tailwind", "WhatsApp API"], demoUrl: "https://example.com", github: "",
    baseVotes: 164, submittedAt: "2026-12-27T15:30:00+01:00",
  },
  {
    id: "demo-hof-1", demo: true, status: "gagnant", challengeId: "arena-nov-2026",
    name: "Portfolio Vivant (démo)", slogan: "Un portfolio qui bouge comme un jeu vidéo.",
    description: "Portfolio interactif avec animations au scroll, élu par le vote public lors du premier challenge.",
    author: "Champion Démo", mode: "individuel", category: "avance",
    techs: ["GSAP", "Three.js"], demoUrl: "https://example.com", github: "",
    baseVotes: 212, submittedAt: "2026-11-20T10:00:00+01:00",
  },
  {
    id: "demo-hof-2", demo: true, status: "gagnant", challengeId: "arena-nov-2026",
    name: "Quiz Éclair (démo)", slogan: "10 questions, 60 secondes, zéro excuse.",
    description: "Jeu de quiz rapide pour réviser en s'amusant, champion de la catégorie Débutant.",
    author: "Équipe Démo Gamma", mode: "equipe", category: "debutant",
    techs: ["HTML", "JavaScript"], demoUrl: "https://example.com", github: "",
    baseVotes: 187, submittedAt: "2026-11-21T09:00:00+01:00",
  },
];

/* ---------------- Utilitaires ---------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

/* Échappement HTML systématique de toute donnée affichée */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function safeUrl(url) {
  try {
    const u = new URL(String(url));
    return (u.protocol === "http:" || u.protocol === "https:") ? u.href : "#";
  } catch { return "#"; }
}
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), 3600);
}

/* ---------------- État ---------------- */
let profile = load(LS.profile, null);
let submissions = load(LS.submissions, []);   // projets soumis localement
let votes = load(LS.votes, {});               // { challengeId: projectId }

function allProjects() {
  return [...DEMO_PROJECTS, ...submissions];
}
function projectVotes(p) {
  const mine = votes[p.challengeId] === p.id ? 1 : 0;
  return (p.baseVotes || 0) + mine;
}
/* Classement : votes décroissants, égalité = soumis le plus tôt d'abord */
function ranked(projects) {
  return [...projects].sort((a, b) =>
    projectVotes(b) - projectVotes(a) ||
    new Date(a.submittedAt) - new Date(b.submittedAt));
}
function rankOf(project) {
  const peers = ranked(allProjects().filter(p =>
    p.challengeId === project.challengeId && (p.status === "valide" || p.status === "gagnant")));
  const i = peers.findIndex(p => p.id === project.id);
  return i >= 0 ? i + 1 : null;
}
const CATEGORY_LABEL = { debutant: "🌱 Débutant", avance: "🔥 Avancé" };
const STATUS_LABEL = {
  "en-cours": ["🟢 En cours", "badge-live"],
  "a-venir": ["📅 À venir", "badge-soon"],
  "vote": ["🗳️ Phase de vote", "badge-vote"],
  "termine": ["🏁 Terminé", "badge-done"],
};

/* ---------------- Rendu : cartes ---------------- */
function challengeCard(c) {
  const [label, cls] = STATUS_LABEL[c.status] || [c.status, ""];
  const count = allProjects().filter(p => p.challengeId === c.id && p.status !== "refuse").length;
  return `<article class="card">
    <div class="badges"><span class="badge ${cls}">${esc(label)}</span>
    <span class="badge">${esc(c.categories)}</span></div>
    <h3>${esc(c.title)}</h3>
    <p class="desc">${esc(c.theme)}</p>
    <p class="meta">📅 Début : ${esc(c.start)}<br>⏰ Limite : ${esc(c.deadline)}<br>
    🎁 ${esc(c.prize)}<br>📦 ${count} projet(s) dans l'arène</p>
    <div class="card-actions">
      ${c.status === "en-cours"
        ? `<a class="btn btn-primary btn-small" href="#participer" data-nav="participer">🚀 Participer</a>
           <a class="btn btn-ghost btn-small" href="#realisations" data-nav="realisations">🗳️ Voter</a>`
        : c.status === "a-venir"
          ? `<button class="btn btn-ghost btn-small" data-remind="${esc(c.id)}">🔔 Me prévenir</button>`
          : `<a class="btn btn-ghost btn-small" href="#halloffame" data-nav="halloffame">🏆 Voir les gagnants</a>`}
    </div>
  </article>`;
}

function projectCard(p, opts = {}) {
  const v = projectVotes(p);
  const rank = rankOf(p);
  const votedHere = votes[p.challengeId];
  const isMyVote = votedHere === p.id;
  const canVote = p.status === "valide" && !votedHere;
  const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "";
  return `<article class="card">
    <div class="badges">
      ${p.demo ? `<span class="badge badge-demo">🧪 Démonstration</span>` : ""}
      <span class="badge">${esc(CATEGORY_LABEL[p.category] || p.category)}</span>
      ${p.status === "gagnant" ? `<span class="badge badge-winner">🏆 Gagnant</span>` : ""}
      ${p.status === "en-attente" ? `<span class="badge badge-pending">⏳ En attente de validation</span>` : ""}
      ${p.status === "refuse" ? `<span class="badge badge-refused">❌ Refusé</span>` : ""}
      ${rank ? `<span class="badge">${medal} Rang #${rank}</span>` : ""}
    </div>
    <h3>${esc(p.name)}</h3>
    ${p.slogan ? `<p class="slogan">« ${esc(p.slogan)} »</p>` : ""}
    <p class="desc">${esc(p.description)}</p>
    <div class="techs">${(p.techs || []).map(t => `<span class="tech">${esc(t)}</span>`).join("")}</div>
    <p class="meta">👤 ${esc(p.author)} · ${p.mode === "equipe" ? "👥 Équipe" : "👤 Individuel"}<br>
    🕐 Soumis le ${esc(new Date(p.submittedAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" }))}</p>
    <div class="card-actions">
      <span class="vote-count">🗳️ ${v} <small>vote${v > 1 ? "s" : ""}</small></span>
      ${p.status === "valide" ? (isMyVote
        ? `<button class="btn btn-ghost btn-small" disabled>✅ Ton vote</button>`
        : `<button class="btn btn-primary btn-small" data-vote="${esc(p.id)}" ${canVote ? "" : "disabled title=\"Tu as déjà voté pour ce challenge\""}>🗳️ Voter</button>`)
        : ""}
      <button class="btn btn-ghost btn-small" data-open="${esc(p.id)}">👁️ Détails</button>
      ${opts.admin && p.status === "en-attente" ? `
        <button class="btn btn-primary btn-small" data-validate="${esc(p.id)}">✅ Valider</button>
        <button class="btn btn-danger btn-small" data-refuse="${esc(p.id)}">❌ Refuser</button>` : ""}
    </div>
  </article>`;
}

/* ---------------- Rendu : vues ---------------- */
function renderStats() {
  const projects = allProjects().filter(p => p.status === "valide" || p.status === "gagnant");
  const totalVotes = projects.reduce((s, p) => s + projectVotes(p), 0);
  const participants = new Set(projects.map(p => p.author)).size;
  const html = `
    <div class="stat"><b data-count="${projects.length}">0</b><small>Projets en lice</small></div>
    <div class="stat"><b data-count="${totalVotes}">0</b><small>Votes du public</small></div>
    <div class="stat"><b data-count="${participants}">0</b><small>Participants / équipes</small></div>
    <div class="stat"><b data-count="${CHALLENGES.length}">0</b><small>Challenges</small></div>`;
  $("#heroStats").innerHTML = html;
  $("#adminStats").innerHTML = html + `
    <div class="stat"><b data-count="${submissions.filter(s => s.status === "en-attente").length}">0</b><small>En attente</small></div>
    <div class="stat"><b data-count="${Object.keys(votes).length}">0</b><small>Mes votes (ce navigateur)</small></div>`;
}

function renderHome() {
  const current = CHALLENGES.find(c => c.id === CURRENT_CHALLENGE_ID);
  $("#homeCurrentChallenge").innerHTML = `<div class="cards" style="grid-template-columns:1fr">${challengeCard(current)}</div>`;
  const popular = ranked(allProjects().filter(p => p.challengeId === CURRENT_CHALLENGE_ID && p.status === "valide")).slice(0, 3);
  $("#homePopular").innerHTML = popular.map(p => projectCard(p)).join("");
  $("#homeUpcoming").innerHTML = CHALLENGES.filter(c => c.status === "a-venir").map(challengeCard).join("");
  $("#homeWinners").innerHTML = allProjects().filter(p => p.status === "gagnant").map(p => projectCard(p)).join("");
  renderStats();
}

let challengeFilter = "tous";
function renderChallenges() {
  const list = CHALLENGES.filter(c => challengeFilter === "tous" || c.status === challengeFilter);
  $("#challengeList").innerHTML = list.length
    ? list.map(challengeCard).join("")
    : `<p class="empty">Aucun challenge dans cette catégorie pour le moment.</p>`;
}

function renderProjects() {
  const q = $("#searchInput").value.trim().toLowerCase();
  const cat = $("#filterCategory").value;
  const status = $("#filterStatus").value;
  const sort = $("#sortSelect").value;
  let list = allProjects().filter(p => p.status === "valide" || p.status === "gagnant");
  if (cat !== "toutes") list = list.filter(p => p.category === cat);
  if (status !== "tous") list = list.filter(p => p.status === status);
  if (q) list = list.filter(p =>
    [p.name, p.slogan, p.description, p.author, ...(p.techs || [])]
      .join(" ").toLowerCase().includes(q));
  if (sort === "votes") list = ranked(list);
  else if (sort === "recent") list.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  else list.sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt));
  $("#projectList").innerHTML = list.map(p => projectCard(p)).join("");
  $("#projectEmpty").classList.toggle("hidden", list.length > 0);
  const myVote = votes[CURRENT_CHALLENGE_ID];
  const votedProject = myVote ? allProjects().find(p => p.id === myVote) : null;
  $("#voteState").innerHTML = votedProject
    ? `✅ Tu as voté pour <strong>${esc(votedProject.name)}</strong> dans le challenge en cours. Un seul vote par personne et par challenge : il n'est pas possible de revoter.`
    : `🗳️ Tu n'as pas encore voté pour le challenge en cours. Choisis bien : <strong>1 seul vote</strong>, sans compte.`;
}

function renderRanking() {
  const list = ranked(allProjects().filter(p =>
    p.challengeId === CURRENT_CHALLENGE_ID && p.status === "valide"));
  const max = Math.max(1, ...list.map(projectVotes));
  $("#rankingList").innerHTML = list.length ? list.map((p, i) => `
    <div class="rank-row${i < 3 ? " podium-" + (i + 1) : ""}">
      <span class="rank-num">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "#" + (i + 1)}</span>
      <div class="rank-info"><b>${esc(p.name)} ${p.demo ? `<span class="badge badge-demo">🧪 Démonstration</span>` : ""}</b>
      <small>${esc(p.author)} · ${esc(CATEGORY_LABEL[p.category] || "")} · soumis le ${esc(new Date(p.submittedAt).toLocaleDateString("fr-FR"))}</small></div>
      <div class="rank-bar"><i style="width:${Math.round(projectVotes(p) / max * 100)}%"></i></div>
      <span class="rank-votes">🗳️ ${projectVotes(p)}</span>
      <button class="btn btn-ghost btn-small" data-open="${esc(p.id)}">👁️</button>
    </div>`).join("")
    : `<p class="empty">Aucun projet validé pour le moment.</p>`;
}

function renderHof() {
  const winners = ranked(allProjects().filter(p => p.status === "gagnant"));
  $("#hofList").innerHTML = winners.length
    ? winners.map(p => projectCard(p)).join("")
    : `<p class="empty">Pas encore de champion. Le prochain, c'est peut-être toi !</p>`;
}

function renderMySubmissions() {
  $("#mySubmissions").innerHTML = submissions.map(p => projectCard(p)).join("");
  $("#mySubmissionsEmpty").classList.toggle("hidden", submissions.length > 0);
}

function renderAdmin() {
  renderStats();
  const pending = submissions.filter(s => s.status === "en-attente");
  $("#adminPending").innerHTML = pending.map(p => projectCard(p, { admin: true })).join("");
  $("#adminPendingEmpty").classList.toggle("hidden", pending.length > 0);
  $("#adminAll").innerHTML = submissions.length ? submissions.map(p => `
    <div class="rank-row">
      <div class="rank-info"><b>${esc(p.name)}</b>
      <small>${esc(p.author)} · ${esc(CATEGORY_LABEL[p.category] || "")} · ${esc(p.status)} · 🗳️ ${projectVotes(p)}</small></div>
      ${p.status === "en-attente" ? `
        <button class="btn btn-primary btn-small" data-validate="${esc(p.id)}">✅ Valider</button>
        <button class="btn btn-danger btn-small" data-refuse="${esc(p.id)}">❌ Refuser</button>` : ""}
      <button class="btn btn-ghost btn-small" data-open="${esc(p.id)}">👁️</button>
    </div>`).join("")
    : `<p class="empty">Aucune soumission locale pour le moment.</p>`;
}

function renderAll() {
  renderHome(); renderChallenges(); renderProjects();
  renderRanking(); renderHof(); renderMySubmissions(); renderAdmin();
  enhanceDesign();
}

/* ---------------- Vote ---------------- */
function vote(projectId) {
  const p = allProjects().find(x => x.id === projectId);
  if (!p || p.status !== "valide") return;
  if (votes[p.challengeId]) {
    toast("🗳️ Tu as déjà voté pour ce challenge : 1 vote par personne.");
    return;
  }
  votes[p.challengeId] = p.id;
  save(LS.votes, votes);
  renderAll();
  toast(`✅ Vote enregistré pour « ${p.name} » ! Classement mis à jour.`);
}

/* ---------------- Fiche projet (modale) ---------------- */
function openProject(projectId) {
  const p = allProjects().find(x => x.id === projectId);
  if (!p) return;
  const rank = rankOf(p);
  const shareText = encodeURIComponent(
    `⚔️ Vibe Coding Arena — vote pour « ${p.name} » ! ${p.slogan || ""} ${safeUrl(p.demoUrl)}`);
  $("#modalContent").innerHTML = `
    <div class="badges">
      ${p.demo ? `<span class="badge badge-demo">🧪 Projet de démonstration</span>` : ""}
      <span class="badge">${esc(CATEGORY_LABEL[p.category] || p.category)}</span>
      ${p.status === "gagnant" ? `<span class="badge badge-winner">🏆 Gagnant</span>` : ""}
      ${rank ? `<span class="badge">Rang #${rank}</span>` : ""}
    </div>
    <h2 id="modalTitle">${esc(p.name)}</h2>
    ${p.slogan ? `<p class="slogan" style="color:var(--accent);font-style:italic">« ${esc(p.slogan)} »</p>` : ""}
    <p class="desc">${esc(p.description)}</p>
    <div class="techs">${(p.techs || []).map(t => `<span class="tech">${esc(t)}</span>`).join("")}</div>
    <p class="meta" style="margin-top:1rem">
      👤 Auteur / équipe : <strong>${esc(p.author)}</strong> (${p.mode === "equipe" ? "équipe" : "individuel"})<br>
      🗳️ Votes du public : <strong>${projectVotes(p)}</strong>${rank ? ` · Rang <strong>#${rank}</strong>` : ""}<br>
      🕐 Soumis le ${esc(new Date(p.submittedAt).toLocaleString("fr-FR", { dateStyle: "full", timeStyle: "short" }))}<br>
      ⚖️ Règle d'égalité : à votes égaux, le projet soumis le plus tôt l'emporte.
    </p>
    <div class="card-actions">
      ${p.status === "valide" ? (votes[p.challengeId] === p.id
        ? `<button class="btn btn-ghost" disabled>✅ Ton vote</button>`
        : `<button class="btn btn-primary" data-vote="${esc(p.id)}" ${votes[p.challengeId] ? "disabled" : ""}>🗳️ Voter pour ce projet</button>`) : ""}
      <a class="btn btn-ghost" href="${esc(safeUrl(p.demoUrl))}" target="_blank" rel="noopener noreferrer">🌐 Voir la démo</a>
      ${p.github ? `<a class="btn btn-ghost" href="${esc(safeUrl(p.github))}" target="_blank" rel="noopener noreferrer">💻 GitHub</a>` : ""}
      <a class="btn btn-ghost" href="https://wa.me/?text=${shareText}" target="_blank" rel="noopener noreferrer">💬 Partager sur WhatsApp</a>
    </div>`;
  $("#modalBackdrop").classList.remove("hidden");
}
function closeModal() { $("#modalBackdrop").classList.add("hidden"); }

/* ---------------- Navigation SPA ---------------- */
const VIEWS = ["accueil", "challenges", "realisations", "classement", "halloffame", "participer", "admin"];
function showView(name) {
  if (!VIEWS.includes(name)) name = "accueil";
  VIEWS.forEach(v => $("#view-" + v).classList.toggle("hidden", v !== name));
  $$(".nav a[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === name));
  $("#nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(enhanceDesign);
}
function route() { showView(location.hash.replace("#", "") || "accueil"); }
window.addEventListener("hashchange", route);

/* ---------------- Compte à rebours ---------------- */
function tickCountdown() {
  const diff = DEADLINE - Date.now();
  const set = (id, v) => { const el = $(id); if (el) el.textContent = String(v).padStart(2, "0"); };
  if (diff <= 0) {
    ["#cd-j", "#cd-h", "#cd-m", "#cd-s"].forEach(id => set(id, 0));
    const label = $(".countdown-label");
    if (label) label.innerHTML = "🏁 <strong>Soumissions terminées</strong> — place au vote public !";
    return;
  }
  set("#cd-j", Math.floor(diff / 86400000));
  set("#cd-h", Math.floor(diff / 3600000) % 24);
  set("#cd-m", Math.floor(diff / 60000) % 60);
  set("#cd-s", Math.floor(diff / 1000) % 60);
}

/* ---------------- Formulaires ---------------- */
function initForms() {
  const profileForm = $("#profileForm");
  if (profile) {
    profileForm.pseudo.value = profile.pseudo || "";
    profileForm.skills.value = profile.skills || "";
    profileForm.github.value = profile.github || "";
    profileForm.link.value = profile.link || "";
  }
  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(profileForm);
    profile = {
      pseudo: String(fd.get("pseudo") || "").trim(),
      skills: String(fd.get("skills") || "").trim(),
      github: String(fd.get("github") || "").trim(),
      link: String(fd.get("link") || "").trim(),
    };
    if (!profile.pseudo) return;
    save(LS.profile, profile);
    const msg = $("#profileMsg");
    msg.textContent = `✅ Profil de « ${profile.pseudo} » enregistré localement.`;
    msg.className = "form-msg ok";
    toast("👤 Profil enregistré !");
  });

  const submitForm = $("#submitForm");
  const draft = load(LS.draft, null);
  if (draft) {
    Object.entries(draft).forEach(([k, v]) => { if (submitForm[k]) submitForm[k].value = v; });
    toggleTeamField();
    const msg = $("#submitMsg");
    msg.textContent = "📝 Brouillon restauré automatiquement.";
    msg.className = "form-msg ok";
  }
  function toggleTeamField() {
    $("#teamField").classList.toggle("hidden", submitForm.mode.value !== "equipe");
  }
  submitForm.mode.addEventListener("change", toggleTeamField);

  $("#draftBtn").addEventListener("click", () => {
    const fd = new FormData(submitForm);
    const data = {};
    fd.forEach((v, k) => { data[k] = String(v); });
    save(LS.draft, data);
    const msg = $("#submitMsg");
    msg.textContent = "📝 Brouillon enregistré dans ce navigateur.";
    msg.className = "form-msg ok";
    toast("📝 Brouillon enregistré.");
  });

  submitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $("#submitMsg");
    if (!profile || !profile.pseudo) {
      msg.textContent = "⚠️ Crée d'abord ton profil (nom / pseudo) avant de soumettre.";
      msg.className = "form-msg err";
      profileForm.pseudo.focus();
      return;
    }
    const fd = new FormData(submitForm);
    const mode = String(fd.get("mode"));
    const team = String(fd.get("team") || "").trim();
    const project = {
      id: "local-" + Date.now().toString(36),
      demo: false,
      status: "en-attente",
      challengeId: CURRENT_CHALLENGE_ID,
      name: String(fd.get("name") || "").trim(),
      slogan: String(fd.get("slogan") || "").trim(),
      description: String(fd.get("description") || "").trim(),
      demoUrl: String(fd.get("demo") || "").trim(),
      github: String(fd.get("github") || "").trim(),
      techs: String(fd.get("techs") || "").split(",").map(s => s.trim()).filter(Boolean).slice(0, 10),
      category: String(fd.get("category")),
      mode,
      author: mode === "equipe" && team ? team : profile.pseudo,
      baseVotes: 0,
      submittedAt: new Date().toISOString(),
    };
    if (!project.name || !project.description || safeUrl(project.demoUrl) === "#") {
      msg.textContent = "⚠️ Vérifie le nom, la description et le lien de démo (URL http/https valide).";
      msg.className = "form-msg err";
      return;
    }
    submissions.unshift(project);
    save(LS.submissions, submissions);
    localStorage.removeItem(LS.draft);
    submitForm.reset();
    toggleTeamField();
    msg.textContent = `🚀 « ${project.name} » soumis ! Statut : en attente de validation par l'administration.`;
    msg.className = "form-msg ok";
    renderAll();
    toast("🚀 Projet soumis, en attente de validation !");
  });
}

/* ---------------- Admin ---------------- */
function setSubmissionStatus(id, status) {
  const s = submissions.find(x => x.id === id);
  if (!s) return;
  s.status = status;
  save(LS.submissions, submissions);
  renderAll();
  toast(status === "valide"
    ? `✅ « ${s.name} » validé : il est maintenant votable dans la galerie !`
    : `❌ « ${s.name} » refusé.`);
}

/* ---------------- Thème ---------------- */
function initTheme() {
  const saved = load(LS.theme, "light");
  document.documentElement.dataset.theme = saved;
  $("#themeBtn").textContent = saved === "dark" ? "☀️" : "🌙";
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    save(LS.theme, next);
    $("#themeBtn").textContent = next === "dark" ? "☀️" : "🌙";
  });
}

/* ---------------- Événements globaux ---------------- */
document.addEventListener("click", (e) => {
  const voteBtn = e.target.closest("[data-vote]");
  if (voteBtn && !voteBtn.disabled) { vote(voteBtn.dataset.vote); closeModal(); return; }
  const openBtn = e.target.closest("[data-open]");
  if (openBtn) { openProject(openBtn.dataset.open); return; }
  const validateBtn = e.target.closest("[data-validate]");
  if (validateBtn) { setSubmissionStatus(validateBtn.dataset.validate, "valide"); return; }
  const refuseBtn = e.target.closest("[data-refuse]");
  if (refuseBtn) { setSubmissionStatus(refuseBtn.dataset.refuse, "refuse"); return; }
  const remindBtn = e.target.closest("[data-remind]");
  if (remindBtn) { toast("🔔 Noté ! (démo locale : aucun e-mail ne sera envoyé)"); return; }
});

$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

$("#burger").addEventListener("click", () => {
  const nav = $("#nav");
  nav.classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", nav.classList.contains("open"));
});

$("#challengeFilters").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-cf]");
  if (!chip) return;
  challengeFilter = chip.dataset.cf;
  $$("#challengeFilters .chip").forEach(c => c.classList.toggle("active", c === chip));
  renderChallenges(); enhanceDesign();
});

["searchInput", "filterCategory", "filterStatus", "sortSelect"].forEach(id => {
  const rerender = () => { renderProjects(); enhanceDesign(); };
  $("#" + id).addEventListener("input", rerender);
  $("#" + id).addEventListener("change", rerender);
});

$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Réinitialiser toutes les données locales de la démo (profil, soumissions, votes, brouillon) ?")) return;
  Object.values(LS).forEach(k => { if (k !== LS.theme) localStorage.removeItem(k); });
  profile = null; submissions = []; votes = {};
  location.reload();
});


/* ---------------- Design : révélations, compteurs, barres, CTA magnétique ---------------- */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = ("IntersectionObserver" in window && !REDUCED_MOTION)
  ? new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
  : null;

function animateCounter(el) {
  const target = Number(el.dataset.count || 0);
  if (REDUCED_MOTION || target === 0) { el.textContent = String(target); return; }
  const duration = 1100, start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function enhanceDesign() {
  // Cartes, lignes de classement et stats générées dynamiquement : révélation en cascade
  $$(".card, .rank-row, .stat").forEach((el, i) => {
    if (!el.classList.contains("reveal")) {
      el.classList.add("reveal");
      el.style.setProperty("--i", String(i % 6));
    }
  });
  $$(".reveal:not(.in)").forEach(el => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("in");
  });
  // Compteurs animés des statistiques
  $$(".stat b[data-count]").forEach(el => {
    if (!el.dataset.counted) { el.dataset.counted = "1"; animateCounter(el); }
  });
  // Barres de classement : remplissage animé depuis 0
  $$(".rank-bar i").forEach(bar => {
    if (bar.dataset.animated) return;
    bar.dataset.animated = "1";
    const target = bar.style.width;
    if (REDUCED_MOTION) return;
    bar.style.width = "0%";
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = target; }));
  });
}

// Parallaxe légère du hero (transform uniquement, souris uniquement)
if (!REDUCED_MOTION && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const hero = $(".hero");
  if (hero) {
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", String((e.clientX - r.left) / r.width - .5));
      hero.style.setProperty("--py", String((e.clientY - r.top) / r.height - .5));
    });
    hero.addEventListener("mouseleave", () => {
      hero.style.setProperty("--px", "0"); hero.style.setProperty("--py", "0");
    });
  }
}

// CTA principal magnétique (souris uniquement)
if (!REDUCED_MOTION && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * 10}px, ${y * 7 - 2}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

// Vidéo de fond du hero (arène officielle) : lecture auto seulement si
// mouvement autorisé, sinon le poster reste en fond (reduced-motion).
// Pause dès que le hero sort de l'écran.
(function initArenaVideo() {
  const video = document.getElementById("arenaVideo");
  if (!video) return;
  if (REDUCED_MOTION) { video.removeAttribute("autoplay"); video.pause(); return; }
  video.muted = true;
  const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) play(); else video.pause(); });
    }, { threshold: 0.08 });
    io.observe(video);
  } else {
    play();
  }
})();

/* ---------------- Démarrage ---------------- */
initTheme();
initForms();
renderAll();
route();
tickCountdown();
setInterval(tickCountdown, 1000);
