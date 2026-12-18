const $ = (selector) => document.querySelector(selector);
const main = $("main"),
  modal = $("dialog");
const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");
const names = ["Jour 10", "Jour 20", "Jour 27", "Révision finale"];
const letters = "ABCDE";
const title = (i) => "Examen blanc " + (i + 1);
const label = (s) => title(s.exam) + (s.revision ? " · Révision" : "");
const pad = (n) => String(n).padStart(2, "0");
function time(ms) {
  const secs = Math.floor(Math.max(0, ms) / 1000);
  return [Math.floor(secs / 3600), Math.floor(secs / 60) % 60, secs % 60]
    .map(pad)
    .join(":");
}
const btn = (action, txt, style = "btn", attrs = "") =>
  `<button class="${style}" data-action="${action}" ${attrs}>${txt}</button>`;
const back = (action, txt) => btn(action, icon("left") + txt, "link");
const key = "pieges-pmp-v1";
let db = { active: {}, history: [] },
  session,
  view,
  filter,
  topic;
try {
  db = JSON.parse(localStorage.getItem(key)) || db;
} catch {
  $("#warning").hidden = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    $("#warning").hidden = false;
  }
}
window.addEventListener("storage", (event) => {
  if (event.key === key && event.newValue !== JSON.stringify(db))
    location.reload();
});
function page(name, html, keep = false) {
  view = name;
  $("nav").innerHTML =
    btn(
      "home",
      icon("book") + "Examens blancs",
      name === "home" || name === "exam" ? "active" : "",
    ) +
    btn(
      "history",
      icon("chart") + "Mes résultats",
      ["results", "history"].includes(name) ? "active" : "",
    );
  main.innerHTML = html;
  if (!keep) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function popup(heading, html) {
  modal.innerHTML = `<div class="row"><h2 id="modalTitle">${heading}</h2>${btn("close", icon("close"), "plain", 'aria-label="Fermer"')}</div>${html}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
$(".guide").insertAdjacentHTML("afterbegin", icon("help"));
function home() {
  page(
    "home",
    `
 <section class="hero">
 <div class="rays"></div><img src="assets/manager.webp" alt="">
 <div class="intro"><span class="sticker">${icon("bolt")} Bonus n° 1</span>
 <h1>Examens blancs <em>PMP</em></h1>
 <p>Entraînez-vous en conditions réelles, repérez vos erreurs et retrouvez les fiches à réviser.</p></div>
 </section>
 <div class="row choose"><h2>Choisissez votre examen</h2><span>4 examens <b>•</b> 720 questions</span></div>
 <section class="cards">${names
   .map((name, i) => {
     const s = db.active[i],
       last = db.history.find((r) => r.exam === i && !r.revision);
     const count = s?.ids.filter((id) =>
       complete(BANK.exams[i][id], s.answers[id]),
     ).length;
     return `<article class="exam c${i}"><div class="cover"><strong>0${i + 1}</strong>${illustration(i)}</div>
 <div class="inside"><h3>${title(i)}</h3>
 <div class="meta">${icon("paper")}180 questions <i></i>${icon("clock")}4 h</div>
 ${s ? `<p>${s.revision ? "Révision" : "En cours"} · ${count}/${s.ids.length} réponses</p>` : last ? `<p>Dernier score · ${stats(last).percent} %</p>` : ""}
 ${btn("open:" + i, (s ? "Reprendre" : last ? "Recommencer" : "Commencer") + icon("right"), "btn wide", 'aria-label="' + (s ? "Reprendre" : "Commencer") + " l’examen " + (i + 1) + '"')}</div></article>`;
   })
   .join("")}</section>
 <div class="hint">${icon("save")} Progression enregistrée automatiquement sur ce navigateur.</div>`,
  );
}
function guide() {
  popup(
    "Mode d’emploi",
    `<h3>Votre plan sur 30 jours</h3><p>Passez les examens 1, 2 et 3 aux jours 10, 20 et 27. Gardez le quatrième pour la révision finale.</p>
 <h3>Pendant l’examen</h3><p>Visez 80 minutes par partie. Utilisez la grille pour revenir sur les questions marquées avant de valider chaque partie. Après validation, vos réponses sont définitives.</p>
 <p>En mode chronométré, les 4 heures continuent de s’écouler même si vous fermez la page, sauf pendant les deux pauses de 10 minutes. En mode libre, travaillez à votre rythme.</p>
 <h3>Comprendre votre score</h3><p>Chaque bonne réponse vaut un point. Une réponse vide, incomplète ou partiellement correcte vaut zéro. Le pourcentage est un repère d’entraînement.</p><p>Consultez « Mes résultats » pour retrouver vos erreurs, les explications et les numéros des fiches dans <b>Les Pièges du PMP</b>.</p>
 <p>Vos données restent dans ce navigateur. Les effacer supprime aussi votre historique.</p>${btn("close", "Compris", "btn primary wide")}`,
  );
}
function configure(i) {
  if (db.active[i]) {
    session = db.active[i];
    if (!session.since) session.since = Date.now();
    run();
    return;
  }
  popup(
    title(i),
    `<p>180 questions en 3 parties · ${names[i]}</p>
 <h3>Choisissez votre mode</h3>
 <label class="mode"><input name="mode" type="radio" checked value="timed">${icon("clock")}<span><b>Chronométré · 4 h</b>Deux pauses de 10 min hors chronomètre. Le temps continue si vous quittez la page.</span></label>
 <label class="mode"><input name="mode" type="radio" value="free">${icon("infinity")}<span><b>Sans limite de temps</b>Avancez à votre rythme et reprenez quand vous le souhaitez.</span></label>
 <p>Le corrigé sera disponible à la fin de l’examen.</p>${btn("start:" + i, "Démarrer l’examen" + icon("right"), "btn wide primary")}`,
  );
}
function start(i, timed, ids) {
  modal.close();
  session = db.active[i] = createSession(i, timed, ids);
  save();
  run();
}
function section(s) {
  const from = s.part * 60,
    end = s.revision ? s.ids.length : from + 60;
  return { from, end, ids: s.ids.slice(from, end) };
}
function run() {
  if (tick()) return;
  const s = session,
    { from, end } = section(s);
  if (s.rest) {
    page(
      "exam",
      `<section class="panel center"><span class="sticker">${icon("coffee")}Pause ${s.part}</span><h1>Soufflez un peu !</h1>
 <p>La partie ${s.part} est validée. ${s.timed ? "Le chronomètre repartira automatiquement à la fin de la pause." : "Prenez le temps dont vous avez besoin."}</p>
 ${s.timed ? '<h2 id="timer"></h2>' : ""}${btn("resume", "Passer à la partie " + (s.part + 1) + icon("right"), "btn primary")}</section>`,
    );
    tick();
    return;
  }
  const id = s.ids[s.at],
    q = BANK.exams[s.exam][id],
    marked = s.flags[id];
  view = "exam";
  page(
    "exam",
    `<div class="workspace">
 <div class="row toolbar">${back("leave", "Quitter")}<strong>${label(s)} ${s.revision ? "" : " · Partie " + (s.part + 1) + "/3"}</strong><b class="timer">${icon("clock")}${s.timed ? '<span id="timer"></span>' : "Temps libre"}</b></div>
 <div class="bar"><div style="width:${((s.at + 1) / s.ids.length) * 100}%"></div></div>
 <section class="panel">
 <div class="row tools"><b>Question ${s.at + 1} / ${s.ids.length}</b>
 ${btn("flag", icon("flag") + (marked ? "Marquée" : "Marquer"), marked ? "link marked" : "link", 'aria-pressed="' + !!marked + '"')}${btn("grid", icon("grid") + "Grille", "link")}</div>
 ${questionText(q)}
 <div id="answers"></div>
 <div class="row moves">${btn("prev", icon("left") + "Précédente", "btn", s.at === from ? "disabled" : "")}
 ${btn("next", (s.at + 1 < end ? "Suivante" : end === s.ids.length ? "Terminer" : "Valider la partie") + icon("right"), "btn primary")}</div>
 </section><div class="row under">${btn("leave", "Enregistrer et quitter", "link")}${btn("finish", "Terminer maintenant", "link")}</div></div>`,
  );
  paintAnswers();
  tick();
}
function questionText(q) {
  return (
    (q.story
      ? `<details ${view !== "exam" || session.at === 0 || BANK.exams[session.exam][session.ids[session.at - 1]]?.story !== q.story ? "open" : ""} class="case"><summary>${q.chart ? "Contexte" : "Étude de cas"}</summary>${q.story}</details>`
      : "") +
    `<h2 class="prompt">${q.prompt}</h2>` +
    (q.chart ? chart(q.chart) : "")
  );
}
function current() {
  const s = session,
    id = s.ids[s.at],
    q = BANK.exams[s.exam][id];
  return { s, id, q, a: s.answers[id] ?? [] };
}
function paintAnswers() {
  const { a, q } = current();
  const match = q.items.length,
    multi = q.correct.length > 1;
  $("#answers").innerHTML =
    `<p class="instruction">${match ? "Associez chaque élément à une lettre." : multi ? "Choisissez 2 réponses · " + a.length + "/2" : "Choisissez une réponse."}</p>` +
    q.options
      .map((v, j) => {
        const l = letters[j],
          chosen = a.includes(l);
        const text = `<b>${l}</b><span>${v}</span>`;
        return match
          ? `<div class="pair">${text}</div>`
          : btn(
              "pick:" + j,
              text + (chosen ? icon("check") : ""),
              "option" + (chosen ? " picked" : ""),
              'aria-pressed="' +
                chosen +
                '" ' +
                (!chosen && multi && a.length === 2 ? "disabled" : ""),
            );
      })
      .join("") +
    q.items
      .map(
        (item, j) =>
          `<label class="pair">${j + 1}. ${item}<select data-index="${j}" aria-label="Association ${j + 1}"><option value="">—</option>${q.options.map((_, k) => `<option ${a[j] === letters[k] ? "selected" : ""}>${letters[k]}</option>`).join("")}</select></label>`,
      )
      .join("");
}
function pick(j) {
  const { a, q, s, id } = current(),
    l = letters[j];
  s.answers[id] = a.includes(l)
    ? a.filter((x) => x !== l)
    : q.correct.length === 1
      ? [l]
      : [...a, l].sort();
  save();
  paintAnswers();
  $(`[data-action="pick:${j}"]`).focus({ preventScroll: true });
}
modal.addEventListener("click", (e) => {
  if (e.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (
    e.clientX < box.left ||
    e.clientX > box.right ||
    e.clientY < box.top ||
    e.clientY > box.bottom
  )
    modal.close();
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.matches("[data-index]") && !tick()) {
    const { s, id, a } = current();
    if (el.value && a.includes(el.value)) a[a.indexOf(el.value)] = "";
    a[el.dataset.index] = el.value;
    s.answers[id] = a;
    save();
    paintAnswers();
    $(`[data-index="${el.dataset.index}"]`).focus({ preventScroll: true });
  }
  if (el.id === "topic") {
    topic = el.value;
    review();
  }
  if (el.id === "filter") {
    filter = el.value;
    review();
  }
});
function grid() {
  const s = session,
    { from, ids } = section(s);
  popup(
    "Grille des questions",
    `<p>Réponses en violet · Questions marquées en jaune</p><div class="grid">${ids.map((id, i) => btn("go:" + (from + i), i + 1 + from, "cell " + (complete(BANK.exams[s.exam][id], s.answers[id]) ? "filled " : "") + (s.flags[id] ? "marked " : "") + (from + i === s.at ? "here" : ""))).join("")}</div><br>${btn("validate", from + ids.length === s.ids.length ? "Terminer l’examen" : "Valider la partie", "btn wide primary")}`,
  );
}
function confirmEnd(all) {
  const s = session,
    { ids, end } = section(s);
  all = all || end === s.ids.length;
  const list = all ? s.ids : ids;
  const empty = list.filter(
    (id) => !complete(BANK.exams[s.exam][id], s.answers[id]),
  ).length;
  popup(
    all
      ? "Terminer " + (s.revision ? "la révision ?" : "l’examen ?")
      : "Valider la partie " + (s.part + 1) + " ?",
    `
 <p><b>${plural(empty, "question")}</b> sans réponse complète sur ${list.length}. Chaque réponse manquante vaut zéro.</p>
 <p>Questions marquées dans cette partie : ${ids.filter((id) => s.flags[id]).length}. Après validation, vous ne pourrez plus modifier vos réponses.</p>
 ${all ? "" : "<p>Une pause de 10 minutes vous sera proposée.</p>"}
 <div class="row">${btn("grid", "Vérifier")}${btn(all ? "submit" : "pause", all ? "Voir mon résultat" : "Valider", "btn primary")}</div>`,
  );
}
function tick() {
  const s = session;
  if (!s || s.done || !s.timed) return false;
  if (s.rest && s.rest <= Date.now()) {
    resumeSession(s);
    save();
    run();
    return true;
  }
  const left = s.rest ? s.rest - Date.now() : DURATION - elapsed(s);
  if (left <= 0) {
    finish(true);
    return true;
  }
  if ($("#timer")) $("#timer").textContent = time(left + 999);
  return false;
}
setInterval(() => {
  if (view === "exam") tick();
  if (expireInactive()) {
    if (view === "history") historyPage();
    else if (view === "home") home();
  }
}, 500);
function archive(s, timeout, done) {
  s.elapsed = timeout ? DURATION : elapsed(s);
  s.done = done;
  s.timeout = timeout;
  db.history.unshift(s);
  delete db.active[s.exam];
}
function expireInactive() {
  let changed = false;
  for (const s of Object.values(db.active)) {
    if (!s.timed || (view === "exam" && s === session)) continue;
    const end = (s.rest || s.since) + DURATION - s.elapsed;
    if (Date.now() >= end) {
      archive(s, true, end);
      changed = true;
    }
  }
  if (changed) {
    db.history.sort((a, b) => b.done - a.done);
    save();
  }
  return changed;
}
function finish(timeout = false) {
  modal.close();
  archive(session, timeout, Date.now());
  save();
  results(0);
}
function leave(action) {
  modal.close();
  if (!session.timed && !session.rest) {
    session.elapsed = elapsed(session);
    session.since = null;
  }
  save();
  action === "history" ? historyPage() : home();
}
function date(s) {
  return new Date(s.done).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
function historyPage() {
  page(
    "history",
    `<h1>Mes résultats</h1><p>Vos tentatives sur ce navigateur, de la plus récente à la plus ancienne.</p>
 ${
   db.history
     .map((s, i) => {
       const r = stats(s);
       return `<div class="panel row record"><strong>${r.percent} %</strong><div><h3>${label(s)}</h3>${date(s)} · ${r.score}/${r.total} · ${s.timed ? "Chronométré" : "Temps libre"}</div>${btn("result:" + i, "Voir le bilan" + icon("right"))}</div>`;
     })
     .join("") ||
   `<section class="panel center"><h2>Aucun examen terminé</h2><p>Votre premier bilan apparaîtra ici dès que vous aurez terminé une épreuve.</p>${btn("home", "Choisir un examen", "btn primary")}</section>`
 }`,
  );
}
function results(index) {
  session = db.history[index];
  const s = session,
    r = stats(s);
  filter = r.errors.length ? "errors" : "all";
  topic = "";
  page(
    "results",
    `${back("history", "Mes résultats")}
 <div class="row report-heading"><h1>Bilan · ${label(s)}</h1>${btn("print", "Imprimer le bilan", "btn")}</div><p>${date(s)} · ${s.timed ? time(s.elapsed) + " de travail" : "Temps libre"}${s.timeout ? " · Temps écoulé, examen terminé automatiquement." : ""}</p>
 <div class="report">
 <section class="panel summary"><h3>Votre score</h3><strong>${r.percent} %</strong>
 <b>${r.score} / ${r.total} bonnes réponses</b>
 <p>${plural(r.wrong.length, "erreur")} · ${plural(r.skipped.length, "question")} sans réponse complète</p></section>
 <section class="panel"><h3>Résultats par domaine</h3>
 ${r.domains.map((d) => `<div class="row domain"><b>${d.name}</b><span>${d.ok}/${d.total} · ${Math.round((d.ok / d.total) * 100)} %</span></div><div class="bar"><div style="width:${(d.ok / d.total) * 100}%"></div></div>`).join("")}</section></div>
 <section class="panel priorities"><h2>${r.wrong.length ? "Vos priorités de révision" : r.skipped.length ? "Questions à compléter" : "Bravo, tout est juste !"}</h2>
 ${
   r.errors.length
     ? `<p>${r.wrong.length ? "Les thèmes sont classés par nombre d’erreurs sur les questions auxquelles vous avez répondu." : "Les thèmes ci-dessous restent à évaluer."} ${r.skipped.length ? "Les questions sans réponse complète valent zéro, mais ne permettent pas de juger votre maîtrise." : ""} Retrouvez les fiches indiquées dans <b>Les Pièges du PMP</b>.</p>
 ${r.groups
   .filter((g) => g.miss)
   .map((g, i) => {
     const t = BANK.tasks[g.name];
     return (
       (i === 3 ? "<details><summary>Autres thèmes à revoir</summary>" : "") +
       `<button class="priority" data-action="topic:${g.name}"><b>${g.name}</b><span><strong>${t.name}</strong>L’essentiel ${g.name} · Pièges ${t.traps}</span><strong>${g.wrong ? plural(g.wrong, "erreur") : "À compléter"}<small>${g.ok + g.wrong}/${g.total} traitées</small></strong>${icon("right")}</button>`
     );
   })
   .join("")}${r.groups.filter((g) => g.miss).length > 3 ? "</details>" : ""}
 <br>${r.errors.length < 180 && !db.active[s.exam] ? btn("retry", "Refaire les questions manquées" + icon("right"), "btn primary") : btn("open:" + s.exam, db.active[s.exam] ? "Reprendre la session en cours" : "Recommencer l’examen", "btn primary")}`
     : btn("home", "Choisir un examen", "btn primary")
 }</section>
 <h2 id="correction">Corrigé détaillé</h2><div id="review"></div>`,
  );
  review();
}
function review() {
  const s = session,
    r = stats(s),
    qs = BANK.exams[s.exam];
  const lists = {
    errors: ["À revoir", r.errors],
    wrong: ["Incorrectes", r.wrong],
    skipped: ["Incomplètes", r.skipped],
    flags: ["Marquées", s.ids.filter((id) => s.flags[id])],
    all: ["Toutes", s.ids],
  };
  const ids = lists[filter][1].filter((id) => !topic || qs[id].code === topic);
  $("#review").innerHTML =
    `<div class="filters"><select id="filter" aria-label="Réponses">${Object.entries(
      lists,
    )
      .map(
        ([k, [name, list]]) =>
          `<option value="${k}" ${filter === k ? "selected" : ""}>${name} (${list.length})</option>`,
      )
      .join("")}</select>
 <select id="topic" aria-label="Thème"><option value="">Tous les thèmes</option>${r.groups.map(({ name: k }) => `<option value="${k}" ${topic === k ? "selected" : ""}>${k} · ${BANK.tasks[k].name}</option>`).join("")}</select></div>
 ${
   ids
     .map((id) => {
       const q = qs[id],
         a = s.answers[id] || [],
         ok = good(q, a);
       return `<details class="solution"><summary><b class="${ok ? "green" : "red"}">${ok ? "✓" : complete(q, a) ? "✕" : "–"} Q${id + 1}</b><span>${q.prompt}</span></summary><div data-solution="${id}"></div></details>`;
     })
     .join("") || "<p>Aucune question pour ces filtres.</p>"
 }`;
}
main.addEventListener(
  "toggle",
  (e) => {
    const d = e.target;
    if (!d.open || !d.matches(".solution")) return;
    const body = d.lastElementChild,
      id = +body.dataset.solution;
    if (body.innerHTML) return;
    const q = BANK.exams[session.exam][id],
      a = session.answers[id] || [],
      task = BANK.tasks[q.code];
    const format = (arr) =>
      q.items.length
        ? q.items.map((_, i) => i + 1 + " → " + (arr[i] || "–")).join(" · ")
        : arr.join(" et ") || "Aucune";
    body.innerHTML = `${questionText(q)}
 ${q.items.map((v, j) => `<p>${j + 1}. ${v}</p>`).join("")}
 ${q.options.map((v, j) => `<div class="pair ${q.items.length ? "" : q.correct.includes(letters[j]) ? "green" : a.includes(letters[j]) ? "red" : ""}"><b>${letters[j]}</b>${v}</div>`).join("")}
 <p>Votre réponse : <b>${format(a)}</b><br>Réponse attendue : <b class="green">${format(q.correct)}</b></p>
 <div class="case"><b>Explication</b><p>${q.explanation}</p><b>${q.code} · ${task.name}</b><br>L’essentiel ${q.code} · Pièges ${task.traps}</div>`;
  },
  true,
);
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-action]");
  if (!button) return;
  if (view === "exam" && tick()) return;
  const [action, arg] = button.dataset.action.split(":"),
    i = Number(arg),
    s = session;
  function go(at) {
    modal.close();
    s.at = at;
    save();
    run();
  }
  switch (action) {
    case "home":
    case "history":
      if (view === "exam") {
        popup(
          "Quitter la session ?",
          `<p>Votre progression sera enregistrée sur ce navigateur. ${s.timed ? "Le chronomètre continuera de tourner." : ""}</p><div class="row">${btn("close", "Annuler")}${btn("exit:" + action, "Quitter", "btn primary")}</div>`,
        );
      } else if (action === "history") historyPage();
      else home();
      break;
    case "leave":
      $('[data-action="home"]').click();
      break;
    case "exit":
      leave(arg);
      break;
    case "guide":
      guide();
      break;
    case "close":
      modal.close();
      break;
    case "open":
      configure(i);
      break;
    case "start":
      start(i, $("input[name=mode]:checked").value === "timed");
      break;
    case "pick":
      pick(i);
      break;
    case "flag": {
      const { id } = current();
      s.flags[id] = !s.flags[id];
      save();
      button.classList.toggle("marked", s.flags[id]);
      button.setAttribute("aria-pressed", s.flags[id]);
      button.innerHTML = icon("flag") + (s.flags[id] ? "Marquée" : "Marquer");
      break;
    }
    case "grid":
      grid();
      break;
    case "go":
      go(i);
      break;
    case "prev":
      if (s.at > section(s).from) go(s.at - 1);
      break;
    case "next":
      if (s.at + 1 < section(s).end) go(s.at + 1);
      else confirmEnd(false);
      break;
    case "validate":
      confirmEnd(false);
      break;
    case "finish":
      confirmEnd(true);
      break;
    case "pause":
      modal.close();
      startBreak(s);
      save();
      run();
      break;
    case "resume":
      modal.close();
      resumeSession(s);
      save();
      run();
      break;
    case "submit":
      finish();
      break;
    case "result":
      results(i);
      break;
    case "topic":
      topic = arg;
      filter = "errors";
      review();
      $("#correction").scrollIntoView();
      break;
    case "print": {
      const more = $(".priorities details");
      const opened = more?.open;
      if (more) more.open = true;
      window.print();
      if (more) more.open = opened;
      break;
    }
    case "retry":
      start(s.exam, false, stats(s).errors);
      break;
  }
});
expireInactive();
home();
