/* ISOM3310 多套模拟卷 — paper engine */
"use strict";

const PAPER_ALL = {};
QUESTIONS.forEach(q => { PAPER_ALL[q.id] = q; });
EXTRA_MC.forEach(q => { PAPER_ALL[q.id] = q; });
Object.values(GEN_FILLS).flat().forEach(q => { PAPER_ALL[q.id] = q; });

const PAPER_POINTS_OVERRIDE = {
  "wa-f1": [1, 1], "wa-f2": [1, 1], "wa-f3": [1, 1],
  "pe-f1": [1, 1], "pe-f2": [2, 1], "pe-f3": [1, 1],
  "rec-f1": [1, 2], "rec-f2": [2], "rec-f3": [1, 1]
};
const PAPER_STORE = "isom3310_papers_v1";
const LETTERS = "ABCD";
const MOD_LABEL = { wa: "Web Analytics", pe: "Platform Economy", rec: "Recommendation" };
const MOD_COLOR = { wa: "var(--wa)", pe: "var(--pe)", rec: "var(--rec)" };

let paperStore = loadPaperStore();
let paperSession = null;
let paperTimer = null;

function loadPaperStore() {
  try { return JSON.parse(localStorage.getItem(PAPER_STORE)) || {}; }
  catch (e) { return {}; }
}
function savePaperStore() {
  try { localStorage.setItem(PAPER_STORE, JSON.stringify(paperStore)); } catch (e) {}
}
function paperEl(sel, root = document) { return root.querySelector(sel); }
function paperEls(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
function paperEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function paperNum(s) {
  if (s == null) return null;
  const cleaned = String(s).replace(/[$,%\s]/g, "").replace(/,/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}
function fmtTime(s) {
  s = Math.max(0, s);
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function paperMath(root) {
  if (!window.renderMathInElement || !root) return;
  renderMathInElement(root, {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false,
    ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
  });
}

function orderedQuestions(p) {
  return [
    ...p.mc.slice(0, 12).map(id => PAPER_ALL[id]),
    ...p.fill.slice(0, 6).map(id => PAPER_ALL[id]),
    ...p.mc.slice(12).map(id => PAPER_ALL[id]),
    ...p.fill.slice(6).map(id => PAPER_ALL[id])
  ];
}
function questionPoints(q) {
  if (q.type === "mc") return q.points || 1;
  return q.parts.reduce((sum, p, i) => sum + partPoints(q, i), 0);
}
function partPoints(q, i) {
  if (q.parts[i].points != null) return q.parts[i].points;
  const ov = PAPER_POINTS_OVERRIDE[q.id];
  if (ov && ov[i] != null) return ov[i];
  return 1;
}
function sectionOf(index) {
  if (index < 6) return { part: "Part A", label: "Web Analytics · MC", module: "wa" };
  if (index < 12) return { part: "Part A", label: "Platform Economy · MC", module: "pe" };
  if (index < 15) return { part: "Part B", label: "Web Analytics · Fill-in", module: "wa" };
  if (index < 18) return { part: "Part B", label: "Platform Economy · Fill-in", module: "pe" };
  if (index < 26) return { part: "Part C", label: "Recommendation · MC", module: "rec" };
  return { part: "Part D", label: "Recommendation · Fill-in", module: "rec" };
}
function isAnswered(q, val) {
  if (q.type === "mc") return val != null;
  if (!Array.isArray(val)) return false;
  return val.some(v => v != null && String(v).trim() !== "");
}
function isComplete(q, val) {
  if (q.type === "mc") return val != null;
  if (!Array.isArray(val)) return false;
  return q.parts.every((p, i) => val[i] != null && String(val[i]).trim() !== "");
}

/* ---------------- landing ---------------- */
function renderLanding() {
  stopTimer();
  const app = paperEl("#app");
  const totalQuestions = PAPERS.reduce((s, p) => s + p.mc.length + p.fill.length, 0);
  app.innerHTML = `
    <section class="landing">
      <div class="landing-hero">
        <div class="eyebrow">Past-paper style · 5 full papers</div>
        <h1>多套模拟卷</h1>
        <p>每一套都按 Practice Final Exam 的结构复刻：12 道选择 + 6 道填空（Web Analytics / Platform Economy），再加 8 道选择 + 3 道填空（Recommendation），共 29 题、40 分、60 分钟。题目换数字、换场景，但考点和陷阱保持一致。</p>
        <div class="landing-stats">
          <span class="stat"><b>5</b> 套整卷</span>
          <span class="stat"><b>${totalQuestions}</b> 个题目位置</span>
          <span class="stat"><b>29</b> 题 / 卷</span>
          <span class="stat"><b>40</b> 分 / 卷</span>
          <span class="stat"><b>60</b> 分钟 / 卷</span>
        </div>
      </div>
      <div class="paper-grid">
        ${PAPERS.map(p => paperCard(p)).join("")}
      </div>
    </section>`;
  paperEls("[data-start]").forEach(b => {
    b.onclick = () => startPaper(b.dataset.start, false);
  });
  paperEls("[data-fresh]").forEach(b => {
    b.onclick = () => {
      if (window.confirm("清空这套卷的作答记录，重新开始？")) startPaper(b.dataset.fresh, true);
    };
  });
  paperMath(app);
}

function paperCard(p) {
  const saved = paperStore[p.id];
  const answered = saved ? p.mc.concat(p.fill).filter(id => isAnswered(PAPER_ALL[id], saved.answers && saved.answers[id])).length : 0;
  const submitted = saved && saved.submitted;
  const complete = saved ? p.mc.concat(p.fill).filter(id => isComplete(PAPER_ALL[id], saved.answers && saved.answers[id])).length : 0;
  const primary = submitted
    ? `<button class="btn accent" data-fresh="${p.id}">重做本卷</button>`
    : `<button class="btn accent" data-start="${p.id}">${answered ? "继续作答" : "开始整卷"}</button>`;
  return `
    <article class="paper-card">
      <div class="tag">${p.id === "P0" ? "Past paper · 真题复刻" : "Full mock · 仿真整卷"}</div>
      <h2>${p.title}</h2>
      <div class="sub">${p.subtitle}</div>
      <p>${p.desc}</p>
      <div class="paper-meta">
        <span>29 题</span><span>40 分</span><span>60 分钟</span>
        <span>${p.mc.length} MC + ${p.fill.length} Fill</span>
      </div>
      <div class="paper-actions">
        ${primary}
        ${saved && !submitted ? `<button class="btn ghost sm" data-fresh="${p.id}">清空重做</button>` : ""}
        <span class="progress-note">${submitted ? `上次 ${saved.score ?? "—"} / 40` : answered ? `已答 ${complete} / 29` : ""}</span>
      </div>
    </article>`;
}

/* ---------------- paper session ---------------- */
function startPaper(id, fresh) {
  const paper = PAPERS.find(p => p.id === id);
  if (!paper) return;
  const saved = paperStore[id];
  const answers = (!fresh && saved && saved.answers) ? JSON.parse(JSON.stringify(saved.answers)) : {};
  paperSession = {
    paper,
    qs: orderedQuestions(paper),
    answers,
    i: 0,
    remaining: paper.time * 60,
    submitted: false,
    fresh
  };
  saveSession();
  renderPaper();
  startTimer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function saveSession() {
  if (!paperSession) return;
  const { paper, answers } = paperSession;
  paperStore[paper.id] = {
    answers: JSON.parse(JSON.stringify(answers)),
    updated: Date.now(),
    submitted: false,
    score: paperStore[paper.id]?.score ?? null
  };
  savePaperStore();
}

function renderPaper() {
  if (!paperSession) { renderLanding(); return; }
  const { paper } = paperSession;
  const app = paperEl("#app");
  app.innerHTML = `
    <section class="paper-view">
      <div class="paper-top">
        <button class="btn ghost sm" id="paper-back">← 卷列表</button>
        <div>
          <div class="title">${paper.title}</div>
          <div class="sub">${paper.subtitle} · 29 题 · 40 分</div>
        </div>
        <div class="spacer"></div>
        <div class="timer" id="paper-timer">${fmtTime(paperSession.remaining)}</div>
        <button class="btn accent" id="paper-submit">交卷</button>
      </div>
      <div class="paper-body">
        <aside class="nav-panel" id="paper-nav"></aside>
        <main class="question-card" id="paper-question"></main>
      </div>
    </section>`;
  paperEl("#paper-back").onclick = () => {
    if (paperSession && !paperSession.submitted && Object.keys(paperSession.answers).length) {
      if (!window.confirm("返回卷列表会保存当前作答，确定返回？")) return;
    }
    stopTimer();
    paperSession = null;
    renderLanding();
  };
  paperEl("#paper-submit").onclick = () => submitPaper(false);
  renderNav();
  renderQuestion();
  updateTimerText();
}

function renderNav() {
  const nav = paperEl("#paper-nav");
  if (!nav) return;
  const groups = [
    { label: "Part A · Q1–12", range: [0, 12] },
    { label: "Part B · Q13–18", range: [12, 18] },
    { label: "Part C · Q19–26", range: [18, 26] },
    { label: "Part D · Q27–29", range: [26, 29] }
  ];
  nav.innerHTML = `<h4>Answer sheet</h4>` + groups.map(g => {
    const [start, end] = g.range;
    const btns = [];
    for (let i = start; i < end; i++) {
      const q = paperSession.qs[i];
      const answered = isAnswered(q, paperSession.answers[q.id]);
      btns.push(`<button class="nav-btn ${answered ? "answered" : ""} ${i === paperSession.i ? "current" : ""}" data-nav="${i}">${i + 1}</button>`);
    }
    return `<div class="nav-section"><div class="label">${g.label}</div><div class="nav-grid">${btns.join("")}</div></div>`;
  }).join("");
  paperEls("[data-nav]", nav).forEach(b => {
    b.onclick = () => { paperSession.i = Number(b.dataset.nav); renderNav(); renderQuestion(); };
  });
}

function renderQuestion() {
  const card = paperEl("#paper-question");
  if (!card) return;
  const q = paperSession.qs[paperSession.i];
  const sec = sectionOf(paperSession.i);
  const val = paperSession.answers[q.id];
  const total = paperSession.qs.length;
  card.innerHTML = `
    <div class="q-head">
      <span class="q-no">Q${paperSession.i + 1}</span>
      <span class="q-module" style="color:${MOD_COLOR[q.module]};border-color:${MOD_COLOR[q.module]}">${MOD_LABEL[q.module]}</span>
      <span class="q-module">${sec.part} · ${q.type === "mc" ? "MC" : "Fill-in"}</span>
      <span class="q-pts">${questionPoints(q)} pt${questionPoints(q) > 1 ? "s" : ""}</span>
    </div>
    <div class="q-stem">${q.stem}</div>
    ${q.type === "mc" ? renderMCOptions(q, val) : renderFill(q, val)}
    <div class="q-actions">
      <button class="btn ghost" id="q-prev" ${paperSession.i === 0 ? "disabled" : ""}>← 上一题</button>
      <button class="btn" id="q-next">${paperSession.i + 1 >= total ? "检查并交卷" : "下一题 →"}</button>
      <span class="hint">${paperSession.i + 1} / ${total} · 答案自动保存</span>
    </div>`;
  paperEl("#q-prev").onclick = () => { if (paperSession.i > 0) { paperSession.i--; renderNav(); renderQuestion(); } };
  paperEl("#q-next").onclick = () => {
    if (paperSession.i + 1 >= paperSession.qs.length) submitPaper(false);
    else { paperSession.i++; renderNav(); renderQuestion(); }
  };
  if (q.type === "mc") {
    paperEls("[data-opt]", card).forEach(b => {
      b.onclick = () => {
        paperSession.answers[q.id] = Number(b.dataset.opt);
        saveSession();
        renderNav();
        renderQuestion();
      };
    });
  } else {
    paperEls("[data-part]", card).forEach(inp => {
      inp.oninput = () => {
        const arr = paperSession.answers[q.id] || [];
        arr[Number(inp.dataset.part)] = inp.value;
        paperSession.answers[q.id] = arr;
        saveSession();
      };
      inp.onblur = () => renderNav();
    });
  }
  paperMath(card);
}

function renderMCOptions(q, val) {
  return `<div class="options">${q.options.map((o, i) => `
    <button class="option ${val === i ? "selected" : ""}" data-opt="${i}">
      <span class="letter">${LETTERS[i]}</span><span>${o}</span>
    </button>`).join("")}</div>`;
}
function renderFill(q, val) {
  return `<div class="fill-grid">${q.parts.map((p, i) => `
    <div class="fill-row">
      <label>${p.label}</label>
      <input class="fill-input" data-part="${i}" value="${paperEsc(val && val[i] != null ? val[i] : "")}" autocomplete="off" inputmode="${p.kind === "text" ? "text" : "decimal"}">
      <span class="unit">${p.unit || ""}</span>
    </div>`).join("")}</div>`;
}

/* ---------------- grading ---------------- */
function gradePart(q, p, raw) {
  const txt = raw == null ? "" : String(raw).trim();
  let ok = false;
  if (p.kind === "text") {
    const norm = s => s.toLowerCase().replace(/[\s\-_]+/g, "");
    const accepted = (p.accept || [p.answer]).map(norm);
    ok = accepted.includes(norm(txt));
  } else {
    const n = paperNum(txt);
    if (n != null) {
      const tol = p.tol == null ? 0.02 : p.tol;
      ok = Math.abs(n - p.answer) <= tol || Math.abs(n * 100 - p.answer) <= tol;
    }
  }
  return { ok, given: txt, expected: p.answer };
}
function gradeQuestion(q, val) {
  const points = questionPoints(q);
  if (q.type === "mc") {
    const ok = val != null && Number(val) === q.answer;
    return { ok, earned: ok ? points : 0, total: points, given: val };
  }
  let earned = 0, all = true;
  const parts = q.parts.map((p, i) => {
    const r = gradePart(q, p, val && val[i]);
    if (r.ok) earned += partPoints(q, i); else all = false;
    return r;
  });
  return { ok: all, earned, total: points, parts, given: val };
}
function submitPaper(auto) {
  if (!paperSession || paperSession.submitted) return;
  const incomplete = paperSession.qs.filter(q => !isComplete(q, paperSession.answers[q.id])).length;
  if (!auto && incomplete > 0 && !window.confirm(`还有 ${incomplete} 题未完成，确定交卷？`)) return;
  stopTimer();
  const graded = paperSession.qs.map((q, i) => ({ q, i, ...gradeQuestion(q, paperSession.answers[q.id]) }));
  paperSession.submitted = true;
  paperSession.graded = graded;
  const score = graded.reduce((s, r) => s + r.earned, 0);
  const total = graded.reduce((s, r) => s + r.total, 0);
  paperStore[paperSession.paper.id] = {
    answers: JSON.parse(JSON.stringify(paperSession.answers)),
    updated: Date.now(),
    submitted: true,
    score
  };
  savePaperStore();
  renderResult(score, total, graded);
}

function answerText(q, given) {
  if (q.type === "mc") {
    if (given == null) return "未作答";
    return `${LETTERS[given]}. ${q.options[given]}`;
  }
  return q.parts.map((p, i) => {
    const v = given && given[i] != null && String(given[i]).trim() !== "" ? given[i] : "—";
    return `${p.label}=${v}${p.unit || ""}`;
  }).join("；");
}
function correctText(q) {
  if (q.type === "mc") return `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
  return q.parts.map(p => `${p.label}=${p.answer}${p.unit || ""}`).join("；");
}

function renderResult(score, total, graded) {
  const app = paperEl("#app");
  const by = { wa: { e: 0, t: 0 }, pe: { e: 0, t: 0 }, rec: { e: 0, t: 0 } };
  graded.forEach(r => { by[r.q.module].e += r.earned; by[r.q.module].t += r.total; });
  const wrong = graded.filter(r => !r.ok);
  app.innerHTML = `
    <section class="result">
      <div class="result-hero">
        <div class="eyebrow" style="font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:700">${paperSession.paper.title}</div>
        <h1>${score} <small style="font-size:18px;color:var(--muted)">/ ${total}</small></h1>
        <p style="margin:0;color:var(--ink-2)">${wrong.length ? `错了 ${wrong.length} 题。先看错因，再回到对应小节。` : "全对。再做一套，确认不是蒙对。"}</p>
        <div class="result-grid">
          ${["wa", "pe", "rec"].map(k => `<div class="result-cell"><b>${by[k].e}/${by[k].t}</b><span>${MOD_LABEL[k]}</span></div>`).join("")}
          <div class="result-cell"><b>${wrong.length}</b><span>错题数</span></div>
        </div>
      </div>
      <div class="paper-actions" style="margin:0 0 16px">
        <button class="btn accent" id="res-redo">重做本卷</button>
        <button class="btn ghost" id="res-back">返回卷列表</button>
      </div>
      <h2 style="font-family:var(--serif);font-size:26px;margin:0 0 10px">${wrong.length ? "错题解析" : "全卷回顾"}</h2>
      <div class="review-list">
        ${(wrong.length ? wrong : graded).map(r => reviewItem(r)).join("")}
      </div>
    </section>`;
  paperEl("#res-redo").onclick = () => startPaper(paperSession.paper.id, true);
  paperEl("#res-back").onclick = () => { paperSession = null; renderLanding(); };
  paperMath(app);
}

function reviewItem(r) {
  const q = r.q;
  const given = q.type === "mc"
    ? answerText(q, r.given)
    : q.parts.map((p, i) => `${p.label}=${r.parts[i].given || "—"}${p.unit || ""}`).join("；");
  return `
    <div class="review-item">
      <div class="r-head">
        <span class="r-no">Q${r.i + 1}</span>
        <span class="q-module" style="color:${MOD_COLOR[q.module]};border-color:${MOD_COLOR[q.module]}">${MOD_LABEL[q.module]}</span>
        <span class="r-tag">${q.tag || (q.type === "mc" ? "概念" : "计算")}</span>
        <span class="r-tag">${r.earned}/${r.total} 分</span>
      </div>
      <div class="r-stem">${q.stem}</div>
      <div class="r-answer">
        你的答案：<span class="your">${paperEsc(given)}</span><br>
        正确答案：<span class="correct">${paperEsc(correctText(q))}</span>
      </div>
      <div class="explain">${q.explain}</div>
    </div>`;
}

/* ---------------- timer ---------------- */
function startTimer() {
  stopTimer();
  updateTimerText();
  paperTimer = setInterval(() => {
    if (!paperSession || paperSession.submitted) { stopTimer(); return; }
    paperSession.remaining--;
    updateTimerText();
    if (paperSession.remaining <= 0) {
      stopTimer();
      window.alert("时间到，自动交卷。");
      submitPaper(true);
    }
  }, 1000);
}
function stopTimer() {
  if (paperTimer) { clearInterval(paperTimer); paperTimer = null; }
}
function updateTimerText() {
  const el = paperEl("#paper-timer");
  if (!el || !paperSession) return;
  el.textContent = fmtTime(paperSession.remaining);
  el.classList.toggle("warn", paperSession.remaining <= 300);
}

/* ---------------- boot ---------------- */
function paperInit() {
  renderLanding();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paperInit);
else paperInit();
