/* ISOM3310 多套模拟卷 — question bank + paper definitions.
   Existing QUESTIONS come from questions.js. New MC and generated fills live here. */

const PAPER_FMT = n => Number(n).toLocaleString("en-US");
const PAPER_NUM = (n, d = 2) => Number(n).toFixed(d);

/* ---------------- new multiple-choice questions ---------------- */
const EXTRA_MC = [
  {
    id: "wa-x1", module: "wa", type: "mc", points: 1,
    stem: "Which of the following is a disadvantage of server-based tracking?",
    options: [
      "It cannot record failed page requests.",
      "It requires the company to maintain its own server and log-analysis software.",
      "It automatically identifies the same user across different browsers.",
      "It cannot record successful page requests."
    ],
    answer: 1,
    explain: "服务器日志需要自己的服务器和日志分析软件；它能记录失败请求，但不能跨浏览器识别人。",
    tag: "采集方式优缺点"
  },
  {
    id: "wa-x2", module: "wa", type: "mc", points: 1,
    stem: "Which of the following is an advantage of page tagging over server-based tracking?",
    options: [
      "It can record failed page requests.",
      "It can record events that do not involve the server.",
      "It does not depend on JavaScript.",
      "It makes switching vendors easier."
    ],
    answer: 1,
    explain: "页面埋点能记录不经过服务器的事件（如视频暂停）；失败请求记不到，换供应商也更难。",
    tag: "采集方式优缺点"
  },
  {
    id: "wa-x3", module: "wa", type: "mc", points: 1,
    stem: "A cookie created by the website the user is currently visiting is called a:",
    options: ["First-party cookie", "Third-party cookie", "Session log", "Device ID"],
    answer: 0,
    explain: "第一方 cookie 由当前访问的网站创建；第三方 cookie 由其他方创建并放置。",
    tag: "第一方/第三方 cookie"
  },
  {
    id: "wa-x4", module: "wa", type: "mc", points: 1,
    stem: "Which pair correctly describes the two primary categories of GA4 reports?",
    options: [
      "Standard Reports and Explorations",
      "Organic Reports and Paid Reports",
      "Acquisition Reports and Bounce Reports",
      "Server Logs and Page Tags"
    ],
    answer: 0,
    explain: "GA4 的两类报告是 Standard Reports（预置看板）和 Explorations（自定义分析）。",
    tag: "GA4 报告"
  },
  {
    id: "wa-x5", module: "wa", type: "mc", points: 1,
    stem: "A visitor clicks a display ad, arrives at a product page, views the cart, and leaves from the cart. Which page is the landing page?",
    options: ["The product page", "The cart", "The home page", "The search result page"],
    answer: 0,
    explain: "Landing page 是营销活动指向的页面，也就是广告点击后到达的那一页；entry page 是访问的第一页，exit page 是最后一页。",
    tag: "entry/landing/exit"
  },
  {
    id: "wa-x6", module: "wa", type: "mc", points: 1,
    stem: "What is the main purpose of segmentation in web analytics?",
    options: [
      "To make the sample smaller so calculations are easier",
      "To compare behavior across groups of visitors with shared characteristics",
      "To increase website traffic",
      "To avoid using cookies"
    ],
    answer: 1,
    explain: "分群是为了比较不同群体（新访客、某国家、某渠道）的行为差异，不是把样本变小。",
    tag: "分群"
  },

  {
    id: "pe-x1", module: "pe", type: "mc", points: 1,
    stem: "Apple’s shift from selling devices and content to connecting users and content through iTunes is an example of:",
    options: [
      "Vertical integration",
      "Digital transformation from pipeline to platform",
      "A negative network effect",
      "Platform envelopment"
    ],
    answer: 1,
    explain: "这是管道企业采用平台战略的 digital transformation：从控制内部资源转向协调外部互动。",
    tag: "digital transformation"
  },
  {
    id: "pe-x2", module: "pe", type: "mc", points: 1,
    stem: "A messaging app becomes more valuable because more of a user’s friends join it. This is:",
    options: [
      "Stand-alone value",
      "Network-effect value",
      "A switching cost only",
      "Economies of scale in production"
    ],
    answer: 1,
    explain: "价值随其他用户数量上升，是 network-effect value；stand-alone value 是技术本身的功能和便利。",
    tag: "stand-alone vs network value"
  },
  {
    id: "pe-x3", module: "pe", type: "mc", points: 1,
    stem: "Strict host verification on Airbnb is most likely to:",
    options: [
      "Increase trust but reduce some legitimate participation",
      "Increase participation and reduce trust",
      "Eliminate all negative network effects",
      "Have no effect on participation"
    ],
    answer: 0,
    explain: "平台治理有权衡：严格验证提高信任，但可能吓退一些合法房东。",
    tag: "平台治理"
  },
  {
    id: "pe-x4", module: "pe", type: "mc", points: 1,
    stem: "A platform enters a new city with simultaneous local ads, information sessions, and flyers aimed at both sides. This is:",
    options: ["Seeding", "Piggyback", "Big-bang", "Platform envelopment"],
    answer: 2,
    explain: "同时向两侧大推是 big-bang；piggyback 是借另一个平台的用户，seeding 是先拿关键用户。",
    tag: "冷启动三策略"
  },
  {
    id: "pe-x5", module: "pe", type: "mc", points: 1,
    stem: "Who bears a transaction fee in a two-sided market?",
    options: [
      "The side that is legally billed",
      "The side with more market power",
      "It depends on relative supply and demand sensitivities",
      "It is always split 50/50"
    ],
    answer: 2,
    explain: "费用归属取决于相对斜率/敏感性，不是看谁被收费，也不是固定 50/50。",
    tag: "费用归属"
  },
  {
    id: "pe-x6", module: "pe", type: "mc", points: 1,
    stem: "Which statement about platform welfare is correct?",
    options: [
      "Profit-maximizing fees always maximize total welfare.",
      "Welfare must include platform costs and network externalities.",
      "Consumer surplus equals seller revenue.",
      "Antitrust policy only needs to look at price."
    ],
    answer: 1,
    explain: "平台福利要算平台成本和网络外部性；利润最大化不一定最大化福利；竞争政策还要看质量、准入、创新和排斥。",
    tag: "福利与反垄断"
  },

  {
    id: "rec-x1", module: "rec", type: "mc", points: 1,
    stem: "What is the main limitation of a popularity baseline?",
    options: [
      "It requires item attributes.",
      "It gives the same list to everyone and is not personalized.",
      "It cannot recommend popular items.",
      "It requires matrix factorization."
    ],
    answer: 1,
    explain: "热门基线对所有人都一样，没有个性化；它的作用是作为任何复杂模型的 baseline。",
    tag: "popularity baseline"
  },
  {
    id: "rec-x2", module: "rec", type: "mc", points: 1,
    stem: "Which of the following is a limitation of content-based filtering?",
    options: [
      "It cannot recommend new items.",
      "It may over-specialize and depends heavily on feature quality.",
      "It requires other users’ ratings.",
      "It completely eliminates cold start."
    ],
    answer: 1,
    explain: "content-based 容易过度专业化，效果受特征质量限制；它能推荐新物品，但仍解决不了新用户。",
    tag: "content-based limits"
  },
  {
    id: "rec-x3", module: "rec", type: "mc", points: 1,
    stem: "How is a content-based user profile typically built?",
    options: [
      "Average the item vectors the user liked, weighted by the user’s ratings",
      "Count how many items the user clicked",
      "Average the profiles of all users",
      "Use the item’s popularity rank"
    ],
    answer: 0,
    explain: "用户画像是把用户喜欢过的物品向量按评分加权平均，落在同一特征空间。",
    tag: "user profile"
  },
  {
    id: "rec-x4", module: "rec", type: "mc", points: 1,
    stem: "Why does significance weighting downweight similarity when two users share few co-rated items?",
    options: [
      "Because few co-ratings make the similarity unreliable",
      "Because it increases the popularity of items",
      "Because it removes all negative similarities",
      "Because it speeds up matrix factorization"
    ],
    answer: 0,
    explain: "共同评分越少，相似度越不可信；用 min(n,50)/50 或 n/(n+β) 把相似度往 0 拉。",
    tag: "significance weighting"
  },
  {
    id: "rec-x5", module: "rec", type: "mc", points: 1,
    stem: "Which of the following is implicit feedback?",
    options: [
      "Giving a movie a 4-star rating",
      "Clicking a thumbs-up button",
      "Watching 80% of a video",
      "Writing a review"
    ],
    answer: 2,
    explain: "观看时长是隐式反馈；星级、点赞、评论是显式反馈。",
    tag: "explicit vs implicit"
  },
  {
    id: "rec-x6", module: "rec", type: "mc", points: 1,
    stem: "Content-based filtering can recommend a brand-new item because:",
    options: [
      "It has item attributes even without historical interactions",
      "The item already has many ratings",
      "It uses other users’ ratings",
      "It uses the item’s popularity rank"
    ],
    answer: 0,
    explain: "新物品有属性就能建 item profile，这是 content-based 相对 CF 的优势；但新用户仍然没有 profile。",
    tag: "cold start"
  }
];

/* ---------------- fill generators ---------------- */
function part(label, answer, points, unit = "", extra = {}) {
  return Object.assign({ label, answer, points, unit, tol: 0.02 }, extra);
}
function textPart(label, accept, points) {
  return { label, answer: accept[0], accept, points, kind: "text", tol: 0 };
}

function campaignQ(id, a, b, no) {
  const [iA, cA, pA] = a, [iB, cB, pB] = b;
  const ctr = (cA + cB) / (iA + iB) * 100;
  const cvr = (pA + pB) / (cA + cB) * 100;
  return {
    id, module: "wa", type: "fill", points: 2,
    stem: `Campaign A: ${PAPER_FMT(iA)} impressions, ${PAPER_FMT(cA)} clicks, ${PAPER_FMT(pA)} purchases. Campaign B: ${PAPER_FMT(iB)} impressions, ${PAPER_FMT(cB)} clicks, ${PAPER_FMT(pB)} purchases.`,
    parts: [
      part("(a) Combined CTR", +PAPER_NUM(ctr), 1, "%"),
      part("(b) Combined purchase conversion rate among clicks", +PAPER_NUM(cvr), 1, "%")
    ],
    explain: `CTR \\(=\\frac{${PAPER_FMT(cA)}+${PAPER_FMT(cB)}}{${PAPER_FMT(iA)}+${PAPER_FMT(iB)}}=\\frac{${PAPER_FMT(cA + cB)}}{${PAPER_FMT(iA + iB)}}=${PAPER_NUM(ctr)}\\%\\)。转化率 \\(=\\frac{${PAPER_FMT(pA + pB)}}{${PAPER_FMT(cA + cB)}}=${PAPER_NUM(cvr)}\\%\\)。`,
    tag: "合并率先加分子分母"
  };
}

function trafficQ(id, visits, pv, single, no) {
  const tv = visits.reduce((a, b) => a + b, 0);
  const tp = pv.reduce((a, b) => a + b, 0);
  const avg = tp / tv;
  const bounce = single / tv * 100;
  return {
    id, module: "wa", type: "fill", points: 2,
    stem: `Six customers made visits [${visits.join(", ")}] and generated page views [${pv.join(", ")}]. Exactly ${single} visits consisted of a single page view.`,
    parts: [
      part("(a) Average page views per visit", +PAPER_NUM(avg), 1, ""),
      part("(b) Bounce rate", +PAPER_NUM(bounce), 1, "%")
    ],
    explain: `平均 \\(=${tp}/${tv}=${PAPER_NUM(avg)}\\)；弹跳率 \\(=${single}/${tv}=${PAPER_NUM(bounce)}\\%\\)。分母都是 visits。`,
    tag: "弹跳率分母是 visits"
  };
}

function abQ(id, vA, pA, vB, pB, future, no) {
  const a = pA / vA * 100, b = pB / vB * 100;
  const lift = (b - a) / a * 100;
  const extra = future * (b - a) / 100;
  return {
    id, module: "wa", type: "fill", points: 2,
    stem: `Version A: ${PAPER_FMT(vA)} visitors, ${PAPER_FMT(pA)} purchases. Version B: ${PAPER_FMT(vB)} visitors, ${PAPER_FMT(pB)} purchases. Assume each visitor is counted once.`,
    parts: [
      part("(a) Relative conversion rate improvement", +PAPER_NUM(lift), 1, "%"),
      part(`(b) Additional purchases if ${PAPER_FMT(future)} future visitors use B`, +PAPER_NUM(extra), 1, "")
    ],
    explain: `A \\(=${PAPER_NUM(a)}\\%\\)，B \\(=${PAPER_NUM(b)}\\%\\)；相对提升 \\(=\\frac{${PAPER_NUM(b)}-${PAPER_NUM(a)}}{${PAPER_NUM(a)}}=${PAPER_NUM(lift)}\\%\\)；增量 \\(=${PAPER_FMT(future)}\\times(${PAPER_NUM(b)}\\%-${PAPER_NUM(a)}\\%)=${PAPER_NUM(extra)}\\)。`,
    tag: "相对提升除以 control"
  };
}

function metcalfeQ(id, n, k, no) {
  const V = x => x * (x - 1) / 2;
  const d = V(n + k) - V(n);
  const pct = d / V(n) * 100;
  return {
    id, module: "pe", type: "fill", points: 2,
    stem: `A platform grows from ${n} users to ${n + k} users. Every pair of users can form one distinct connection; \\(V(n)=n(n-1)/2\\).`,
    parts: [
      part("(a) Additional network value", d, 1, ""),
      part("(b) Percentage increase in network value", +PAPER_NUM(pct), 1, "%")
    ],
    explain: `\\(V(${n})=${PAPER_FMT(V(n))}\\)，\\(V(${n + k})=${PAPER_FMT(V(n + k))}\\)，\\(\\Delta V=${PAPER_FMT(d)}\\)；\\(${PAPER_FMT(d)}/${PAPER_FMT(V(n))}=${PAPER_NUM(pct)}\\%\\)。`,
    tag: "Metcalfe 新增减旧值"
  };
}

function twoSidedQ(id, p, no) {
  const interceptE = p.a - p.b * p.pE;
  const interceptF = p.d - p.e * p.pF;
  const A = interceptE + p.c * interceptF;
  const den = 1 - p.c * p.g;
  const qe = A / den;
  const qf = interceptF + p.g * qe;
  return {
    id, module: "pe", type: "fill", points: 3,
    stem: `\\(Q^E=${p.a}-${p.b}p^E+${p.c}Q^F\\) and \\(Q^F=${p.d}-${p.e}p^F+${p.g}Q^E\\); initially \\(p^E=${p.pE}\\) and \\(p^F=${p.pF}\\).`,
    parts: [
      part("(a) Initial equilibrium Q^E", +PAPER_NUM(qe), 1, ""),
      part("(b) Initial equilibrium Q^F", +PAPER_NUM(qf), 1, ""),
      textPart("(c) A higher Q^E raises Q^F through a positive ______-side network effect", ["cross", "cross-side", "cross side"], 1)
    ],
    explain: `\\(Q^E=${interceptE}+${p.c}Q^F\\)，\\(Q^F=${interceptF}+${p.g}Q^E\\)；代入得 \\(${den}Q^E=${A}\\)，所以 \\(Q^E=${PAPER_NUM(qe)}\\)，\\(Q^F=${PAPER_NUM(qf)}\\)。`,
    tag: "两侧联立"
  };
}

function accessQ(id, s, i, F, ns, no) {
  const initial = (s.p - s.c) * s.q + (i.p - i.c) * i.q - F;
  const next = (ns.p - s.c) * ns.q + (i.p - i.c) * i.q - F;
  return {
    id, module: "pe", type: "fill", points: 2,
    stem: `Students: access fee $${s.p}, participants ${PAPER_FMT(s.q)}, service cost $${s.c}. Instructors: fee $${i.p}, participants ${PAPER_FMT(i.q)}, service cost $${i.c}. Fixed cost $${PAPER_FMT(F)}.`,
    parts: [
      part("(a) Initial profit", +PAPER_NUM(initial), 1, "$"),
      part(`(b) New profit if the student fee falls to $${ns.p} and participation rises to ${PAPER_FMT(ns.q)}`, +PAPER_NUM(next), 1, "$")
    ],
    explain: `初始 \\(=(${s.p}-${s.c})${PAPER_FMT(s.q)}+(${i.p}-${i.c})${PAPER_FMT(i.q)}-${PAPER_FMT(F)}=${PAPER_FMT(initial)}\\)；新 \\(=(${ns.p}-${s.c})${PAPER_FMT(ns.q)}+(${i.p}-${i.c})${PAPER_FMT(i.q)}-${PAPER_FMT(F)}=${PAPER_FMT(next)}\\)。`,
    tag: "access fee 减 c 和 F"
  };
}

function tfidfQ(id, books, term, ia, ib, no) {
  const N = books.length;
  const vocab = [...new Set(books.flat())];
  const df = {};
  for (const b of books) for (const w of new Set(b)) df[w] = (df[w] || 0) + 1;
  const idf = w => Math.log10(N / df[w]);
  const vec = b => {
    const tf = {};
    for (const w of b) tf[w] = (tf[w] || 0) + 1;
    return vocab.map(w => (tf[w] || 0) / b.length * idf(w));
  };
  const va = vec(books[ia]), vb = vec(books[ib]);
  const dot = va.reduce((s, x, k) => s + x * vb[k], 0);
  const na = Math.sqrt(va.reduce((s, x) => s + x * x, 0));
  const nb = Math.sqrt(vb.reduce((s, x) => s + x * x, 0));
  const cos = dot / (na * nb);
  const termIdf = idf(term);
  const desc = books.map((b, k) => `${String.fromCharCode(65 + k)}: ${b.join(" ")}`).join("; ");
  return {
    id, module: "rec", type: "fill", points: 3,
    stem: `Four books: ${desc}. \\(N=${N}\\). Use \\(\\mathrm{TF}=\\frac{\\text{count}}{|d|}\\), \\(\\mathrm{IDF}=\\log_{10}\\frac{N}{\\mathrm{DF}}\\), and the full vocabulary.`,
    parts: [
      part(`(a) IDF(${term})`, +termIdf.toFixed(4), 1, ""),
      part(`(b) Cosine similarity between ${String.fromCharCode(65 + ia)} and ${String.fromCharCode(65 + ib)} using TF-IDF`, +cos.toFixed(4), 2, "")
    ],
    explain: `\\(\\mathrm{IDF}(${term})=\\log_{10}(${N}/${df[term]})=${termIdf.toFixed(4)}\\)；两本书的 TF-IDF 点积 ${dot.toFixed(5)}，长度 ${na.toFixed(4)} 与 ${nb.toFixed(4)}，余弦 ${cos.toFixed(4)}。`,
    tag: "TF-IDF 先乘 IDF 再余弦"
  };
}

function userCFQ(id, mean, neighbors, no) {
  let num = 0, den = 0;
  for (const n of neighbors) { num += n.sim * (n.rating - n.mean); den += Math.abs(n.sim); }
  const pred = mean + num / den;
  const rows = neighbors.map(n => `${n.name}: sim=${n.sim}, avg=${n.mean}, rating=${n.rating}`).join("; ");
  return {
    id, module: "rec", type: "fill", points: 2,
    stem: `The target user’s average rating is ${mean}. ${rows}. Use \\(\\hat r(u,i)=\\bar r(u)+\\frac{\\sum_v \\mathrm{sim}(u,v)(r(v,i)-\\bar r(v))}{\\sum_v|\\mathrm{sim}(u,v)|}\\).`,
    parts: [part("Predicted rating", +pred.toFixed(2), 2, "")],
    explain: `分子 \\(=${num.toFixed(2)}\\)；分母 \\(=${den.toFixed(1)}\\)；预测 \\(=${mean}+${num.toFixed(2)}/${den.toFixed(1)}=${pred.toFixed(2)}\\)。`,
    tag: "User-CF 分母绝对值"
  };
}

function itemCFQ(id, sims, ratings, no) {
  let num = 0, den = 0;
  sims.forEach((s, k) => { num += s * ratings[k]; den += Math.abs(s); });
  const full = num / den;
  let n2 = 0, d2 = 0;
  for (let k = 0; k < 2; k++) { n2 += sims[k] * ratings[k]; d2 += Math.abs(sims[k]); }
  const top2 = n2 / d2;
  return {
    id, module: "rec", type: "fill", points: 2,
    stem: `Movie X has similarities ${sims.join(", ")} with movies A, B, C, D. The user rated them ${ratings.join(", ")}. Use \\(\\hat r(u,i)=\\frac{\\sum_j \\mathrm{sim}(i,j)r(u,j)}{\\sum_j|\\mathrm{sim}(i,j)|}\\).`,
    parts: [
      part("(a) Predicted rating using all four movies", +full.toFixed(2), 1, ""),
      part("(b) Predicted rating using only Movies A and B", +top2.toFixed(2), 1, "")
    ],
    explain: `全用 \\(=${num.toFixed(1)}/${den.toFixed(1)}=${full.toFixed(2)}\\)；只用 A、B \\(=${n2.toFixed(1)}/${d2.toFixed(1)}=${top2.toFixed(2)}\\)。`,
    tag: "Item-CF 负相似度/分母"
  };
}

/* Four generated papers. Each has 3 WA fills, 3 PE fills, 3 Rec fills. */
const GEN_FILLS = {
  A: [
    campaignQ("A-wa-campaign", [50000, 2500, 120], [30000, 2100, 105]),
    trafficQ("A-wa-traffic", [3, 2, 4, 1, 2, 3], [9, 4, 12, 1, 6, 10], 4),
    abQ("A-wa-ab", 10000, 500, 10000, 600, 30000),
    metcalfeQ("A-pe-metcalfe", 30, 10),
    twoSidedQ("A-pe-twosided", { a: 110, b: 2, c: 0.4, d: 90, e: 1, g: 0.3, pE: 20, pF: 10 }),
    accessQ("A-pe-access", { p: 15, c: 5, q: 1500 }, { p: 35, c: 12, q: 200 }, 6000, { p: 10, q: 2200 }),
    tfidfQ("A-rec-tfidf", [["cloud", "computing", "security"], ["cloud", "storage", "backup"], ["security", "encryption", "network"], ["cooking", "recipes", "kitchen"]], "security", 0, 1),
    userCFQ("A-rec-usercf", 4.0, [{ name: "Ben", sim: 0.7, mean: 3.8, rating: 5 }, { name: "Chris", sim: 0.5, mean: 4.2, rating: 4 }, { name: "Diana", sim: -0.3, mean: 3.0, rating: 2 }]),
    itemCFQ("A-rec-itemcf", [0.7, 0.5, 0.2, -0.3], [5, 4, 3, 2])
  ],
  B: [
    campaignQ("B-wa-campaign", [80000, 4800, 240], [60000, 3600, 216]),
    trafficQ("B-wa-traffic", [2, 5, 1, 4, 3, 2], [6, 15, 1, 12, 9, 5], 3),
    abQ("B-wa-ab", 12000, 720, 12000, 840, 25000),
    metcalfeQ("B-pe-metcalfe", 60, 20),
    twoSidedQ("B-pe-twosided", { a: 100, b: 2, c: 0.5, d: 80, e: 2, g: 0.25, pE: 20, pF: 10 }),
    accessQ("B-pe-access", { p: 20, c: 6, q: 1200 }, { p: 40, c: 15, q: 150 }, 7000, { p: 14, q: 1800 }),
    tfidfQ("B-rec-tfidf", [["music", "jazz", "concert"], ["music", "rock", "festival"], ["concert", "ticket", "venue"], ["biology", "cells", "genetics"]], "jazz", 0, 1),
    userCFQ("B-rec-usercf", 3.2, [{ name: "Ben", sim: 0.9, mean: 3.0, rating: 4 }, { name: "Chris", sim: 0.4, mean: 3.5, rating: 3 }, { name: "Diana", sim: -0.2, mean: 4.0, rating: 2 }]),
    itemCFQ("B-rec-itemcf", [0.9, 0.4, 0.1, -0.2], [4, 5, 2, 1])
  ],
  C: [
    campaignQ("C-wa-campaign", [45000, 2700, 135], [55000, 3850, 154]),
    trafficQ("C-wa-traffic", [4, 1, 3, 2, 5, 1], [12, 2, 9, 5, 15, 3], 4),
    abQ("C-wa-ab", 9000, 360, 9000, 405, 40000),
    metcalfeQ("C-pe-metcalfe", 25, 15),
    twoSidedQ("C-pe-twosided", { a: 120, b: 2.5, c: 0.4, d: 100, e: 1.5, g: 0.3, pE: 20, pF: 10 }),
    accessQ("C-pe-access", { p: 18, c: 6, q: 1000 }, { p: 45, c: 18, q: 120 }, 9000, { p: 12, q: 1600 }),
    tfidfQ("C-rec-tfidf", [["data", "science", "machine", "learning"], ["data", "science", "statistics"], ["machine", "learning", "algorithms"], ["history", "politics", "society"]], "statistics", 0, 1),
    userCFQ("C-rec-usercf", 4.2, [{ name: "Ben", sim: 0.6, mean: 3.6, rating: 5 }, { name: "Chris", sim: 0.8, mean: 4.4, rating: 4 }, { name: "Diana", sim: 0.2, mean: 3.8, rating: 3 }]),
    itemCFQ("C-rec-itemcf", [0.8, 0.6, 0.4, -0.1], [5, 3, 2, 1])
  ],
  D: [
    campaignQ("D-wa-campaign", [70000, 4200, 210], [30000, 1500, 90]),
    trafficQ("D-wa-traffic", [1, 3, 2, 4, 1, 2], [2, 9, 5, 11, 1, 6], 3),
    abQ("D-wa-ab", 15000, 900, 15000, 1050, 50000),
    metcalfeQ("D-pe-metcalfe", 80, 20),
    twoSidedQ("D-pe-twosided", { a: 90, b: 2, c: 0.3, d: 70, e: 1, g: 0.2, pE: 15, pF: 10 }),
    accessQ("D-pe-access", { p: 25, c: 8, q: 800 }, { p: 50, c: 20, q: 100 }, 10000, { p: 18, q: 1300 }),
    tfidfQ("D-rec-tfidf", [["red", "apple", "sweet", "fruit"], ["red", "wine", "grape", "vineyard"], ["fruit", "juice", "orange", "sweet"], ["car", "engine", "tire", "road"]], "apple", 0, 1),
    userCFQ("D-rec-usercf", 2.8, [{ name: "Ben", sim: 0.5, mean: 2.5, rating: 4 }, { name: "Chris", sim: 0.7, mean: 3.5, rating: 3 }, { name: "Diana", sim: -0.4, mean: 2.0, rating: 1 }]),
    itemCFQ("D-rec-itemcf", [0.6, 0.5, 0.3, -0.4], [4, 4, 2, 1])
  ]
};

/* ---------------- paper definitions ---------------- */
const PAPERS = [
  {
    id: "P0", title: "Paper 0 · 真题复刻", subtitle: "Practice Final Exam 原题",
    desc: "完全按 Practice Final Exam 的 29 题、40 分复刻。先做这套，定位真实水平。",
    time: 60,
    mc: ["wa-m1", "wa-m2", "wa-m3", "wa-m4", "wa-m5", "wa-m6",
         "pe-m1", "pe-m2", "pe-m3", "pe-m4", "pe-m5", "pe-m6",
         "rec-m1", "rec-m2", "rec-m3", "rec-m4", "rec-m5", "rec-m6", "rec-m7", "rec-m8"],
    fill: ["wa-f1", "wa-f2", "wa-f3", "pe-f1", "pe-f2", "pe-f3", "rec-f1", "rec-f2", "rec-f3"]
  },
  {
    id: "A", title: "Paper A · 仿真题一", subtitle: "同结构 · 新数字",
    desc: "12 选择 + 6 填空 + 8 选择 + 3 填空。概念题覆盖采集、平台、推荐三块。",
    time: 60,
    mc: ["wa-m7", "wa-m8", "wa-m9", "wa-m10", "wa-m11", "wa-m12",
         "pe-m7", "pe-m8", "pe-m9", "pe-m10", "pe-m11", "pe-m12",
         "rec-m9", "rec-m10", "rec-m11", "rec-m12", "rec-x1", "rec-x2", "rec-x3", "rec-x4"],
    fill: GEN_FILLS.A.map(q => q.id)
  },
  {
    id: "B", title: "Paper B · 仿真题二", subtitle: "换场景 · 换数字",
    desc: "WA 采集与 KPI、PE 冷启动与定价、Rec 相似度与冷启动。",
    time: 60,
    mc: ["wa-x1", "wa-x2", "wa-x3", "wa-x4", "wa-x5", "wa-x6",
         "pe-x1", "pe-x2", "pe-x3", "pe-x4", "pe-x5", "pe-x6",
         "rec-x1", "rec-x2", "rec-x3", "rec-x4", "rec-x5", "rec-x6", "rec-m1", "rec-m2"],
    fill: GEN_FILLS.B.map(q => q.id)
  },
  {
    id: "C", title: "Paper C · 仿真题三", subtitle: "补漏卷",
    desc: "用新编概念题补上 Practice Exam 没覆盖的采集、治理、推荐基线。",
    time: 60,
    mc: ["wa-m1", "wa-m3", "wa-m5", "wa-x2", "wa-x4", "wa-x6",
         "pe-m2", "pe-m4", "pe-m6", "pe-x1", "pe-x3", "pe-x5",
         "rec-m2", "rec-m4", "rec-m6", "rec-m8", "rec-x2", "rec-x4", "rec-x5", "rec-x6"],
    fill: GEN_FILLS.C.map(q => q.id)
  },
  {
    id: "D", title: "Paper D · 仿真题四", subtitle: "混合卷",
    desc: "把前面几套的高频概念打散重组，适合考前最后一遍。",
    time: 60,
    mc: ["wa-m2", "wa-m4", "wa-m6", "wa-x1", "wa-x3", "wa-x5",
         "pe-m1", "pe-m3", "pe-m5", "pe-x2", "pe-x4", "pe-x6",
         "rec-m1", "rec-m3", "rec-m5", "rec-m7", "rec-x1", "rec-x3", "rec-x4", "rec-x5"],
    fill: GEN_FILLS.D.map(q => q.id)
  }
];
