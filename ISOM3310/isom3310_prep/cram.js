/* ISOM3310 一天抢分 · 目标 B */
"use strict";

const CRAM_STORE = "isom3310_cram_v1";
let cramState = loadCram();
let drillState = {};
let sprintSession = null;
let sprintTimer = null;

function loadCram() {
  try {
    const s = JSON.parse(localStorage.getItem(CRAM_STORE)) || {};
    return { formulas: s.formulas || {}, cards: s.cards || {}, checks: s.checks || {} };
  } catch (e) { return { formulas: {}, cards: {}, checks: {} }; }
}
function saveCram() {
  try { localStorage.setItem(CRAM_STORE, JSON.stringify(cramState)); } catch (e) {}
}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const rint = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const rf = (a, b, d = 1) => +(a + Math.random() * (b - a)).toFixed(d);
const r2 = n => +Number(n).toFixed(2);
const r4 = n => +Number(n).toFixed(4);
const money = n => Number(n).toLocaleString("en-US");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function cramMath(root = document) {
  if (!window.renderMathInElement) return;
  renderMathInElement(root, {
    delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
    throwOnError: false,
    ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
  });
}
function renderFormulaBoxes(root = document) {
  if (!window.katex) return;
  $$("[data-tex]", root).forEach(el => {
    if (el.dataset.rendered) return;
    katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
    el.dataset.rendered = "1";
  });
  cramMath(root);
}

/* ---------------- formula drills ---------------- */
const DRILLS = {
  campaign() {
    const impA = rint(40, 80) * 1000, impB = rint(25, 60) * 1000;
    const rA = rf(4, 7), rB = rf(4, 7);
    const clkA = Math.round(impA * rA / 100), clkB = Math.round(impB * rB / 100);
    const pA = Math.round(clkA * rf(3, 6) / 100), pB = Math.round(clkB * rf(3, 6) / 100);
    const ctr = (clkA + clkB) / (impA + impB) * 100;
    const cvr = (pA + pB) / (clkA + clkB) * 100;
    return {
      q: `Campaign A: ${money(impA)} impressions, ${money(clkA)} clicks, ${money(pA)} purchases. Campaign B: ${money(impB)} impressions, ${money(clkB)} clicks, ${money(pB)} purchases.`,
      parts: [{ label: "(a) Combined CTR", answer: r2(ctr), tol: 0.05, unit: "%" }, { label: "(b) Combined purchase CVR among clicks", answer: r2(cvr), tol: 0.03, unit: "%" }],
      steps: [`\\(\\mathrm{CTR}=\\frac{${money(clkA)}+${money(clkB)}}{${money(impA)}+${money(impB)}}=${r2(ctr)}\\%\\)`, `\\(\\mathrm{CVR}=\\frac{${money(pA)}+${money(pB)}}{${money(clkA)}+${money(clkB)}}=${r2(cvr)}\\%\\)`]
    };
  },
  traffic() {
    const visits = Array.from({ length: 6 }, () => rint(1, 5));
    const pv = visits.map(v => v * rint(1, 4));
    const tv = visits.reduce((a, b) => a + b, 0), tp = pv.reduce((a, b) => a + b, 0);
    const single = Math.min(rint(2, 5), tv);
    const avg = tp / tv, bounce = single / tv * 100;
    return {
      q: `Six customers made visits [${visits.join(", ")}] and generated page views [${pv.join(", ")}]. Exactly ${single} visits had a single page view.`,
      parts: [{ label: "(a) Average page views per visit", answer: r2(avg), tol: 0.01, unit: "" }, { label: "(b) Bounce rate", answer: r2(bounce), tol: 0.05, unit: "%" }],
      steps: [`总访问 \\(=${tv}\\)，总浏览 \\(=${tp}\\)；平均 \\(=${tp}/${tv}=${r2(avg)}\\)`, `弹跳率 \\(=${single}/${tv}=${r2(bounce)}\\%\\)（分母是 visits）`]
    };
  },
  ab() {
    const vA = rint(8, 15) * 1000, vB = vA;
    const a = rf(4, 6), b = +(a + rf(1, 2)).toFixed(1);
    const pA = Math.round(vA * a / 100), pB = Math.round(vB * b / 100);
    const future = rint(2, 5) * 10000;
    const lift = (b - a) / a * 100, extra = future * (b - a) / 100;
    return {
      q: `Version A: ${money(vA)} visitors, ${money(pA)} purchases. Version B: ${money(vB)} visitors, ${money(pB)} purchases.`,
      parts: [{ label: "(a) Relative conversion improvement", answer: r2(lift), tol: 0.1, unit: "%" }, { label: `(b) Additional purchases if ${money(future)} future visitors use B`, answer: r2(extra), tol: 0.5, unit: "" }],
      steps: [`A \\(=${r2(a)}\\%\\)，B \\(=${r2(b)}\\%\\)；相对提升 \\(=\\frac{${r2(b)}-${r2(a)}}{${r2(a)}}=${r2(lift)}\\%\\)`, `增量 \\(=${money(future)}\\times(${r2(b)}\\%-${r2(a)}\\%)=${r2(extra)}\\)`]
    };
  },
  metcalfe() {
    const n = rint(20, 80), k = rint(5, 20);
    const V = x => x * (x - 1) / 2;
    const d = V(n + k) - V(n), pct = d / V(n) * 100;
    return {
      q: `A platform grows from ${n} users to ${n + k} users. \\(V(n)=n(n-1)/2\\).`,
      parts: [{ label: "(a) Additional network value", answer: d, tol: 0.5, unit: "" }, { label: "(b) Percentage increase", answer: r2(pct), tol: 0.05, unit: "%" }],
      steps: [`\\(V(${n})=${money(V(n))}\\)，\\(V(${n + k})=${money(V(n + k))}\\)，\\(\\Delta V=${money(d)}\\)`, `增幅 \\(=${money(d)}/${money(V(n))}=${r2(pct)}\\%\\)`]
    };
  },
  twosided() {
    let a, b, c, d, e, g, pE, pF, qe, qf, den;
    do {
      a = rint(90, 130); b = rf(1.5, 2.5); c = rf(.3, .5); d = rint(70, 110); e = rf(1, 2); g = rf(.2, .35, 2);
      pE = rint(15, 25); pF = rint(5, 15);
      den = 1 - c * g;
      qe = (a - b * pE + c * (d - e * pF)) / den;
      qf = d - e * pF + g * qe;
    } while (qe <= 0 || qf <= 0 || den <= .2);
    return {
      q: `\\(Q^E=${a}-${b}p^E+${c}Q^F\\) and \\(Q^F=${d}-${e}p^F+${g}Q^E\\); \\(p^E=${pE}\\), \\(p^F=${pF}\\).`,
      parts: [{ label: "(a) Equilibrium Q^E", answer: r2(qe), tol: 0.03, unit: "" }, { label: "(b) Equilibrium Q^F", answer: r2(qf), tol: 0.03, unit: "" }],
      steps: [`\\(Q^E=${r2(a - b * pE)}+${c}Q^F\\)，\\(Q^F=${r2(d - e * pF)}+${g}Q^E\\)`, `代入得 \\(${r2(den)}Q^E=${r2(a - b * pE + c * (d - e * pF))}\\)，所以 \\(Q^E=${r2(qe)}\\)，\\(Q^F=${r2(qf)}\\)`]
    };
  },
  access() {
    const qD = rint(8, 20) * 100, pD = rint(10, 25), cD = rint(4, 8);
    const qS = rint(1, 3) * 100, pS = rint(30, 50), cS = rint(10, 20), F = rint(5, 10) * 1000;
    const newP = Math.max(cD + 1, pD - rint(2, 6)), newQ = qD + rint(2, 8) * 100;
    const initial = (pD - cD) * qD + (pS - cS) * qS - F;
    const next = (newP - cD) * newQ + (pS - cS) * qS - F;
    return {
      q: `Students: fee $${pD}, participants ${money(qD)}, service cost $${cD}. Instructors: fee $${pS}, participants ${money(qS)}, service cost $${cS}. Fixed cost $${money(F)}.`,
      parts: [{ label: "(a) Initial profit", answer: initial, tol: 1, unit: "$" }, { label: `(b) New profit if student fee is $${newP} and participation is ${money(newQ)}`, answer: next, tol: 1, unit: "$" }],
      steps: [`初始 \\(=(${pD}-${cD})${money(qD)}+(${pS}-${cS})${money(qS)}-${money(F)}=${money(initial)}\\)`, `新 \\(=(${newP}-${cD})${money(newQ)}+(${pS}-${cS})${money(qS)}-${money(F)}=${money(next)}\\)`]
    };
  },
  tfidf() {
    const sets = [
      { books: [["cloud", "computing", "security"], ["cloud", "storage", "backup"], ["security", "encryption", "network"], ["cooking", "recipes", "kitchen"]], term: "security" },
      { books: [["music", "jazz", "concert"], ["music", "rock", "festival"], ["concert", "ticket", "venue"], ["biology", "cells", "genetics"]], term: "jazz" },
      { books: [["data", "science", "machine", "learning"], ["data", "science", "statistics"], ["machine", "learning", "algorithms"], ["history", "politics", "society"]], term: "statistics" },
      { books: [["red", "apple", "sweet", "fruit"], ["red", "wine", "grape", "vineyard"], ["fruit", "juice", "orange", "sweet"], ["car", "engine", "tire", "road"]], term: "apple" }
    ];
    const s = sets[rint(0, sets.length - 1)];
    const N = s.books.length, vocab = [...new Set(s.books.flat())], df = {};
    for (const b of s.books) for (const w of new Set(b)) df[w] = (df[w] || 0) + 1;
    const idf = w => Math.log10(N / df[w]);
    const vec = b => { const tf = {}; for (const w of b) tf[w] = (tf[w] || 0) + 1; return vocab.map(w => (tf[w] || 0) / b.length * idf(w)); };
    const va = vec(s.books[0]), vb = vec(s.books[1]);
    const dot = va.reduce((z, x, i) => z + x * vb[i], 0);
    const na = Math.sqrt(va.reduce((z, x) => z + x * x, 0)), nb = Math.sqrt(vb.reduce((z, x) => z + x * x, 0));
    const cos = dot / (na * nb), termIdf = idf(s.term);
    return {
      q: `Books: A: ${s.books[0].join(" ")}; B: ${s.books[1].join(" ")}; C: ${s.books[2].join(" ")}; D: ${s.books[3].join(" ")}. \\(N=4\\).`,
      parts: [{ label: `(a) IDF(${s.term})`, answer: r4(termIdf), tol: 0.01, unit: "" }, { label: "(b) Cosine between A and B (TF-IDF)", answer: r4(cos), tol: 0.02, unit: "" }],
      steps: [`\\(\\mathrm{IDF}(${s.term})=\\log_{10}(4/${df[s.term]})=${r4(termIdf)}\\)`, `点积 ${dot.toFixed(5)}；长度 ${na.toFixed(4)} 与 ${nb.toFixed(4)}；余弦 ${r4(cos)}`]
    };
  },
  usercf() {
    const mean = rf(2.8, 4.2);
    const ns = [
      { name: "Ben", sim: rf(.5, .9), mean: rf(3, 4.5), rating: rint(1, 5) },
      { name: "Chris", sim: rf(.3, .7), mean: rf(3, 4.5), rating: rint(1, 5) },
      { name: "Diana", sim: -rf(.2, .5), mean: rf(2.5, 4), rating: rint(1, 4) }
    ];
    let num = 0, den = 0;
    ns.forEach(n => { num += n.sim * (n.rating - n.mean); den += Math.abs(n.sim); });
    const pred = mean + num / den;
    return {
      q: `Target user’s average is ${mean}. ${ns.map(n => `${n.name}: sim=${n.sim}, avg=${n.mean}, rating=${n.rating}`).join("; ")}.`,
      parts: [{ label: "Predicted rating", answer: r2(pred), tol: 0.02, unit: "" }],
      steps: [`分子 \\(=${num.toFixed(2)}\\)；分母 \\(=${den.toFixed(2)}\\)`, `\\(\\hat r=${mean}+${num.toFixed(2)}/${den.toFixed(2)}=${r2(pred)}\\)`]
    };
  },
  itemcf() {
    const sims = [rf(.5, .9), rf(.3, .6), rf(.1, .4), -rf(.1, .4)];
    const ratings = [rint(3, 5), rint(2, 5), rint(1, 4), rint(1, 3)];
    let num = 0, den = 0;
    sims.forEach((s, i) => { num += s * ratings[i]; den += Math.abs(s); });
    const full = num / den;
    const n2 = sims[0] * ratings[0] + sims[1] * ratings[1], d2 = Math.abs(sims[0]) + Math.abs(sims[1]);
    const top2 = n2 / d2;
    return {
      q: `Movie X similarities: ${sims.join(", ")} with A, B, C, D; user ratings: ${ratings.join(", ")}.`,
      parts: [{ label: "(a) Predicted rating using all four", answer: r2(full), tol: 0.02, unit: "" }, { label: "(b) Predicted rating using only A and B", answer: r2(top2), tol: 0.02, unit: "" }],
      steps: [`全用 \\(=${num.toFixed(1)}/${den.toFixed(1)}=${r2(full)}\\)`, `只用 A、B \\(=${n2.toFixed(1)}/${d2.toFixed(1)}=${r2(top2)}\\)`]
    };
  }
};

/* ---------------- formula cards ---------------- */
const FORMULAS = [
  { id: "campaign", name: "合并 CTR / 转化率", en: "Pooled CTR & conversion", tex: String.raw`\mathrm{CTR}=\frac{\sum\text{clicks}}{\sum\text{impressions}},\qquad \mathrm{CVR}=\frac{\sum\text{purchases}}{\sum\text{clicks}}`, trap: "先加分子、再加分母；绝不平均两个百分比。CVR 看清 among clicks。", steps: "分子相加 → 分母相加 → 相除" },
  { id: "traffic", name: "平均浏览 / 弹跳率", en: "Page views per visit & bounce", tex: String.raw`\frac{\text{page views}}{\text{visits}},\qquad \frac{\text{single-page visits}}{\text{visits}}`, trap: "两个分母都是 visits；不是 visitors，也不是 page views。", steps: "总浏览/总访问；单页访问/总访问" },
  { id: "ab", name: "A/B 相对提升与增量", en: "Relative lift & incremental", tex: String.raw`\text{lift}=\frac{B-A}{A},\qquad \Delta=N\times(B-A)`, trap: "相对提升除以 control；增量用率差 × N，不是相对提升 × N。", steps: "算 A、B 转化率 → 差除以 A → 差乘 N" },
  { id: "metcalfe", name: "Metcalfe 增量", en: "Metcalfe's law", tex: String.raw`V(n)=\frac{n(n-1)}{2},\qquad \Delta V=V(n+k)-V(n)`, trap: "新增用 V(new) − V(old)；增幅除以旧值 V(n)。", steps: "算 V(n)、V(n+k) → 相减 → 除以 V(n)" },
  { id: "twosided", name: "两侧参与联立", en: "Two-sided participation", tex: String.raw`Q^E=a-bp^E+cQ^F,\qquad Q^F=d-ep^F+gQ^E`, trap: "两条方程整条代入；先解 QE，再回代 QF。", steps: "代价格 → 一条代入另一条 → 解 QE → 回代 QF" },
  { id: "access", name: "Access fee 利润", en: "Access-fee profit", tex: String.raw`\pi=(p^D-c^D)Q^D+(p^S-c^S)Q^S-F`, trap: "每侧减服务成本 c，最后减固定成本 F；不是乘交易量。", steps: "每侧(价格−成本)×人数 → 相加 → 减 F" },
  { id: "tfidf", name: "TF-IDF + 余弦", en: "TF-IDF & cosine", tex: String.raw`\mathrm{TF}=\frac{\text{count}}{|d|},\quad \mathrm{IDF}=\log_{10}\frac{N}{\mathrm{DF}},\quad \cos=\frac{\sum xy}{\sqrt{\sum x^2}\sqrt{\sum y^2}}`, trap: "先用 TF×IDF 权重，再算余弦；不是原始词频。", steps: "DF → IDF → 权重 → 点积 ÷ 长度" },
  { id: "usercf", name: "User-CF 预测", en: "User-based CF", tex: String.raw`\hat r=\bar r(u)+\frac{\sum \mathrm{sim}(r-\bar r(v))}{\sum|\mathrm{sim}|}`, trap: "分子减邻居均值；分母取 |sim| 绝对值。", steps: "算每个邻居 dev → 加权和 ÷ |sim| 和 → 加目标均值" },
  { id: "itemcf", name: "Item-CF 预测", en: "Item-based CF", tex: String.raw`\hat r=\frac{\sum \mathrm{sim}\,r(u,j)}{\sum|\mathrm{sim}|}`, trap: "用目标用户对相似物品的评分；负相似度保留负号，分母绝对值。", steps: "sim×rating → 相加 ÷ |sim| 和" }
];

function renderFormulas() {
  const list = $("#formula-list");
  list.innerHTML = FORMULAS.map((f, i) => {
    const known = !!cramState.formulas[f.id];
    return `
      <article class="formula-card" data-fid="${f.id}">
        <div class="f-head">
          <span class="f-no">${String(i + 1).padStart(2, "0")}</span>
          <div><h3>${f.name}</h3><div class="f-en">${f.en}</div></div>
          <label class="f-check"><input type="checkbox" data-known="${f.id}" ${known ? "checked" : ""}> 已背</label>
        </div>
        <div class="formula-box" data-tex="${esc(f.tex)}"></div>
        <div class="f-meta">
          <div><b>分母 / 陷阱</b>${f.trap}</div>
          <div><b>30 秒步骤</b>${f.steps}</div>
        </div>
        <div class="drill" data-drill="${f.id}"></div>
      </article>`;
  }).join("");
  renderFormulaBoxes(list);
  $$("[data-known]", list).forEach(cb => {
    cb.onchange = () => {
      cramState.formulas[cb.dataset.known] = cb.checked;
      saveCram();
      updateHeadProgress();
    };
  });
  FORMULAS.forEach(f => newDrill(f.id));
}

function newDrill(fid) {
  const box = $(`[data-drill="${fid}"]`);
  if (!box) return;
  const d = DRILLS[fid]();
  drillState[fid] = d;
  box.innerHTML = `
    <div class="drill-head"><span class="tag">随机练一组</span><button class="btn ghost sm" data-new="${fid}">换一组数字</button></div>
    <div class="drill-q">${d.q}</div>
    <div class="drill-inputs">
      ${d.parts.map((p, i) => `<label>${p.label}<input data-di="${fid}-${i}" inputmode="decimal"><span>${p.unit || ""}</span></label>`).join("")}
    </div>
    <div class="drill-actions"><button class="btn sm" data-check="${fid}">对答案</button></div>
    <div class="drill-ans" data-ans="${fid}"></div>`;
  box.querySelector("[data-new]").onclick = () => newDrill(fid);
  box.querySelector("[data-check]").onclick = () => checkDrill(fid);
  cramMath(box);
}

function checkDrill(fid) {
  const d = drillState[fid];
  const box = $(`[data-drill="${fid}"]`);
  let all = true;
  const lines = d.parts.map((p, i) => {
    const inp = box.querySelector(`[data-di="${fid}-${i}"]`);
    const raw = inp.value.trim().replace(/[$,%\s]/g, "");
    const n = raw === "" ? null : Number(raw);
    const ok = n != null && (Math.abs(n - p.answer) <= (p.tol || .02) || Math.abs(n * 100 - p.answer) <= (p.tol || .02));
    if (!ok) all = false;
    inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
    inp.style.background = ok ? "var(--ok-soft)" : "var(--bad-soft)";
    return `${p.label}：正确答案 <b>${p.answer}${p.unit || ""}</b>`;
  });
  const ans = box.querySelector(`[data-ans="${fid}"]`);
  ans.className = "drill-ans show" + (all ? "" : " bad");
  ans.innerHTML = `${all ? "✓ 全对。" : "✗ 再算一遍；看下面的步骤。"} ${lines.join("；")}<br>${d.steps.join("<br>")}`;
  cramMath(ans);
}

/* ---------------- flashcards ---------------- */
const FLASH = [
  { term: "服务器日志 vs 页面埋点", en: "Server logs vs page tagging", ans: "日志能记失败请求；埋点能记不经过服务器的事件。", exam: "问 failed requests → 选 server-based。", trap: "说“服务器日志能记暂停视频”是错的。", mod: "WA" },
  { term: "Cookie 的识别单位", en: "Cookie identity", ans: "识别 browser，不识别 person。", exam: "同一人换 Chrome/Safari → 两个 visitor。", trap: "跨设备要靠 User-ID，不是 cookie。", mod: "WA" },
  { term: "弹跳率分母", en: "Bounce rate", ans: "single-page visits ÷ visits。", exam: "给访问数/单页访问数 → 直接除 visits。", trap: "不是 visitors，也不是 page views。", mod: "WA" },
  { term: "漏斗分析", en: "Funnel analysis", ans: "高流量低转化 → 找哪一步流失。", exam: "问“stage where customers abandon” → funnel。", trap: "不是 heatmap；heatmap 解释“为什么”。", mod: "WA" },
  { term: "A/B vs 多变量", en: "A/B vs multivariate", ans: "A/B 一次一个变量；多变量同时多个。", exam: "问区别 → 单变量 vs 多变量。", trap: "A/B 也可以有多个版本，但一次只改一个变量。", mod: "WA" },
  { term: "Objective / Goal / KPI", en: "Objective / Goal / KPI", ans: "概念成就 → 用户行动 → 可测指标。", exam: "给三个词排序 → 按这个顺序。", trap: "KPI 是数，不是“鼓励复购”这种行动。", mod: "WA" },
  { term: "平台三条件", en: "Three conditions of a platform", ans: "两类用户；帮助互动；至少一侧在乎另一侧规模。", exam: "问“哪个是平台” → 三条件同时满足。", trap: "“拥有交换物”不是平台条件。", mod: "PE" },
  { term: "管道 vs 平台", en: "Pipeline vs platform", ans: "管道控制内部资源；平台协调外部互动。", exam: "问 asset/价值来源 → 网络 vs 内部资源。", trap: "平台不拥有交换物。", mod: "PE" },
  { term: "同侧 vs 跨侧", en: "Same-side vs cross-side", ans: "看谁增加、谁受益。", exam: "更多司机让乘客更愿意用 → 正跨侧。", trap: "拥堵是负同侧/负网络效应。", mod: "PE" },
  { term: "负网络效应", en: "Negative network effect", ans: "用户越多，服务越不值：拥堵、污染。", exam: "更多用户降低质量 → 负效应。", trap: "更多卖家增加选择是正效应。", mod: "PE" },
  { term: "冷启动三策略", en: "Chicken-and-egg strategies", ans: "Big-bang / Piggyback / Seeding。", exam: "同时两侧大推 → big-bang；借别的平台 → piggyback；先找关键用户 → seeding。", trap: "cross-post 到成熟市场是 piggyback。", mod: "PE" },
  { term: "补贴哪一侧", en: "Subsidy side", ans: "补贴质量/价格敏感、且能提升另一侧价值的一侧。", exam: "为什么负 access fee → 吸引能提升另一侧的人。", trap: "不是“谁穷补谁”，是网络价值逻辑。", mod: "PE" },
  { term: "赢家通吃三条件", en: "Winner-takes-all", ans: "强正网络效应 + 高 multi-homing 成本 + 低 niche specialization。", exam: "给三个条件组合 → 选三个都满足的。", trap: "低 multi-homing 成本支持多平台共存。", mod: "PE" },
  { term: "平台包抄", en: "Platform envelopment", ans: "同一批用户的相邻平台，把你的功能打包。", exam: "问 BAT/相邻平台 → envelopment。", trap: "不是新平台进入你的市场。", mod: "PE" },
  { term: "Content-based vs CF", en: "Content-based vs collaborative", ans: "内容用物品属性；CF 只用交互矩阵。", exam: "问“哪种能用属性推新物品” → content-based。", trap: "CF 不需要物品内容。", mod: "REC" },
  { term: "没点击说明什么", en: "Implicit feedback", ans: "没点击 ≠ 不喜欢；可能没看到。", exam: "问“no click”的解释 → 不能当负反馈。", trap: "隐式反馈有噪声，不是显式低分。", mod: "REC" },
  { term: "Pearson 为什么好", en: "Pearson correlation", ans: "先减各自均值，再算余弦；消除评分尺度。", exam: "问为什么不用 raw cosine → 平均评分水平不同。", trap: "减的是每个用户自己的均值。", mod: "REC" },
  { term: "Item-CF 为什么高效", en: "Item-based CF efficiency", ans: "物品相似度稳定，可离线预计算。", exam: "问 computational efficiency → 预计算。", trap: "不是“不需要交互数据”。", mod: "REC" },
  { term: "k 太大", en: "Choosing k", ans: "弱相关邻居稀释预测。", exam: "问 k 太大的问题 → dilution。", trap: "k 太小是噪声大；不是越大越好。", mod: "REC" },
  { term: "Hybrid", en: "Hybrid recommender", ans: "组合多种方法，利用互补信息。", exam: "问 hybrid 的定义 → 组合。", trap: "不能消除所有冷启动/稀疏。", mod: "REC" }
];

function renderFlash() {
  const grid = $("#flash-grid");
  grid.innerHTML = FLASH.map((c, i) => {
    const known = !!cramState.cards[i];
    return `
      <div class="flash-card ${known ? "known" : ""}" data-card="${i}" role="button" tabindex="0">
        <div class="flash-inner">
          <div class="flash-face flash-front">
            <div class="term">${c.term}</div>
            <div class="en">${c.en}</div>
            <div class="tap">${known ? "✓ 已记住 · 点击翻面" : "点击翻面"}</div>
          </div>
          <div class="flash-face flash-back">
            <div class="ans">${c.ans}</div>
            <div class="exam">考场：${c.exam}</div>
            <div class="trap">陷阱：${c.trap}</div>
            <div class="flash-actions">
              <button data-know="${i}" data-v="1">记住了</button>
              <button data-know="${i}" data-v="0">没记住</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join("");
  grid.onclick = e => {
    const kb = e.target.closest("[data-know]");
    if (kb) {
      e.stopPropagation();
      const i = Number(kb.dataset.know);
      cramState.cards[i] = kb.dataset.v === "1";
      saveCram();
      updateHeadProgress();
      renderFlash();
      return;
    }
    const card = e.target.closest("[data-card]");
    if (card) card.classList.toggle("flipped");
  };
  $("#flash-progress").textContent = `已记住 ${Object.values(cramState.cards).filter(Boolean).length} / 20`;
}

/* ---------------- sprint ---------------- */
const SPRINT_MC = [
  { module: "WA", stem: "Which is an advantage of server-based tracking over page tagging?", options: ["It records events that do not involve the server.", "It records failed page requests.", "It identifies users across browsers.", "It needs no server."], answer: 1, explain: "服务器日志能记录失败请求；A 是页面埋点的优势。" },
  { module: "WA", stem: "A customer uses Chrome on a laptop and Safari on a phone; only cookies are used. What is most likely?", options: ["One combined profile", "Cannot purchase on both", "Counted as two visitors", "Cookies sync automatically"], answer: 2, explain: "cookie 识别浏览器，不识别 person。" },
  { module: "WA", stem: "Which formula defines bounce rate?", options: ["Single-page visits ÷ visits", "Single-page visits ÷ unique visitors", "Page views ÷ visits", "Exits ÷ page views"], answer: 0, explain: "分母是 visits。" },
  { module: "WA", stem: "A site has high traffic but low conversion. What should you use first?", options: ["Server capacity", "Funnel analysis", "Demographics only", "Multivariate testing"], answer: 1, explain: "漏斗定位哪一步流失。" },
  { module: "PE", stem: "Which best distinguishes a platform from a pipeline?", options: ["Platforms control internal resources.", "Platforms own all exchanged products.", "Platforms facilitate interactions between groups.", "Platforms do not manage interactions."], answer: 2, explain: "平台协调外部互动，不拥有交换物。" },
  { module: "PE", stem: "More drivers make passengers more willing to use a ride-sharing app. This is:", options: ["Negative same-side", "Positive cross-side", "Economies of scale", "Envelopment"], answer: 1, explain: "司机增加提升乘客价值 → 正跨侧。" },
  { module: "PE", stem: "Sellers cross-post products to an established marketplace. This is:", options: ["Seeding", "Big-bang", "Piggyback", "Envelopment"], answer: 2, explain: "借另一个平台的用户基础 → piggyback。" },
  { module: "PE", stem: "Which makes winner-takes-all more likely?", options: ["Weak effects, low multi-homing, high niche", "Strong effects, low multi-homing, high niche", "Weak effects, high multi-homing, heterogeneous needs", "Strong effects, high multi-homing, low niche specialization"], answer: 3, explain: "强正效应 + 高 multi-homing 成本 + 低 niche specialization。" },
  { module: "REC", stem: "Collaborative filtering primarily uses:", options: ["Item descriptions", "Patterns in the user-item interaction matrix", "Popularity only", "Demographics only"], answer: 1, explain: "CF 只用交互矩阵。" },
  { module: "REC", stem: "A user does not click a recommended film. Most appropriate interpretation?", options: ["Definitely dislikes it", "Explicit negative rating", "May not have noticed it", "Rating should be zero"], answer: 2, explain: "没点击 ≠ 不喜欢。" },
  { module: "REC", stem: "Why is item-based CF often efficient?", options: ["No interactions needed", "Item similarities are stable and can be precomputed", "It uses item descriptions", "It needs no prediction"], answer: 1, explain: "物品相似度稳定，可离线预计算。" }
];

function makeSprint() {
  const fills = ["campaign", "traffic", "ab", "metcalfe", "twosided", "access", "tfidf", "usercf", "itemcf"].map(id => {
    const d = DRILLS[id]();
    return { type: "fill", module: id === "campaign" || id === "traffic" || id === "ab" ? "WA" : id === "tfidf" || id === "usercf" || id === "itemcf" ? "REC" : "PE", stem: d.q, parts: d.parts, explain: d.steps.join("；") };
  });
  return [...SPRINT_MC.map(q => ({ ...q, type: "mc" })), ...fills];
}

function renderSprintIntro() {
  const root = $("#sprint-root");
  root.innerHTML = `
    <div class="sprint-intro">
      <div class="tag">20 questions · 30 minutes · B line 15</div>
      <h2>30 分钟抢分卷</h2>
      <p>11 道选择 + 9 道填空，每题 1 分。目标 15/20；低于 15 就回公式卡，不要继续刷。</p>
      <div class="sprint-stats"><span>20 题</span><span>20 分</span><span>30 分钟</span><span>B 线 15</span></div>
      <button class="btn accent" id="sprint-start">开始抢分卷</button>
    </div>`;
  $("#sprint-start").onclick = startSprint;
}

function startSprint() {
  clearInterval(sprintTimer);
  sprintSession = { qs: makeSprint(), i: 0, answers: {}, remaining: 30 * 60, submitted: false };
  renderSprint();
  startSprintTimer();
}

function renderSprint() {
  const root = $("#sprint-root");
  const s = sprintSession;
  const q = s.qs[s.i];
  const val = s.answers[s.i];
  root.innerHTML = `
    <div class="sprint-top">
      <div class="title">30 分钟抢分卷</div>
      <div class="spacer"></div>
      <div class="sprint-timer" id="sprint-timer">${fmtTime(s.remaining)}</div>
      <button class="btn accent" id="sprint-submit">交卷</button>
    </div>
    <div class="sprint-card">
      <div class="sprint-qhead"><span class="sprint-qno">Q${s.i + 1}</span><span class="tag">${q.module}</span><span class="sprint-pts">1 分</span></div>
      <div class="sprint-stem">${q.stem}</div>
      ${q.type === "mc" ? `<div class="sprint-options">${q.options.map((o, i) => `<button class="sprint-option ${val === i ? "selected" : ""}" data-so="${i}"><span class="letter">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div>` : `<div class="sprint-fill">${q.parts.map((p, i) => `<div class="row"><label>${p.label}</label><input data-sf="${i}" value="${esc(val && val[i] || "")}" inputmode="decimal"><span>${p.unit || ""}</span></div>`).join("")}</div>`}
      <div class="sprint-actions">
        <button class="btn ghost" id="sprint-prev" ${s.i === 0 ? "disabled" : ""}>← 上一题</button>
        <button class="btn" id="sprint-next">${s.i + 1 >= s.qs.length ? "交卷" : "下一题 →"}</button>
        <span class="hint">${s.i + 1} / ${s.qs.length}</span>
      </div>
    </div>`;
  if (q.type === "mc") {
    $$("[data-so]", root).forEach(b => {
      b.onclick = () => { s.answers[s.i] = Number(b.dataset.so); renderSprint(); };
    });
  } else {
    $$("[data-sf]", root).forEach(inp => {
      inp.oninput = () => {
        const arr = s.answers[s.i] || [];
        arr[Number(inp.dataset.sf)] = inp.value;
        s.answers[s.i] = arr;
      };
    });
  }
  $("#sprint-prev").onclick = () => { if (s.i > 0) { s.i--; renderSprint(); } };
  $("#sprint-next").onclick = () => {
    if (s.i + 1 >= s.qs.length) submitSprint(false);
    else { s.i++; renderSprint(); }
  };
  $("#sprint-submit").onclick = () => submitSprint(false);
  cramMath(root);
}

function startSprintTimer() {
  clearInterval(sprintTimer);
  updateSprintTimer();
  sprintTimer = setInterval(() => {
    if (!sprintSession || sprintSession.submitted) { clearInterval(sprintTimer); return; }
    sprintSession.remaining--;
    updateSprintTimer();
    if (sprintSession.remaining <= 0) {
      clearInterval(sprintTimer);
      alert("时间到，自动交卷。");
      submitSprint(true);
    }
  }, 1000);
}
function updateSprintTimer() {
  const el = $("#sprint-timer");
  if (!el || !sprintSession) return;
  el.textContent = fmtTime(sprintSession.remaining);
  el.classList.toggle("warn", sprintSession.remaining <= 300);
}
function fmtTime(s) { s = Math.max(0, s); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }

function submitSprint(auto) {
  if (!sprintSession || sprintSession.submitted) return;
  const unanswered = sprintSession.qs.filter((q, i) => !isSprintComplete(q, sprintSession.answers[i])).length;
  if (!auto && unanswered > 0 && !confirm(`还有 ${unanswered} 题未完成，确定交卷？`)) return;
  clearInterval(sprintTimer);
  sprintSession.submitted = true;
  const results = sprintSession.qs.map((q, i) => ({ q, i, ok: gradeSprint(q, sprintSession.answers[i]) }));
  const score = results.filter(r => r.ok).length;
  const root = $("#sprint-root");
  const verdict = score >= 17 ? "稳 B+，保持手感。" : score >= 15 ? "B 线附近：只看错题，不要再刷。" : "低于 B 线：回 9 个公式，再做一遍。";
  root.innerHTML = `
    <div class="sprint-result">
      <div class="tag">Result</div>
      <h2><span class="score">${score}</span> / 20</h2>
      <p class="verdict">${verdict}</p>
      <div class="sprint-stats"><span>B 线 15</span><span>错题 ${20 - score}</span><span>目标 40 分制约 ${Math.round(score / 20 * 40)} / 40</span></div>
      <div class="sprint-actions">
        <button class="btn accent" id="sprint-redo">再做一遍</button>
        <button class="btn ghost" id="sprint-back">返回</button>
      </div>
      <h3 style="font-family:var(--serif);font-size:22px;margin:18px 0 8px">错题</h3>
      <div class="sprint-review">
        ${results.filter(r => !r.ok).map(r => `
          <div class="item">
            <div class="tag">Q${r.i + 1} · ${r.q.module}</div>
            <div class="stem">${r.q.stem}</div>
            <div class="ans">你的答案：<span class="your">${esc(sprintGiven(r.q, sprintSession.answers[r.i]))}</span><br>正确答案：<span class="correct">${esc(sprintCorrect(r.q))}</span></div>
            <div class="ans" style="color:var(--ink-2);margin-top:5px">${r.q.explain}</div>
          </div>`).join("") || `<p class="muted">全对。再做一遍，确认不是蒙对。</p>`}
      </div>
    </div>`;
  $("#sprint-redo").onclick = startSprint;
  $("#sprint-back").onclick = renderSprintIntro;
  cramMath(root);
}

function isSprintComplete(q, val) {
  if (q.type === "mc") return val != null;
  return q.parts && q.parts.every((p, i) => val && val[i] != null && String(val[i]).trim() !== "");
}
function gradeSprint(q, val) {
  if (q.type === "mc") return Number(val) === q.answer;
  return q.parts.every((p, i) => {
    const n = Number(String(val && val[i] || "").replace(/[$,%\s]/g, ""));
    return Number.isFinite(n) && (Math.abs(n - p.answer) <= (p.tol || .02) || Math.abs(n * 100 - p.answer) <= (p.tol || .02));
  });
}
function sprintGiven(q, val) {
  if (q.type === "mc") return val == null ? "未作答" : `${"ABCD"[val]}. ${q.options[val]}`;
  return q.parts.map((p, i) => `${p.label}=${val && val[i] != null ? val[i] : "—"}${p.unit || ""}`).join("；");
}
function sprintCorrect(q) {
  if (q.type === "mc") return `${"ABCD"[q.answer]}. ${q.options[q.answer]}`;
  return q.parts.map(p => `${p.label}=${p.answer}${p.unit || ""}`).join("；");
}

/* ---------------- checklist ---------------- */
const CHECK_NIGHT = [
  ["formulas", "9 个公式各写一遍，能不看卡片写出形状"],
  ["drills", "每个公式做 2 组随机数字，错的重算"],
  ["cards", "20 张概念卡过一遍，能说出“看到什么选什么”"],
  ["sprint", "30 分钟抢分卷 ≥ 15/20"],
  ["wrong", "只看抢分卷错题，回到对应公式"],
  ["one-page", "打印/打开一页纸公式，放在桌上"],
  ["sleep", "睡前不再看新内容；保证 6–7 小时睡眠"]
];
const CHECK_EXAM = [
  ["tools", "计算器（非图形）、铅笔、橡皮、学生证"],
  ["early", "提前到考场，确认座位和考场规则"],
  ["formulas", "进考场前只看 9 个公式形状，不推导"],
  ["scan", "拿到卷子先扫填空，圈出“合并/弹跳/提升/Metcalfe/联立/收费/相似度”"],
  ["order", "先做最有把握的 5 道填空，再回头做选择"],
  ["skip", "填空超过 3 分钟没思路 → 标记跳过"],
  ["guess", "选择不留空；排除两个后选一个"],
  ["check", "最后 5 分钟：分母、百分号、正负号、|sim|、单位"]
];

function renderChecks() {
  const make = (arr, prefix) => arr.map(([id, text]) => {
    const key = prefix + id;
    const done = !!cramState.checks[key];
    return `<label class="check-item ${done ? "done" : ""}"><input type="checkbox" data-check="${key}" ${done ? "checked" : ""}><span>${text}</span></label>`;
  }).join("");
  $("#check-night").innerHTML = make(CHECK_NIGHT, "n-");
  $("#check-exam").innerHTML = make(CHECK_EXAM, "e-");
  $$("[data-check]").forEach(cb => {
    cb.onchange = () => {
      cramState.checks[cb.dataset.check] = cb.checked;
      saveCram();
      cb.closest(".check-item").classList.toggle("done", cb.checked);
    };
  });
}

/* ---------------- tabs / progress ---------------- */
function updateHeadProgress() {
  const f = Object.values(cramState.formulas).filter(Boolean).length;
  const c = Object.values(cramState.cards).filter(Boolean).length;
  const total = 29, done = f + c;
  $("#head-bar").style.width = (done / total * 100) + "%";
  $("#head-num").textContent = `${done} / ${total}`;
}
function bindTabs() {
  $$(".cram-tab").forEach(b => {
    b.onclick = () => {
      $$(".cram-tab").forEach(x => x.classList.toggle("active", x === b));
      $$(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + b.dataset.tab));
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (b.dataset.tab === "sprint" && !sprintSession) renderSprintIntro();
    };
  });
}

function cramInit() {
  bindTabs();
  renderFormulas();
  renderFlash();
  renderChecks();
  renderSprintIntro();
  updateHeadProgress();
  $("#flash-reset").onclick = () => {
    cramState.cards = {};
    saveCram();
    renderFlash();
    updateHeadProgress();
  };
  cramMath(document.querySelector("main"));
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cramInit);
else cramInit();
