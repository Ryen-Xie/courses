/* ISOM3310 期末作战室 — 交互逻辑 */
"use strict";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const QBY = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const MODS = ["wa", "pe", "rec"];
const MOD_LABEL = { wa: "Web Analytics", pe: "Platform Economy", rec: "Recommendation" };
const STORE_KEY = "isom3310_warroom_v1";
const LETTER = "ABCD";

let state = loadState();
let session = null;
let timerId = null;

/* ---------------- state ---------------- */
function loadState() {
  const base = { answers: {}, review: {}, seen: {}, activePanel: "map" };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!raw) return base;
    return {
      answers: raw.answers || {},
      review: raw.review || {},
      seen: raw.seen || {},
      activePanel: raw.activePanel || "map"
    };
  } catch (e) { return base; }
}
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 1900);
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtNum(n, d = 2) {
  if (!Number.isFinite(n)) return "—";
  const v = Number(n);
  if (Math.abs(v) >= 1000) return v.toLocaleString("en-US", { maximumFractionDigits: d });
  return v.toFixed(d).replace(/\.?0+$/, "");
}
function fmtMoney(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function diffLabel(d) { return d === 1 ? "基础" : d === 2 ? "考试难度" : "易错"; }

/* ---------------- KaTeX ---------------- */
function renderTex(el, tex, display = true) {
  if (!el || !tex) return;
  if (window.katex) {
    try {
      katex.render(tex, el, { displayMode: !!display, throwOnError: false, strict: false, trust: false });
    } catch (e) {
      el.textContent = tex;
    }
  } else {
    el.textContent = tex;
  }
}
function autoTex(root = document) {
  if (!window.renderMathInElement || !root) return;
  try {
    renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false,
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
      ignoredClasses: ["katex", "katex-display"]
    });
  } catch (e) { /* keep text */ }
}
function renderAllTex(root = document) {
  $$("[data-tex]", root).forEach(el => {
    if (el.dataset.rendered === "1") return;
    const display = el.dataset.display !== "false";
    const tex = el.dataset.tex || "";
    const finalTex = el.dataset.inlineDisplay === "true" ? "\\displaystyle " + tex : tex;
    renderTex(el, finalTex, display);
    el.dataset.rendered = "1";
  });
  autoTex(root);
}
function latexifyInline(s) {
  if (!s) return s;
  let out = String(s);
  for (const [a, b] of (window.LATEX_INLINE_REPLACEMENTS || [])) {
    if (out.includes(a)) out = out.split(a).join(b);
  }
  return out;
}

/* ---------------- navigation ---------------- */
function switchPanel(id, scroll = true) {
  const panel = $("#panel-" + id);
  if (!panel) return;
  $$(".panel").forEach(p => p.classList.toggle("active", p === panel));
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.panel === id));
  $$(".rail-link").forEach(l => l.classList.toggle("active", l.dataset.panel === id));
  state.activePanel = id; saveState();
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}
function bindNav() {
  $$("[data-panel]").forEach(b => {
    b.addEventListener("click", () => switchPanel(b.dataset.panel));
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.replace("#", "");
    if (id) switchPanel(id, false);
  });
}

/* ---------------- stats ---------------- */
function moduleQuestions(key) { return QUESTIONS.filter(q => q.module === key); }
function masteredIds() {
  return QUESTIONS.filter(q => (state.answers[q.id] && state.answers[q.id].streak >= 2)).map(q => q.id);
}
function dueIds() {
  const now = Date.now();
  return Object.entries(state.review)
    .filter(([id, r]) => r && r.due <= now && QBY[id])
    .map(([id]) => id);
}
function wrongIds() {
  return Object.keys(state.answers).filter(id => {
    const a = state.answers[id];
    return QBY[id] && a && a.attempts > 0 && !a.correct;
  });
}
function updateAll() {
  const mastered = masteredIds();
  $("#mastered-total").textContent = mastered.length;
  $("#question-total").textContent = QUESTIONS.length;
  $("#due-count").textContent = dueIds().length;
  const gp = $("#global-progress");
  if (gp) gp.style.width = (mastered.length / Math.max(1, QUESTIONS.length) * 100) + "%";
  MODS.forEach(key => {
    const qs = moduleQuestions(key);
    const m = qs.filter(q => mastered.includes(q.id)).length;
    const pct = qs.length ? Math.round(m / qs.length * 100) : 0;
    const bar = $(`[data-progress="${key}"]`);
    if (bar) bar.style.width = pct + "%";
    const pctEl = $(`[data-pct="${key}"]`);
    if (pctEl) pctEl.textContent = pct + "%";
    const hero = $(`[data-hero-mastery="${key}"]`);
    if (hero) hero.textContent = `已掌握 ${m}/${qs.length}`;
    const seen = $(`[data-hero-seen="${key}"]`);
    if (seen) {
      const n = qs.filter((q, i) => state.seen[key + ":" + i]).length;
      seen.textContent = `已翻概念 ${n}/${DATA.modules[key].concepts.length}`;
    }
  });
}

/* ---------------- module rendering ---------------- */
const ACTION_TEXT = {
  wa: "看到 rate → 先问分母是谁；看到 combined → 先加后除；看到 relative → 除以 control；看到 funnel → 每步除以上一步。",
  pe: "看到 platform → 三条件；看到 network value → V(新)−V(旧)；看到 participation → 两条方程联立；看到 fee → 画一个 wedge。",
  rec: "看到 similarity → 点积 ÷ 长度；看到 prediction → 套四个模板；看到 k → 想“稀释”；看到 cold start → 分清新物品还是新用户。"
};

function renderModule(key) {
  const m = DATA.modules[key];
  const qs = moduleQuestions(key);
  const fills = qs.filter(q => q.type === "fill");
  const idx = { wa: "01", pe: "02", rec: "03" }[key];
  const hero = $("#" + key + "-hero");
  if (hero) {
    hero.innerHTML = `
      <div class="hero" data-index="${idx}" style="--module:${m.color}">
        <div class="hero-label">MODULE ${idx} <span>${m.weight}</span></div>
        <h2>${m.name}</h2>
        <p>${m.bigIdea}</p>
        <div class="hero-meta">
          <span class="chip ${key}">题库 ${qs.length} 题</span>
          <span class="chip" data-hero-mastery="${key}">已掌握 0/${qs.length}</span>
          <span class="chip" data-hero-seen="${key}">已翻概念 0/${m.concepts.length}</span>
        </div>
        <div class="hero-actions">
          <button class="btn accent" data-hero-start="${key}">开始本模块自测</button>
          <button class="btn ghost" data-hero-fill="${key}">只练填空（${fills.length}）</button>
        </div>
      </div>`;
    $(`[data-hero-start="${key}"]`, hero).onclick = () => {
      startSession({ ids: qs.map(q => q.id), mode: "practice", title: `${m.name} · 模块自测`, container: $("#" + key + "-quiz-stage") });
    };
    $(`[data-hero-fill="${key}"]`, hero).onclick = () => {
      startSession({ ids: fills.map(q => q.id), mode: "practice", title: `${m.name} · 填空专练`, container: $("#" + key + "-quiz-stage") });
    };
  }
  const must = $("#" + key + "-must");
  if (must) {
    must.innerHTML = `
      <div class="grid g2">
        <div class="card">
          <h4>必须记住的句子</h4>
          <ul class="checklist">${m.mustKnow.map(x => `<li>${latexifyInline(bilingualTerms(x))}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h4>进考场后的动作</h4>
          <p>${ACTION_TEXT[key]}</p>
          <div class="callout ${key === "wa" ? "blue" : key === "pe" ? "amber" : "green"}" style="margin-top:10px">
            先判断题型，再动笔。不要把“看起来像”当成公式。
          </div>
        </div>
      </div>`;
    autoTex(must);
  }
  renderConcepts(key, m);
  renderFormulas(key, m);
  renderExamples(key, m);
  renderQuizLaunch(key, m);
}

function renderConcepts(key, m) {
  const el = $("#" + key + "-concepts");
  if (!el) return;
  el.innerHTML = m.concepts.map((c, i) => {
    const ov = (window.LATEX_CONCEPTS && LATEX_CONCEPTS[c.t]) || {};
    const en = (window.CONCEPT_EN && CONCEPT_EN[c.t]) || c.en || "";
    return `
    <button class="concept" data-concept="${key}:${i}" data-idx="${String(i + 1).padStart(2, "0")}" style="--module:${m.color}" aria-label="概念卡：${esc(c.t)}">
      <div class="concept-inner">
        <div class="concept-face concept-front" data-idx="${String(i + 1).padStart(2, "0")}">
          <div class="term">${c.t}</div>
          <div class="en">${en}</div>
          <div class="tap">点击翻面</div>
          <div class="corner"></div>
        </div>
        <div class="concept-face concept-back">
          <div class="def">${ov.def || c.def}</div>
          <div class="exam">考场：${latexifyInline(c.exam)}</div>
          <div class="trap">陷阱：${latexifyInline(c.trap)}</div>
        </div>
      </div>
    </button>`;
  }).join("");
  autoTex(el);
  el.onclick = e => {
    const b = e.target.closest(".concept");
    if (!b) return;
    b.classList.toggle("flipped");
    state.seen[b.dataset.concept] = true;
    saveState();
    updateAll();
  };
}

function renderFormulas(key, m) {
  const el = $("#" + key + "-formulas");
  if (!el) return;
  el.classList.add("formula-grid");
  el.innerHTML = m.formulas.map((f, i) => {
    const tex = (window.LATEX_FORMULAS && LATEX_FORMULAS[f.name]);
    const expr = tex
      ? `<div class="expr" data-tex="${esc(tex)}"></div>`
      : `<div class="expr expr-html">${f.expr}</div>`;
    return `
    <div class="formula${f.viz ? " has-viz" : ""}">
      <div class="formula-head">
        <span class="idx">${String(i + 1).padStart(2, "0")}</span>
        <div class="formula-title">
          <h4>${f.name}</h4>
          <div class="formula-en">${(window.FORMULA_EN && FORMULA_EN[f.name]) || ""}</div>
        </div>
      </div>
      ${expr}
      <dl class="explain-grid">
        <dt>为什么</dt><dd>${latexifyInline(f.why)}</dd>
        <dt>怎么用</dt><dd>${latexifyInline(f.use)}</dd>
        <dt>陷阱</dt><dd class="trap">${latexifyInline(f.trap)}</dd>
      </dl>
      ${f.viz ? `<div class="viz" data-viz="${f.viz}"></div>` : ""}
    </div>`;
  }).join("");
  renderAllTex(el);
  $$("[data-viz]", el).forEach(v => initViz(v));
}

function renderExamples(key, m) {
  const el = $("#" + key + "-examples");
  if (!el) return;
  el.innerHTML = m.examples.map((ex, i) => {
    const texs = (window.LATEX_STEPS && LATEX_STEPS[ex.title]) || [];
    return `
    <details class="example" ${i === 0 ? "open" : ""}>
      <summary>${ex.title}<span class="src">worked example</span></summary>
      <div class="example-body">
        <div class="example-q">${latexifyInline(ex.q)}</div>
        <table class="steps">
          <thead><tr><th style="width:90px">步骤</th><th>算式</th><th style="width:34%">在算什么</th></tr></thead>
          <tbody>${ex.steps.map((s, j) => {
            const tex = texs[j];
            const cell = tex
              ? `<td class="m" data-tex="${esc(tex)}" data-display="false" data-inline-display="true"></td>`
              : `<td class="m">${latexifyInline(s.m)}</td>`;
            return `<tr><td>${latexifyInline(s.t)}</td>${cell}<td class="w">${latexifyInline(s.why)}</td></tr>`;
          }).join("")}</tbody>
        </table>
        <div class="answer-line"><span class="lbl">答案</span><span class="val">${latexifyInline(ex.ans)}</span></div>
        <div class="trap-line">陷阱：${latexifyInline(ex.trap)}</div>
      </div>
    </details>`;
  }).join("");
  renderAllTex(el);
}

function renderQuizLaunch(key, m) {
  const el = $("#" + key + "-quiz-launch");
  if (!el) return;
  const qs = moduleQuestions(key);
  const fills = qs.filter(q => q.type === "fill");
  el.innerHTML = `
    <div class="card">
      <h4>${m.name} 自测 · ${qs.length} 题</h4>
      <p>选择 + 填空混合。每题提交后立即看错因；同一题连续 2 次无提示答对才点亮掌握。</p>
      <div class="quiz-actions">
        <button class="btn" data-start="${key}">开始 ${qs.length} 题</button>
        <button class="btn ghost" data-start-fill="${key}">只练填空（${fills.length} 题）</button>
        <button class="btn ghost" data-start-wrong="${key}">只做本模块错题</button>
      </div>
    </div>`;
  $(`[data-start="${key}"]`, el).onclick = () => {
    startSession({ ids: qs.map(q => q.id), mode: "practice", title: `${m.name} · 模块自测`, container: $("#" + key + "-quiz-stage") });
  };
  $(`[data-start-fill="${key}"]`, el).onclick = () => {
    startSession({ ids: fills.map(q => q.id), mode: "practice", title: `${m.name} · 填空专练`, container: $("#" + key + "-quiz-stage") });
  };
  $(`[data-start-wrong="${key}"]`, el).onclick = () => {
    const ids = wrongIds().filter(id => QBY[id].module === key);
    if (!ids.length) { toast("本模块还没有错题，先做一遍自测。"); return; }
    startSession({ ids, mode: "practice", title: `${m.name} · 错题重做`, container: $("#" + key + "-quiz-stage") });
  };
}

/* ---------------- cheat & plan ---------------- */
function renderCheat() {
  const el = $("#cheat-grid");
  if (!el) return;
  el.innerHTML = DATA.cheat.map(g => `
    <div class="cheat-col">
      <h3>${g.group}</h3>
      ${g.items.map(([k, v]) => {
        const tex = (window.LATEX_CHEAT && LATEX_CHEAT[k]);
        const display = tex && tex.includes("\\begin{aligned}");
        const val = tex
          ? `<span class="cheat-tex" data-tex="${esc(tex)}" data-display="${display ? "true" : "false"}" data-inline-display="${display ? "false" : "true"}"></span>`
          : `<span>${latexifyInline(v)}</span>`;
        return `<div class="cheat-item"><b>${k}</b>${val}</div>`;
      }).join("")}
    </div>`).join("");
  renderAllTex(el);
}
function renderPlan() {
  const el = $("#plan-list");
  if (!el) return;
  el.innerHTML = DATA.plan.map(p => `
    <div class="plan-item">
      <div class="plan-when">${p.when}</div>
      <div class="plan-body"><b>${p.title}</b><ul>${p.todo.map(t => `<li>${latexifyInline(t)}</li>`).join("")}</ul></div>
    </div>`).join("");
  autoTex(el);
}
function renderGlossary() {
  const el = $("#glossary-grid");
  if (!el) return;
  el.innerHTML = MODS.map(k => {
    const m = DATA.modules[k];
    return `<div class="gloss-col">
      <h4>${m.name}</h4>
      ${m.concepts.map(c => {
        const en = (window.CONCEPT_EN && CONCEPT_EN[c.t]) || c.en || "";
        return `<div class="gloss-item"><b>${c.t}</b><span>${en}</span></div>`;
      }).join("")}
    </div>`;
  }).join("");
}

function renderAppendix() {
  const el = $("#appendix-grid");
  if (!el) return;
  el.innerHTML = (DATA.appendix || []).map((x, i) => `
    <div class="card">
      <h4><span class="mono small muted">${String(i + 1).padStart(2, "0")}</span> ${x.t}</h4>
      <p>${latexifyInline(x.d)}</p>
    </div>`).join("");
  autoTex(el);
}

/* ---------------- quiz engine ---------------- */
function startSession({ ids, mode, title, seconds = 0, container }) {
  if (!container) return;
  if (mode !== "diagnostic" && (!ids || !ids.length)) { toast("没有可用的题目。"); return; }
  if (session && session.container && session.container !== container && session.mode === "mock" && session.remaining > 0) {
    if (!window.confirm("当前模拟卷还在计时，开始新的练习会结束它。继续？")) return;
  }
  clearInterval(timerId);
  if (session && session.container && session.container !== container) session.container.innerHTML = "";
  session = {
    ids: (ids || []).slice(),
    i: 0,
    mode,
    title,
    results: {},
    draft: {},
    conf: null,
    container,
    seconds,
    remaining: seconds,
    adaptive: mode === "diagnostic",
    target: 2,
    max: 12
  };
  if (mode === "diagnostic") {
    session.ids = [pickAdaptive(session)];
  }
  const panel = container.closest(".panel");
  if (panel) switchPanel(panel.id.replace("panel-", ""), false);
  container.innerHTML = `
    <div class="mock-bar">
      <div><b>${title}</b> <span class="small" style="opacity:.75" id="sess-pos"></span></div>
      <div class="spacer"></div>
      ${seconds ? `<div class="timer" id="session-timer">${fmtTime(seconds)}</div>` : ""}
      ${mode === "mock" ? `<button class="btn sm" id="session-submit">交卷</button>` : ""}
    </div>
    <div class="quiz-progress"><div class="bar"><i id="sess-bar"></i></div><div class="num" id="sess-num"></div></div>
    <div id="session-body"></div>`;
  if (seconds) startTimer();
  renderQuestion();
  container.scrollIntoView({ behavior: "smooth", block: "start" });
}

function fmtTime(s) {
  s = Math.max(0, s);
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function inSession(sel) {
  return session && session.container ? $(sel, session.container) : null;
}
function startTimer() {
  updateTimer();
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (!session || session.mode !== "mock") { clearInterval(timerId); return; }
    session.remaining--;
    updateTimer();
    if (session.remaining <= 0) {
      clearInterval(timerId);
      toast("时间到，自动交卷。");
      submitMock(true);
    }
  }, 1000);
}
function updateTimer() {
  const el = inSession("#session-timer");
  if (!el || !session) return;
  el.textContent = fmtTime(session.remaining);
  el.classList.toggle("warn", session.remaining <= 300);
}

function sessionTotal() {
  if (!session) return 1;
  return session.adaptive ? session.max : session.ids.length;
}

function renderQuestion() {
  if (!session) return;
  const q = QBY[session.ids[session.i]];
  if (!q) { finishSession(); return; }
  const total = sessionTotal();
  const res = session.results[q.id];
  const answered = !!res;
  const isMock = session.mode === "mock";
  const body = inSession("#session-body");
  if (!body) return;
  const qa = (window.LATEX_QA && LATEX_QA[q.id]) || {};
  const stem = latexifyInline(qa.stem || q.stem);
  body.innerHTML = `
    <div class="quiz-wrap">
      <div class="quiz-top">
        <span class="qid">${q.id.toUpperCase()} · ${MOD_LABEL[q.module]}</span>
        <span class="diff">${diffLabel(q.diff)}</span>
        ${!isMock ? `<div class="conf"><span>自信度</span>
          <button class="conf-btn ${session.conf === "high" ? "on" : ""}" data-conf="high">确定</button>
          <button class="conf-btn ${session.conf === "low" ? "on" : ""}" data-conf="low">不确定</button>
        </div>` : ""}
      </div>
      <p class="q-stem">${stem}</p>
      ${q.type === "mc" ? renderMCOptions(q, res, answered, isMock) : renderFill(q, res, answered, isMock)}
      ${answered && !isMock ? renderFeedback(q, res, qa) : ""}
      <div class="quiz-actions">
        ${answered || isMock
          ? `<button class="btn" id="next-q">${session.i + 1 >= total ? (isMock ? "交卷" : "看结果") : "下一题"} →</button>`
          : `<button class="btn accent" id="submit-q">提交答案</button>`}
        ${session.i > 0 ? `<button class="btn ghost" id="prev-q">← 上一题</button>` : ""}
        ${!isMock && !answered ? `<span class="small muted">先自己在纸上算，再提交。</span>` : ""}
      </div>
    </div>`;
  updateSessionHead(total);
  bindSessionEvents(q);
  renderAllTex(body);
}

function renderMCOptions(q, res, answered, isMock) {
  const chosen = res ? res.given : session.draft[q.id];
  return `<div class="options">${q.options.map((o, i) => {
    let cls = "option";
    if (answered) {
      if (i === q.answer) cls += " correct";
      else if (i === chosen) cls += " wrong";
    } else if (chosen === i) {
      cls += " selected";
    }
    const showWhy = answered && (i === q.answer || i === chosen);
    return `<button class="${cls}" data-opt="${i}" ${answered ? "disabled" : ""}>
      <span class="letter">${LETTER[i]}</span>
      <span>${latexifyInline(o)}${showWhy && q.optionWhy && q.optionWhy[i] ? `<span class="why">${latexifyInline(q.optionWhy[i])}</span>` : ""}</span>
    </button>`;
  }).join("")}</div>`;
}

function renderFill(q, res, answered, isMock) {
  const vals = res ? res.given : (session.draft[q.id] || []);
  return `<div class="fill-grid">${q.parts.map((p, i) => {
    const v = vals[i] == null ? "" : vals[i];
    let cls = "fill-input";
    if (answered) cls += res.parts[i] && res.parts[i].ok ? " ok" : " bad";
    return `<div class="fill-row">
      <label>${latexifyInline(p.label)}</label>
      <input class="${cls}" data-part="${i}" value="${esc(v)}" ${answered ? "disabled" : ""} autocomplete="off" inputmode="decimal">
      <span class="unit">${p.unit || ""}</span>
      ${answered ? `<span class="small ${res.parts[i] && res.parts[i].ok ? "" : "muted"}">${res.parts[i] && res.parts[i].ok ? "✓" : "应为 " + p.answer}</span>` : ""}
    </div>`;
  }).join("")}</div>`;
}

function renderFeedback(q, res, qa = {}) {
  const fillSol = q.type === "fill"
    ? `<div class="sol">${q.parts.map((p, i) => `${latexifyInline(p.label)}：<b>${p.answer}${p.unit || ""}</b>`).join("；")}</div>`
    : "";
  const explain = latexifyInline(qa.explain || q.explain);
  return `<div class="feedback show ${res.all ? "ok" : "bad"}">
    <span class="verdict">${res.all ? "✓ 正确" : "✗ 不对"}</span>
    ${res.all ? "这题过关；同一题再连续答对一次，才点亮掌握。" : "先看错因，再遮住答案重算一遍。"}
    <span class="tag">${q.tag}</span>
    ${fillSol}
    <div class="sol">${explain}</div>
  </div>`;
}

function bindSessionEvents(q) {
  const body = inSession("#session-body");
  if (!body) return;
  $$("[data-conf]", body).forEach(b => {
    b.onclick = () => {
      session.conf = b.dataset.conf === "high" ? "high" : "low";
      renderQuestion();
    };
  });
  if (q.type === "mc") {
    $$("[data-opt]", body).forEach(b => {
      b.onclick = () => {
        if (session.results[q.id]) return;
        session.draft[q.id] = Number(b.dataset.opt);
        $$("[data-opt]", body).forEach(x => x.classList.toggle("selected", x === b));
      };
    });
  } else {
    $$("[data-part]", body).forEach(inp => {
      inp.oninput = () => {
        const arr = session.draft[q.id] || [];
        arr[Number(inp.dataset.part)] = inp.value;
        session.draft[q.id] = arr;
      };
    });
    $$("[data-part]", body)[0] && $$("[data-part]", body)[0].focus();
  }
  const sub = $("#submit-q", body);
  if (sub) sub.onclick = submitCurrent;
  const next = $("#next-q", body);
  if (next) next.onclick = nextQuestion;
  const prev = $("#prev-q", body);
  if (prev) prev.onclick = () => { session.i--; session.conf = null; renderQuestion(); };
  const mockSub = inSession("#session-submit");
  if (mockSub) mockSub.onclick = () => submitMock(false);
}

function updateSessionHead(total) {
  const pos = inSession("#sess-pos");
  if (pos) pos.textContent = `第 ${session.i + 1} / ${total} 题`;
  const bar = inSession("#sess-bar");
  if (bar) bar.style.width = ((session.i + 1) / total * 100) + "%";
  const num = inSession("#sess-num");
  if (num) num.textContent = `${Object.keys(session.results).length} 已答`;
}

function parseNum(s) {
  if (s == null) return null;
  const cleaned = String(s).replace(/[$,%\s]/g, "").replace(/,/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function checkFill(q, vals) {
  const parts = [];
  let all = true;
  q.parts.forEach((p, i) => {
    const raw = (vals[i] == null ? "" : String(vals[i])).trim();
    let ok = false;
    if (p.kind === "text") {
      const norm = s => s.toLowerCase().replace(/[\s\-_]+/g, "");
      const accepted = (p.accept || [p.answer]).map(norm);
      ok = accepted.includes(norm(raw));
    } else {
      const n = parseNum(raw);
      if (n != null) {
        const tol = p.tol == null ? 0.02 : p.tol;
        ok = Math.abs(n - p.answer) <= tol || Math.abs(n * 100 - p.answer) <= tol;
      }
    }
    if (!ok) all = false;
    parts.push({ ok, given: raw, expected: p.answer });
  });
  return { all, parts };
}

function submitCurrent() {
  if (!session) return;
  const q = QBY[session.ids[session.i]];
  if (!q || session.results[q.id]) return;
  let given, check;
  if (q.type === "mc") {
    given = session.draft[q.id];
    if (given == null) { toast("先选一个选项，再提交。"); return; }
    check = { all: given === q.answer, parts: [] };
  } else {
    given = (session.draft[q.id] || []).slice();
    if (given.every(v => v == null || String(v).trim() === "")) { toast("至少填一个空，再提交。"); return; }
    check = checkFill(q, given);
  }
  session.results[q.id] = { given, all: check.all, parts: check.parts, conf: session.conf, ts: Date.now() };
  recordAnswer(q, check.all, session.conf);
  renderQuestion();
}

function nextQuestion() {
  if (!session) return;
  const total = sessionTotal();
  if (session.i + 1 >= total) {
    if (session.mode === "mock") submitMock(false);
    else finishSession();
    return;
  }
  const prevQ = QBY[session.ids[session.i]];
  const prevRes = session.results[prevQ.id];
  session.i++;
  session.conf = null;
  if (session.adaptive && session.ids.length < session.max) {
    const delta = prevRes && prevRes.all ? 1 : -1;
    session.target = clamp(session.target + delta, 1, 3);
    const nid = pickAdaptive(session);
    if (nid) session.ids.push(nid);
  }
  renderQuestion();
}

function submitMock(auto) {
  if (!session || session.mode !== "mock") return;
  const blanks = session.ids.filter(id => session.results[id] === undefined && session.draft[id] === undefined).length;
  if (!auto && blanks > 0 && !window.confirm(`还有 ${blanks} 题没有作答，确定交卷？`)) return;
  session.ids.forEach(id => {
    if (session.results[id]) return;
    const q = QBY[id];
    let given, check;
    if (q.type === "mc") {
      given = session.draft[id];
      check = { all: given === q.answer, parts: [] };
    } else {
      given = (session.draft[id] || []).slice();
      check = checkFill(q, given);
    }
    session.results[id] = { given, all: check.all, parts: check.parts, conf: null, ts: Date.now() };
    recordAnswer(q, check.all, null);
  });
  finishSession();
}

function recordAnswer(q, correct, conf) {
  const a = state.answers[q.id] || { streak: 0, attempts: 0 };
  a.attempts = (a.attempts || 0) + 1;
  a.correct = !!correct;
  a.streak = correct ? (a.streak || 0) + 1 : 0;
  a.ts = Date.now();
  a.conf = conf || null;
  state.answers[q.id] = a;
  const prevBox = state.review[q.id] && typeof state.review[q.id].box === "number" ? state.review[q.id].box : 0;
  const box = correct ? Math.min(prevBox + 1, 3) : 0;
  const delays = [0, 4 * 3600e3, 12 * 3600e3, 24 * 3600e3, 72 * 3600e3];
  state.review[q.id] = { box, due: Date.now() + delays[box] };
  saveState();
  updateAll();
}

function finishSession() {
  if (!session) return;
  clearInterval(timerId);
  const container = session.container;
  const mode = session.mode;
  const title = session.title;
  const ids = session.ids.slice();
  const rows = ids.map(id => ({ q: QBY[id], res: session.results[id] })).filter(r => r.res);
  const correct = rows.filter(r => r.res.all).length;
  const total = rows.length || 1;
  const pct = Math.round(correct / total * 100);
  const byMod = { wa: [0, 0], pe: [0, 0], rec: [0, 0] };
  rows.forEach(r => { byMod[r.q.module][1]++; if (r.res.all) byMod[r.q.module][0]++; });
  const tagCount = {};
  rows.filter(r => !r.res.all).forEach(r => { tagCount[r.q.tag] = (tagCount[r.q.tag] || 0) + 1; });
  const tags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const highRisk = rows.filter(r => !r.res.all && r.res.conf === "high").length;
  const wrong = rows.filter(r => !r.res.all);
  const panelId = container.closest(".panel") ? container.closest(".panel").id.replace("panel-", "") : "exam";

  container.innerHTML = `
    <div class="quiz-wrap">
      <div class="quiz-top"><span class="qid">${title} · 完成</span><span class="diff">${mode === "mock" ? "模拟卷" : mode === "diagnostic" ? "诊断" : "练习"}</span></div>
      <h3 class="sub" style="margin-top:2px">${correct} / ${total} 正确 · ${pct}%</h3>
      <div class="result-grid">
        ${MODS.filter(k => byMod[k][1]).map(k => `<div class="result"><b>${byMod[k][0]}/${byMod[k][1]}</b><span>${MOD_LABEL[k]}</span></div>`).join("")}
        <div class="result"><b>${tags.length ? tags[0][1] : 0}</b><span>最高频错因${tags.length ? "：" + tags[0][0] : ""}</span></div>
      </div>
      ${highRisk ? `<div class="callout" style="margin-bottom:12px"><b>高风险 ${highRisk} 题：</b>你标了“确定”却答错。这是最该优先修的错因，不是粗心。</div>` : ""}
      ${tags.length ? `<h4 class="sub">错因排行</h4><div class="grid g2">${tags.map(([t, n]) => `<div class="card"><h4 style="font-size:14px">${t}</h4><p>${n} 题</p></div>`).join("")}</div>` : `<div class="callout green">没有错题。把同一套题再做一遍，确认不是蒙对。</div>`}
      <h4 class="sub">错题回顾</h4>
      ${wrong.length ? wrong.map(r => renderReviewItem(r.q, r.res)).join("") : `<p class="small muted">无。</p>`}
      <div class="quiz-actions">
        ${wrong.length ? `<button class="btn" id="retry-wrong">重做这 ${wrong.length} 道错题</button>` : ""}
        <button class="btn ghost" id="restart-session">再来一遍</button>
        <button class="btn ghost" id="back-panel">返回</button>
      </div>
    </div>`;

  const retry = $("#retry-wrong", container);
  if (retry) retry.onclick = () => startSession({ ids: wrong.map(r => r.q.id), mode: "practice", title: "错题重做", container });
  const restart = $("#restart-session", container);
  if (restart) restart.onclick = () => {
    if (mode === "mock") startSession({ ids: pickMock(), mode: "mock", title: "模拟卷 · 20 题", seconds: 30 * 60, container });
    else if (mode === "diagnostic") startSession({ ids: [], mode: "diagnostic", title: "自适应诊断 · 12 题", container });
    else startSession({ ids, mode: "practice", title, container });
  };
  const back = $("#back-panel", container);
  if (back) back.onclick = () => { container.innerHTML = ""; switchPanel(panelId); };
  renderAllTex(container);
}

function answerText(q, res) {
  if (!res) return "未作答";
  if (q.type === "mc") {
    if (res.given == null) return "未作答";
    return `${LETTER[res.given]}. ${q.options[res.given]}`;
  }
  return q.parts.map((p, i) => {
    const v = res.given && res.given[i] != null && String(res.given[i]).trim() !== "" ? res.given[i] : "—";
    return `${p.label}=${v}${p.unit || ""}`;
  }).join("；");
}
function correctText(q) {
  if (q.type === "mc") return `${LETTER[q.answer]}. ${q.options[q.answer]}`;
  return q.parts.map(p => `${p.label}=${p.answer}${p.unit || ""}`).join("；");
}
function renderReviewItem(q, res) {
  const qa = (window.LATEX_QA && LATEX_QA[q.id]) || {};
  const stem = latexifyInline(qa.stem || q.stem);
  const explain = latexifyInline(qa.explain || q.explain);
  return `<details class="example">
    <summary>${q.id.toUpperCase()} · ${MOD_LABEL[q.module]}<span class="src">${q.tag}</span></summary>
    <div class="example-body">
      <p class="q-stem" style="font-size:13px">${stem}</p>
      <p class="small">你的答案：<b>${esc(answerText(q, res))}</b></p>
      <p class="small">正确答案：<b>${esc(correctText(q))}</b></p>
      <div class="callout" style="margin-top:8px">${explain}</div>
    </div>
  </details>`;
}

function pickAdaptive(s) {
  const used = new Set(s.ids);
  const counts = { wa: 0, pe: 0, rec: 0 };
  s.ids.forEach(id => { if (QBY[id]) counts[QBY[id].module]++; });
  const targetMod = MODS.slice().sort((a, b) => counts[a] - counts[b])[0];
  let pool = QUESTIONS.filter(q => !used.has(q.id) && q.module === targetMod);
  if (!pool.length) pool = QUESTIONS.filter(q => !used.has(q.id));
  if (!pool.length) return null;
  const target = s.target || 2;
  pool.sort((a, b) => Math.abs(a.diff - target) - Math.abs(b.diff - target));
  const best = Math.abs(pool[0].diff - target);
  const candidates = pool.filter(q => Math.abs(q.diff - target) <= best + 0.5);
  return candidates[Math.floor(Math.random() * candidates.length)].id;
}

function pickMock() {
  const want = { wa: 7, pe: 7, rec: 6 };
  const out = [];
  MODS.forEach(m => {
    const pool = shuffle(moduleQuestions(m));
    out.push(...pool.slice(0, want[m]).map(q => q.id));
  });
  return shuffle(out);
}

function renderWrongCounter(q) {
  // no-op hook: kept for potential inline notes
}

/* ---------------- exam modes ---------------- */
function bindExamModes() {
  $("#rail-review").onclick = () => {
    const due = dueIds();
    const wrong = wrongIds();
    if (due.length) {
      startSession({ ids: due, mode: "practice", title: "今日复习 · 到期错题", container: $("#exam-stage") });
    } else if (wrong.length) {
      startSession({ ids: wrong, mode: "practice", title: "错题重做", container: $("#exam-stage") });
    } else {
      toast("今天没有到期错题。先做一轮诊断或模块自测。");
    }
    switchPanel("exam");
  };
  $$("#exam-launch .mode").forEach(b => {
    b.onclick = () => {
      const mode = b.dataset.mode;
      if (mode === "diagnostic") {
        startSession({ ids: [], mode: "diagnostic", title: "自适应诊断 · 12 题", container: $("#exam-stage") });
      } else if (mode === "mock") {
        startSession({ ids: pickMock(), mode: "mock", title: "模拟卷 · 20 题", seconds: 30 * 60, container: $("#exam-stage") });
      } else if (mode === "fill") {
        const ids = shuffle(QUESTIONS.filter(q => q.type === "fill")).map(q => q.id);
        startSession({ ids, mode: "practice", title: "填空专练 · " + ids.length + " 题", container: $("#exam-stage") });
      } else if (mode === "review") {
        const due = dueIds();
        const wrong = wrongIds();
        const ids = due.length ? due : wrong;
        if (!ids.length) { toast("还没有错题。先做诊断或模块自测。"); return; }
        startSession({ ids, mode: "practice", title: due.length ? "今日复习 · 到期错题" : "错题重做", container: $("#exam-stage") });
      }
    };
  });
  const print = $("#print-cheat");
  if (print) print.onclick = () => window.print();
  $$("[data-jump-panel]").forEach(b => {
    b.onclick = () => switchPanel(b.dataset.jumpPanel);
  });
  $$("[data-jump-exam]").forEach(b => {
    b.onclick = () => {
      const mode = b.dataset.jumpExam;
      switchPanel("exam");
      if (mode === "diagnostic") {
        startSession({ ids: [], mode: "diagnostic", title: "自适应诊断 · 12 题", container: $("#exam-stage") });
      }
    };
  });
}

/* ---------------- visualizations ---------------- */
function initViz(el) {
  const t = el.dataset.viz;
  const fn = {
    metcalfe: vizMetcalfe,
    twosided: vizTwoSided,
    fee: vizFee,
    access: vizAccess,
    funnel: vizFunnel,
    ab: vizAB,
    tfidf: vizTFIDF,
    cfuser: vizCFUser,
    cfitem: vizCFItem
  }[t];
  if (fn) fn(el);
}
function svgWrap(w, h, inner) {
  return `<svg class="viz-svg" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;
}
function sLine(x1, y1, x2, y2, stroke = "#e6dfd0", width = 1, dash = "") {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
}
function sText(x, y, txt, o = {}) {
  const size = o.size || 10;
  const fill = o.fill || "#736a5b";
  const anchor = o.anchor || "start";
  const weight = o.weight || 400;
  const family = o.mono ? "Consolas, monospace" : "Inter, sans-serif";
  const halo = o.halo === false ? "" : ` stroke="#fffdf8" stroke-width="2.4" paint-order="stroke"`;
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" font-family="${family}"${halo}>${txt}</text>`;
}
function sCircle(x, y, r = 4, fill = "#c2410c") {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#fffdf8" stroke-width="1.5"/>`;
}
function sRect(x, y, w, h, fill, opacity = 1) {
  return `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${fill}" opacity="${opacity}" rx="2"/>`;
}

/* --- Metcalfe --- */
function vizMetcalfe(box) {
  box.innerHTML = `
    <div class="viz-title">Metcalfe：连接数 = n(n−1)/2</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>当前 n <input type="range" min="10" max="100" step="5" value="40" data-n><span class="viz-readout" data-nv>40</span></label>
      <label>新增 k <input type="range" min="5" max="30" step="5" value="10" data-k><span class="viz-readout" data-kv>10</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">新增价值 = k×n + k(k−1)/2：新人与旧人的连接，加上新人彼此之间的连接。</div>`;
  const draw = () => {
    const n0 = Number(box.querySelector("[data-n]").value);
    const k = Number(box.querySelector("[data-k]").value);
    box.querySelector("[data-nv]").textContent = n0;
    box.querySelector("[data-kv]").textContent = k;
    const W = 640, H = 280, L = 48, R = 18, T = 16, B = 36, PW = W - L - R, PH = H - T - B;
    const x = n => L + (n / 130) * PW;
    const y = v => T + PH - (v / 8400) * PH;
    let g = "";
    for (let n = 0; n <= 120; n += 20) g += sLine(x(n), T, x(n), T + PH) + sText(x(n), H - 16, String(n), { anchor: "middle" });
    for (let v = 0; v <= 8000; v += 2000) g += sLine(L, y(v), L + PW, y(v)) + sText(L - 8, y(v) + 3, v.toLocaleString(), { anchor: "end", mono: true });
    g += sLine(L, T + PH, L + PW, T + PH, "#c3b9a4", 1.2);
    g += sLine(L, T, L, T + PH, "#c3b9a4", 1.2);
    g += sText(L - 30, T + 10, "V", { size: 11, fill: "#181511", mono: true });
    g += sText(L + PW, H - 3, "users n", { anchor: "end", size: 10 });
    const V = n => n * (n - 1) / 2;
    const pts = [];
    for (let n = 0; n <= 130; n += 2) pts.push(`${x(n)},${y(V(n))}`);
    // shaded increment
    const poly = [];
    for (let n = n0; n <= n0 + k; n++) poly.push(`${x(n)},${y(V(n))}`);
    poly.push(`${x(n0 + k)},${y(0)}`, `${x(n0)},${y(0)}`);
    g += `<polygon points="${poly.join(" ")}" fill="#fbe9df" opacity="0.9"/>`;
    g += `<polyline points="${pts.join(" ")}" fill="none" stroke="#c2410c" stroke-width="2.4"/>`;
    g += sCircle(x(n0), y(V(n0)), 4.5, "#1d4ed8");
    g += sCircle(x(n0 + k), y(V(n0 + k)), 4.5, "#c2410c");
    g += sLine(x(n0), y(V(n0)), x(n0), y(0), "#1d4ed8", 1, "4 3");
    g += sLine(x(n0 + k), y(V(n0 + k)), x(n0 + k), y(0), "#c2410c", 1, "4 3");
    const dv = V(n0 + k) - V(n0);
    const pct = dv / V(n0) * 100;
    g += sText(x(n0) + 5, y(V(n0)) + 15, `V(${n0})=${V(n0).toLocaleString()}`, { fill: "#1d4ed8", size: 10.5, weight: 700 });
    const anchorEnd = x(n0 + k) > 560;
    g += sText(x(n0 + k) + (anchorEnd ? -6 : 6), y(V(n0 + k)) - 8, `V(${n0 + k})=${V(n0 + k).toLocaleString()}`, { fill: "#c2410c", size: 10.5, weight: 700, anchor: anchorEnd ? "end" : "start" });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `ΔV=${dv.toLocaleString()} · 增幅 ${pct.toFixed(2)}%`;
  };
  box.querySelector("[data-n]").oninput = draw;
  box.querySelector("[data-k]").oninput = draw;
  draw();
}

/* --- Two-sided participation --- */
function vizTwoSided(box) {
  box.innerHTML = `
    <div class="viz-title">两侧参与：两条反应线只有一个交点</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>雇主侧价格 p<sup>E</sup> <input type="range" min="10" max="35" step="1" value="20" data-pe><span class="viz-readout" data-pev>20</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">p<sup>E</sup> 上升 → 雇主反应线左移 → 均衡 Q<sup>E</sup> 下降；另一侧也随之下降。</div>`;
  const draw = () => {
    const pe = Number(box.querySelector("[data-pe]").value);
    box.querySelector("[data-pev]").textContent = pe;
    const W = 640, H = 300, L = 54, R = 18, T = 18, B = 40, PW = W - L - R, PH = H - T - B;
    const x = q => L + (q / 140) * PW;
    const y = q => T + PH - (q / 140) * PH;
    let g = "";
    for (let q = 0; q <= 140; q += 20) g += sLine(x(q), T, x(q), T + PH) + sText(x(q), H - 16, String(q), { anchor: "middle" });
    for (let q = 0; q <= 140; q += 20) g += sLine(L, y(q), L + PW, y(q)) + sText(L - 8, y(q) + 3, String(q), { anchor: "end", mono: true });
    g += sLine(L, T + PH, L + PW, T + PH, "#c3b9a4", 1.2);
    g += sLine(L, T, L, T + PH, "#c3b9a4", 1.2);
    g += sText(L + PW, H - 3, "Q^E", { anchor: "end", size: 10, mono: true });
    g += sText(L - 34, T + 10, "Q^F", { size: 10, mono: true });
    const pts = (fn, xmin, xmax) => {
      const out = [];
      for (let q = xmin; q <= xmax; q += 0.5) {
        const v = fn(q);
        if (v >= -0.01 && v <= 140.01) out.push(`${x(q)},${y(clamp(v, 0, 140))}`);
      }
      return out.join(" ");
    };
    g += `<polyline points="${pts(q => (q - 100 + 2 * pe) / 0.4, Math.max(0, 100 - 2 * pe), 140)}" fill="none" stroke="#c2410c" stroke-width="2.3"/>`;
    g += `<polyline points="${pts(q => 60 + 0.25 * q, 0, 140)}" fill="none" stroke="#047857" stroke-width="2.3"/>`;
    const qe = (124 - 2 * pe) / 0.9;
    const qf = 60 + 0.25 * qe;
    g += sLine(x(qe), y(qf), x(qe), y(0), "#181511", 1, "4 3");
    g += sLine(x(0), y(qf), x(qe), y(qf), "#181511", 1, "4 3");
    g += sCircle(x(qe), y(qf), 5.5, "#181511");
    g += sText(x(qe) + 7, y(qf) - 8, `(${qe.toFixed(2)}, ${qf.toFixed(2)})`, { fill: "#181511", size: 11, weight: 700, mono: true });
    g += sText(x(qe), y(0) + 14, "Q^E*", { anchor: "middle", fill: "#181511", size: 10, mono: true });
    g += sText(x(0) - 6, y(qf) + 4, "Q^F*", { anchor: "end", fill: "#181511", size: 10, mono: true });
    g += sText(L + 8, T + 14, "雇主反应线", { fill: "#c2410c", size: 10, weight: 700 });
    g += sText(L + 8, T + 28, "自由职业者反应线", { fill: "#047857", size: 10, weight: 700 });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `Q^E=${qe.toFixed(2)} · Q^F=${qf.toFixed(2)}`;
  };
  box.querySelector("[data-pe]").oninput = draw;
  draw();
}

/* --- Transaction fee wedge --- */
function vizFee(box) {
  box.innerHTML = `
    <div class="viz-title">交易费：买方价与卖方价之间插入一个楔子</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>交易费 f <input type="range" min="0" max="20" step="1" value="10" data-f><span class="viz-readout" data-fv>10</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">份额由斜率决定：买方 d/(b+d)，卖方 b/(b+d)。本例 60% / 40%，与“向谁收”无关。</div>`;
  const draw = () => {
    const f = Number(box.querySelector("[data-f]").value);
    box.querySelector("[data-fv]").textContent = f;
    const W = 640, H = 300, L = 54, R = 18, T = 18, B = 40, PW = W - L - R, PH = H - T - B;
    const x = q => L + (q / 90) * PW;
    const y = p => T + PH - (p / 60) * PH;
    let g = "";
    for (let q = 0; q <= 90; q += 10) g += sLine(x(q), T, x(q), T + PH) + sText(x(q), H - 16, String(q), { anchor: "middle" });
    for (let p = 0; p <= 60; p += 10) g += sLine(L, y(p), L + PW, y(p)) + sText(L - 8, y(p) + 3, String(p), { anchor: "end", mono: true });
    g += sLine(L, T + PH, L + PW, T + PH, "#c3b9a4", 1.2);
    g += sLine(L, T, L, T + PH, "#c3b9a4", 1.2);
    g += sText(L + PW, H - 3, "Q", { anchor: "end", size: 10, mono: true });
    g += sText(L - 34, T + 10, "P", { size: 10, mono: true });
    const pts = (fn, qmin, qmax) => {
      const out = [];
      for (let q = qmin; q <= qmax; q += 0.5) {
        const v = fn(q);
        if (v >= 0 && v <= 60) out.push(`${x(q)},${y(v)}`);
      }
      return out.join(" ");
    };
    g += `<polyline points="${pts(q => 60 - q / 2, 0, 90)}" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>`;
    g += `<polyline points="${pts(q => (q - 20) / 3, 20, 90)}" fill="none" stroke="#c2410c" stroke-width="2.3"/>`;
    const ps = (100 - 2 * f) / 5;
    const q = 20 + 3 * ps;
    const pb = ps + f;
    g += sLine(x(q), y(ps), x(q), y(pb), "#c2410c", 3);
    g += sLine(L, y(ps), x(q), y(ps), "#c2410c", 1, "4 3");
    g += sLine(L, y(pb), x(q), y(pb), "#c2410c", 1, "4 3");
    g += sCircle(x(q), y(ps), 4, "#c2410c");
    g += sCircle(x(q), y(pb), 4, "#1d4ed8");
    g += sText(L + 6, y(pb) - 5, `P^D=${pb.toFixed(1)}`, { fill: "#1d4ed8", size: 10.5, weight: 700, mono: true });
    g += sText(L + 6, y(ps) + 13, `P^S=${ps.toFixed(1)}`, { fill: "#c2410c", size: 10.5, weight: 700, mono: true });
    g += sText(x(q) + 7, (y(ps) + y(pb)) / 2 + 4, `f=${f}`, { fill: "#c2410c", size: 11, weight: 700, mono: true });
    g += sText(x(q), y(0) + 14, "Q*", { anchor: "middle", fill: "#181511", size: 10, mono: true });
    g += sText(L + 8, T + 14, "Demand", { fill: "#1d4ed8", size: 10, weight: 700 });
    g += sText(L + 8, T + 28, "Supply", { fill: "#c2410c", size: 10, weight: 700 });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `Q=${q.toFixed(1)} · P^S=${ps.toFixed(1)} · P^D=${pb.toFixed(1)}`;
  };
  box.querySelector("[data-f]").oninput = draw;
  draw();
}

/* --- Access fee profit --- */
function vizAccess(box) {
  box.innerHTML = `
    <div class="viz-title">Access fee：降价不一定增利</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>学生 access fee p<sup>D</sup> <input type="range" min="4" max="18" step="0.5" value="12" data-p><span class="viz-readout" data-pv>12</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">Q<sup>D</sup> = 4400 − 200p<sup>D</sup>；讲师侧固定 300 人、每人贡献 20；F=8,000。最优 p≈13，不是越低越好。</div>`;
  const draw = () => {
    const p = Number(box.querySelector("[data-p]").value);
    box.querySelector("[data-pv]").textContent = p;
    const W = 640, H = 290, L = 58, R = 18, T = 18, B = 40, PW = W - L - R, PH = H - T - B;
    const x = v => L + ((v - 4) / 14) * PW;
    const y = v => T + PH - ((v + 3000) / 18000) * PH;
    let g = "";
    for (let v = 4; v <= 18; v += 2) g += sLine(x(v), T, x(v), T + PH) + sText(x(v), H - 16, String(v), { anchor: "middle" });
    for (let v = -3000; v <= 15000; v += 3000) g += sLine(L, y(v), L + PW, y(v)) + sText(L - 8, y(v) + 3, (v / 1000) + "k", { anchor: "end", mono: true });
    g += sLine(L, y(0), L + PW, y(0), "#c3b9a4", 1.2);
    g += sLine(L, T, L, T + PH, "#c3b9a4", 1.2);
    g += sText(L + PW, H - 3, "p^D", { anchor: "end", size: 10, mono: true });
    g += sText(L - 36, T + 10, "π", { size: 10, mono: true });
    const profit = v => {
      const q = 4400 - 200 * v;
      return (v - 4) * q + 6000 - 8000;
    };
    const pts = [];
    for (let v = 4; v <= 18; v += 0.25) pts.push(`${x(v)},${y(profit(v))}`);
    g += `<polyline points="${pts.join(" ")}" fill="none" stroke="#047857" stroke-width="2.4"/>`;
    g += sCircle(x(p), y(profit(p)), 5, "#c2410c");
    g += sLine(x(p), y(profit(p)), x(p), y(-3000), "#c2410c", 1, "4 3");
    const qd = 4400 - 200 * p;
    g += sText(x(p) + 7, y(profit(p)) - 8, `π=${fmtMoney(profit(p))}`, { fill: "#c2410c", size: 11, weight: 700, mono: true });
    g += sText(L + 8, T + 14, "利润曲线", { fill: "#047857", size: 10, weight: 700 });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `Q^D=${Math.round(qd)} · 学生贡献=${fmtMoney((p - 4) * qd)} · π=${fmtMoney(profit(p))}`;
  };
  box.querySelector("[data-p]").oninput = draw;
  draw();
}

/* --- Funnel --- */
function vizFunnel(box) {
  const rows = [
    { name: "Rates & Availability", v: 2347892 },
    { name: "Review Itinerary", v: 367495 },
    { name: "Guest Info", v: 103471 },
    { name: "Confirmation", v: 72498 }
  ];
  const W = 640, H = 330;
  let g = "";
  rows.forEach((r, i) => {
    const y = 22 + i * 76;
    const w = Math.max(52, 520 * Math.sqrt(r.v / rows[0].v));
    const colors = ["#1d4ed8", "#3b6fe0", "#6b93e8", "#9db8ef"];
    g += sText(20, y - 5, r.name, { size: 11, fill: "#181511", weight: 700 });
    g += sRect(20, y, w, 28, colors[i]);
    g += sText(28, y + 18, r.v.toLocaleString(), { size: 11, fill: i < 2 ? "#ffffff" : "#181511", weight: 700, mono: true, halo: false });
    if (i > 0) {
      const rate = r.v / rows[i - 1].v * 100;
      g += sText(20, y + 44, `↓ ${rate.toFixed(2)}%`, { size: 10.5, fill: "#c2410c", weight: 700, mono: true });
    }
  });
  g += sText(620, 12, "整体 3.09%", { anchor: "end", size: 11, fill: "#047857", weight: 700, mono: true });
  g += sText(20, 320, "宽度按 √人数 缩放，否则后两步几乎看不见；数字仍是真实值。", { size: 9.5, fill: "#736a5b" });
  box.innerHTML = `<div class="viz-title">Marriott 漏斗：每一步除以紧邻的上一步</div>${svgWrap(W, H, g)}`;
}

/* --- A/B lift --- */
function vizAB(box) {
  box.innerHTML = `
    <div class="viz-title">A/B：相对提升 vs 绝对增量</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>未来访客 N <input type="range" min="0" max="50000" step="1000" value="20000" data-n><span class="viz-readout" data-nv>20,000</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">相对提升=(6%−5%)/5%=20%；绝对增量=N×1pp。不要把 20% 乘到 N 上。</div>`;
  const draw = () => {
    const n = Number(box.querySelector("[data-n]").value);
    box.querySelector("[data-nv]").textContent = n.toLocaleString();
    const W = 640, H = 260, L = 50, R = 20, T = 20, B = 36, PW = W - L - R, PH = H - T - B;
    const y = r => T + PH - (r / 8) * PH;
    const base = y(0);
    let g = "";
    for (let r = 0; r <= 8; r += 2) g += sLine(L, y(r), L + PW, y(r)) + sText(L - 8, y(r) + 3, r + "%", { anchor: "end", mono: true });
    g += sLine(L, base, L + PW, base, "#c3b9a4", 1.2);
    const bars = [{ name: "A (control)", r: 5, x: 190, color: "#9db8ef" }, { name: "B (treatment)", r: 6, x: 370, color: "#1d4ed8" }];
    bars.forEach(b => {
      const h = (b.r / 8) * PH;
      g += sRect(b.x, base - h, 100, h, b.color);
      g += sText(b.x + 50, base - h - 7, b.r + "%", { anchor: "middle", size: 11, weight: 700, fill: "#181511", mono: true });
      g += sText(b.x + 50, base + 15, b.name, { anchor: "middle", size: 10, fill: "#736a5b" });
    });
    g += sLine(L, y(5), L + PW, y(5), "#c2410c", 1, "5 4");
    g += sText(L + 8, y(5) - 5, "control 5%", { size: 9.5, fill: "#c2410c" });
    g += sText(540, T + 14, "+1 pp", { anchor: "middle", size: 12, fill: "#047857", weight: 700 });
    g += sText(540, T + 30, "+20% rel.", { anchor: "middle", size: 11, fill: "#047857", weight: 700 });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `额外购买 = ${n.toLocaleString()} × 1% = ${Math.round(n * 0.01).toLocaleString()}`;
  };
  box.querySelector("[data-n]").oninput = draw;
  draw();
}

/* --- TF-IDF --- */
function vizTFIDF(box) {
  const terms = ["data", "science", "machine", "statistics", "learning", "algorithms", "history", "politics", "society"];
  const tfidf = {
    data: [0.1003, 0.1003, 0, 0],
    science: [0.1003, 0.1003, 0, 0],
    machine: [0.1003, 0, 0.1003, 0],
    statistics: [0, 0.2007, 0, 0],
    learning: [0, 0, 0.2007, 0],
    algorithms: [0, 0, 0.2007, 0],
    history: [0, 0, 0, 0.2007],
    politics: [0, 0, 0, 0.2007],
    society: [0, 0, 0, 0.2007]
  };
  const raw = {
    data: [1, 1, 0, 0], science: [1, 1, 0, 0], machine: [1, 0, 1, 0],
    statistics: [0, 1, 0, 0], learning: [0, 0, 1, 0], algorithms: [0, 0, 1, 0],
    history: [0, 0, 0, 1], politics: [0, 0, 0, 1], society: [0, 0, 0, 1]
  };
  box.innerHTML = `
    <div class="viz-title">TF-IDF：稀有词权重更高</div>
    <div class="quiz-actions" style="margin:0 0 8px">
      <button class="btn sm" data-w="tfidf">TF-IDF 权重</button>
      <button class="btn sm ghost" data-w="raw">原始词频</button>
      <span class="viz-readout" data-out></span>
    </div>
    <div data-table></div>
    <div class="viz-note">A、B 共有 data 与 science。TF-IDF 下 statistics 的 IDF 更大；原始词频下 B 的三个词等权。</div>`;
  let mode = "tfidf";
  const draw = () => {
    const data = mode === "tfidf" ? tfidf : raw;
    const fmt = v => v === 0 ? "0" : (mode === "tfidf" ? v.toFixed(3) : String(v));
    const rows = terms.map(t => `<tr><td class="m">${t}</td>${data[t].map(v => `<td class="m" style="text-align:right">${fmt(v)}</td>`).join("")}</tr>`).join("");
    box.querySelector("[data-table]").innerHTML = `<table class="steps tfidf-table">
      <thead><tr><th>term</th><th style="text-align:right">A</th><th style="text-align:right">B</th><th style="text-align:right">C</th><th style="text-align:right">D</th></tr></thead>
      <tbody>${rows}</tbody></table>`;
    const cos = mode === "tfidf" ? 0.4714 : 2 / 3;
    box.querySelector("[data-out]").textContent = `cos(A,B)=${cos.toFixed(4)}`;
    $$("[data-w]", box).forEach(b => b.classList.toggle("ghost", b.dataset.w !== mode));
  };
  $$("[data-w]", box).forEach(b => b.onclick = () => { mode = b.dataset.w; draw(); });
  draw();
}

/* --- User-based CF --- */
function vizCFUser(box) {
  box.innerHTML = `
    <div class="viz-title">User-CF：邻居的“超额评分”加权</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>邻居数 k <input type="range" min="1" max="3" step="1" value="3" data-k><span class="viz-readout" data-kv>3</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">Ben: sim .8, dev +1.5；Chris: sim .6, dev 0；Diana: sim −.4, dev −2.0。Diana 两个负号相乘，贡献为正。</div>`;
  const rows = [
    { name: "Ben", sim: 0.8, dev: 1.5 },
    { name: "Chris", sim: 0.6, dev: 0 },
    { name: "Diana", sim: -0.4, dev: -2.0 }
  ];
  const draw = () => {
    const k = Number(box.querySelector("[data-k]").value);
    box.querySelector("[data-kv]").textContent = k;
    const W = 640, H = 300, T = 24, B = 30, PH = H - T - B;
    const baseX = 330;
    const scale = 120 / 1.2;
    let g = "";
    g += sLine(baseX, T, baseX, T + PH, "#c3b9a4", 1.2);
    g += sText(baseX, T - 8, "contribution = sim × deviation", { anchor: "middle", size: 9.5, fill: "#736a5b" });
    let num = 0, den = 0;
    rows.forEach((r, i) => {
      const y = T + 34 + i * 78;
      const included = i < k;
      const c = r.sim * r.dev;
      if (included) { num += c; den += Math.abs(r.sim); }
      const w = Math.abs(c) * scale;
      const x = c >= 0 ? baseX : baseX - w;
      g += sRect(x, y - 20, w, 34, c >= 0 ? "#047857" : "#b91c1c", included ? 0.9 : 0.18);
      g += sText(20, y - 6, r.name, { size: 12, fill: included ? "#181511" : "#b3ab9c", weight: 700 });
      g += sText(20, y + 10, `sim=${r.sim} · dev=${r.dev > 0 ? "+" : ""}${r.dev}`, { size: 10, fill: "#736a5b", mono: true });
      g += sText(c >= 0 ? x + w + 7 : x - 7, y + 3, `${c > 0 ? "+" : ""}${c.toFixed(2)}`, { size: 10.5, fill: included ? "#181511" : "#b3ab9c", anchor: c >= 0 ? "start" : "end", mono: true });
    });
    const pred = 3.8 + num / den;
    g += sText(20, H - 12, `分子=${num.toFixed(2)} · 分母=${den.toFixed(2)}（绝对值和）`, { size: 10.5, fill: "#181511", mono: true });
    g += sText(620, T + 10, `r̂ = 3.8 + ${num.toFixed(2)}/${den.toFixed(2)} = ${pred.toFixed(2)}`, { anchor: "end", size: 11, fill: "#c2410c", weight: 700, mono: true });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `r̂=${pred.toFixed(2)} · 分母=${den.toFixed(1)}`;
  };
  box.querySelector("[data-k]").oninput = draw;
  draw();
}

/* --- Item-based CF --- */
function vizCFItem(box) {
  box.innerHTML = `
    <div class="viz-title">Item-CF：目标用户对相似物品的评分加权</div>
    <div data-svg></div>
    <div class="viz-controls">
      <label>使用前 k 个相似物品 <input type="range" min="1" max="4" step="1" value="4" data-k><span class="viz-readout" data-kv>4</span></label>
      <span class="viz-readout" data-out></span>
    </div>
    <div class="viz-note">A: sim .8, rating 5；B: .6, 4；C: .3, 2；D: −.2, 1。负相似度在分子保留负号，分母取绝对值。</div>`;
  const rows = [
    { name: "A", sim: 0.8, rating: 5 },
    { name: "B", sim: 0.6, rating: 4 },
    { name: "C", sim: 0.3, rating: 2 },
    { name: "D", sim: -0.2, rating: 1 }
  ];
  const draw = () => {
    const k = Number(box.querySelector("[data-k]").value);
    box.querySelector("[data-kv]").textContent = k;
    const W = 640, H = 300, T = 24, B = 30, PH = H - T - B;
    const baseX = 300;
    const scale = 140 / 4;
    let g = "";
    g += sLine(baseX, T, baseX, T + PH, "#c3b9a4", 1.2);
    g += sText(baseX, T - 8, "contribution = sim × rating", { anchor: "middle", size: 9.5, fill: "#736a5b" });
    let num = 0, den = 0;
    rows.forEach((r, i) => {
      const y = T + 30 + i * 58;
      const included = i < k;
      const c = r.sim * r.rating;
      if (included) { num += c; den += Math.abs(r.sim); }
      const w = Math.abs(c) * scale;
      const x = c >= 0 ? baseX : baseX - w;
      g += sRect(x, y - 17, w, 28, c >= 0 ? "#047857" : "#b91c1c", included ? 0.9 : 0.18);
      g += sText(20, y - 2, `Movie ${r.name}`, { size: 12, fill: included ? "#181511" : "#b3ab9c", weight: 700 });
      g += sText(20, y + 13, `sim=${r.sim} · rating=${r.rating}`, { size: 10, fill: "#736a5b", mono: true });
      g += sText(c >= 0 ? x + w + 7 : x - 7, y + 4, `${c > 0 ? "+" : ""}${c.toFixed(2)}`, { size: 10.5, fill: included ? "#181511" : "#b3ab9c", anchor: c >= 0 ? "start" : "end", mono: true });
    });
    const pred = num / den;
    g += sText(20, H - 12, `分子=${num.toFixed(2)} · 分母=${den.toFixed(2)}（绝对值和）`, { size: 10.5, fill: "#181511", mono: true });
    g += sText(620, T + 10, `r̂ = ${num.toFixed(2)}/${den.toFixed(2)} = ${pred.toFixed(2)}`, { anchor: "end", size: 11, fill: "#c2410c", weight: 700, mono: true });
    box.querySelector("[data-svg]").innerHTML = svgWrap(W, H, g);
    box.querySelector("[data-out]").textContent = `r̂=${pred.toFixed(2)} · 分母=${den.toFixed(1)}`;
  };
  box.querySelector("[data-k]").oninput = draw;
  draw();
}

/* ---------------- init ---------------- */
function init() {
  renderPlan();
  renderCheat();
  renderAppendix();
  renderGlossary();
  MODS.forEach(renderModule);
  bindNav();
  bindExamModes();
  updateAll();
  const id = location.hash.replace("#", "") || state.activePanel || "map";
  switchPanel($("#panel-" + id) ? id : "map", false);
  autoTex(document.body);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
