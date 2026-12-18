/* 题库：Practice Final Exam 原题 + 同结构变式
   type: mc | fill
   diff: 1 基础 / 2 考试难度 / 3 易错
   source: practice | variant */

const QUESTIONS = [
  /* ================= Web Analytics · 选择题 ================= */
  {
    id: "wa-m1", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "Which of the following is an advantage of server-based tracking compared with page tagging?",
    options: [
      "It can record user actions that do not communicate with the server.",
      "It can record failed page requests, such as requests to incorrect URLs.",
      "It can automatically identify the same user across different browsers.",
      "It does not require access to server infrastructure."
    ],
    answer: 1,
    optionWhy: [
      "这是页面埋点的优势；服务器日志记录不到不经过服务器的行为。",
      "正确：错误 URL 的失败请求也会写进服务器日志。",
      "两种方式都做不到；cookie 只能识别浏览器。",
      "反了：服务器日志需要自己的服务器和日志软件。"
    ],
    explain: "服务器日志的最大优势是“所有到达服务器的请求都能记”，包括失败请求；代价是要自己维护服务器和日志分析软件。",
    tag: "采集方式优缺点混淆"
  },
  {
    id: "wa-m2", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "A customer visits an online retailer using Chrome on a laptop and Safari on a smartphone. The retailer uses only browser cookies to identify visitors. Which problem is most likely to occur?",
    options: [
      "The customer’s activities will always be combined into one user profile.",
      "The customer cannot complete purchases on both devices.",
      "The customer may be counted as two different visitors.",
      "Cookies will automatically synchronize between browsers."
    ],
    answer: 2,
    optionWhy: [
      "只有使用 User-ID 等跨设备方案才会合并。",
      "cookie 不影响下单能力。",
      "正确：cookie 识别的是浏览器，不是人。",
      "cookie 不会跨浏览器同步。"
    ],
    explain: "Cookie 的识别单位是“一个浏览器”。同一人换浏览器/设备，就会被算成两个 visitor。",
    tag: "cookie 识别浏览器而非人"
  },
  {
    id: "wa-m3", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "An online retailer wants to increase customer loyalty. Which is the most appropriate combination of objective, goal, and KPI?",
    options: [
      "Objective: increase loyalty; Goal: encourage repeat purchases; KPI: number of returning customers.",
      "Objective: number of returning customers; Goal: increase loyalty; KPI: encourage repeat purchases.",
      "Objective: encourage repeat purchases; Goal: number of returning customers; KPI: increase loyalty.",
      "Objective: increase website traffic; Goal: reduce server costs; KPI: average page loading time."
    ],
    answer: 0,
    optionWhy: [
      "正确：概念成就 → 用户行动 → 可测指标。",
      "顺序反了；KPI 不是行动。",
      "顺序反了；Objective 不是行动。",
      "三者与 loyalty 无关。"
    ],
    explain: "Objective 是概念性成就（提高忠诚度）；Goal 是用户应做的行动（鼓励复购）；KPI 是衡量指标（回头客数量）。",
    tag: "Objective / Goal / KPI 层级"
  },
  {
    id: "wa-m4", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "A website has a high number of visits but a low conversion rate. Which method would be most appropriate for identifying the stage where customers abandon the purchase process?",
    options: ["Server capacity analysis", "Funnel analysis", "Demographic reporting alone", "Multivariate testing without examining visitor behavior"],
    answer: 1,
    optionWhy: [
      "服务器容量不告诉你用户在哪一步流失。",
      "正确：漏斗把转化拆成阶段，定位流失点。",
      "人口统计不能定位阶段。",
      "不做行为分析就做测试，无法解释原因。"
    ],
    explain: "高流量、低转化，第一步是 funnel analysis：把转化拆成多个 micro-conversion，看哪一步 step rate 最低。",
    tag: "分析工具选择"
  },
  {
    id: "wa-m5", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "A company wants to understand why users repeatedly click an image that is not actually a hyperlink. Which analytical approach is most appropriate?",
    options: ["Traffic acquisition analysis", "Customer retention analysis", "Click density analysis using heatmaps", "Conversion rate calculation"],
    answer: 2,
    optionWhy: [
      "来源分析不解决“点错”问题。",
      "留存分析不解决页面内行为。",
      "正确：点击热图能看到“不是链接却被反复点”的 clump。",
      "转化率只给结果，不给原因。"
    ],
    explain: "Click density / heatmap 专门看“用户点在哪”；如果很多点击落在非链接元素上，说明页面设计误导。",
    tag: "click density vs attention density"
  },
  {
    id: "wa-m6", module: "wa", type: "mc", diff: 1, source: "practice",
    stem: "Which statement correctly distinguishes A/B testing from multivariate testing?",
    options: [
      "A/B testing can only be used for advertising, while multivariate testing can only be used for websites.",
      "A/B testing compares variations of one variable at a time, while multivariate testing evaluates multiple variables simultaneously.",
      "A/B testing measures visitor demographics, while multivariate testing measures visitor traffic.",
      "A/B testing requires third-party cookies, while multivariate testing does not."
    ],
    answer: 1,
    optionWhy: [
      "两者都能用于网页和广告。",
      "正确：单变量 vs 多变量同时。",
      "两者都不以人口统计/流量为定义。",
      "cookie 不是区分点。"
    ],
    explain: "A/B 一次只改一个变量；multivariate 同时改多个变量，并能判断每个变量的显著效果。",
    tag: "A/B vs multivariate"
  },
  {
    id: "wa-m7", module: "wa", type: "mc", diff: 2, source: "variant",
    stem: "Which of the following is a disadvantage of page tagging (cookie-based tracking) compared with server-based tracking?",
    options: [
      "It can record events that do not involve the server.",
      "It may lose records when the browser does not support JavaScript.",
      "It supports cross-domain tracking.",
      "It does not require the company to own a server."
    ],
    answer: 1,
    optionWhy: [
      "这是页面埋点的优势。",
      "正确：不支持 JS 时会丢记录。",
      "这是优势，不是劣势。",
      "这是优势，不是劣势。"
    ],
    explain: "页面埋点的 cons：可能丢记录（无 JS）、失败请求记不到、换供应商困难。",
    tag: "采集方式优缺点混淆"
  },
  {
    id: "wa-m8", module: "wa", type: "mc", diff: 2, source: "variant",
    stem: "A cookie used for web analytics most directly identifies which of the following?",
    options: ["A person", "A browser", "A household", "A payment account"],
    answer: 1,
    optionWhy: [
      "cookie 不能识别人，只能识别浏览器。",
      "正确：同一人换浏览器就是另一个 cookie。",
      "cookie 不知道家庭。",
      "cookie 不知道支付账户。"
    ],
    explain: "Cookie 的粒度是 browser/device，不是 person。这是跨设备重复计数问题的根源。",
    tag: "cookie 识别粒度"
  },
  {
    id: "wa-m9", module: "wa", type: "mc", diff: 2, source: "variant",
    stem: "In Google Analytics 4, what is the main purpose of the User-ID feature?",
    options: [
      "To encrypt third-party cookies",
      "To track logged-in users across devices",
      "To replace all cookies with server logs",
      "To measure server capacity"
    ],
    answer: 1,
    optionWhy: [
      "User-ID 不做加密。",
      "正确：同一登录账号跨设备识别。",
      "它不是服务器日志。",
      "它与服务器容量无关。"
    ],
    explain: "User-ID 用登录账号把同一人的多设备行为合并；没有 User-ID 时才退回 Google Signals 或设备代理。",
    tag: "GA4 跨设备识别"
  },
  {
    id: "wa-m10", module: "wa", type: "mc", diff: 2, source: "variant",
    stem: "Which formula correctly defines bounce rate?",
    options: [
      "Single-page-view visits ÷ Total visits",
      "Single-page-view visits ÷ Unique visitors",
      "Page views ÷ Total visits",
      "Exits ÷ Page views"
    ],
    answer: 0,
    optionWhy: [
      "正确：分母是 visits。",
      "分母错：不是 unique visitors。",
      "这是 average page views per visit。",
      "这是 page exit ratio。"
    ],
    explain: "Bounce rate = 只浏览一页就离开的 visits ÷ 总 visits。",
    tag: "弹跳率分母"
  },
  {
    id: "wa-m11", module: "wa", type: "mc", diff: 2, source: "variant",
    stem: "A page received 1,200 views and 300 exits from that page. What does 300 ÷ 1,200 represent?",
    options: ["Bounce rate", "Page exit ratio", "Conversion rate", "Clickthrough rate"],
    answer: 1,
    optionWhy: [
      "Bounce rate 的分母是 visits，不是该页 views。",
      "正确：exits from page ÷ views of page。",
      "转化率的分子是 conversion。",
      "点击率的分子是 clicks。"
    ],
    explain: "Page exit ratio 衡量“看过这页的人里有多少从这页离开”。",
    tag: "page exit ratio 定义"
  },
  {
    id: "wa-m12", module: "wa", type: "mc", diff: 1, source: "variant",
    stem: "GDPR is most directly relevant to which web analytics issue?",
    options: [
      "Server log file size",
      "Cookie consent and privacy disclosure",
      "The choice between A/B and multivariate testing",
      "The definition of a page view"
    ],
    answer: 1,
    optionWhy: [
      "GDPR 不规定日志大小。",
      "正确：要求披露 cookie 使用并取得同意。",
      "GDPR 不规定测试类型。",
      "GDPR 不定义 page view。"
    ],
    explain: "GDPR 等隐私法规要求网站披露 cookie 使用、取得用户同意；这也是第三方 cookie 受限的原因之一。",
    tag: "隐私法规"
  },

  /* ================= Web Analytics · 填空题 ================= */
  {
    id: "wa-f1", module: "wa", type: "fill", diff: 2, source: "practice",
    stem: "Campaign A: 60,000 impressions, 3,600 clicks, 180 purchases. Campaign B: 40,000 impressions, 3,200 clicks, 128 purchases.",
    parts: [
      { label: "(a) Combined CTR", answer: 6.8, tol: 0.05, unit: "%" },
      { label: "(b) Combined purchase conversion rate among clicks", answer: 4.53, tol: 0.02, unit: "%" }
    ],
    explain: "CTR = (3,600+3,200)/(60,000+40,000)=6,800/100,000=6.8%。转化率 among clicks = (180+128)/6,800=308/6,800=4.53%。",
    tag: "合并率先加分子分母"
  },
  {
    id: "wa-f2", module: "wa", type: "fill", diff: 2, source: "practice",
    stem: "Six customers made 13 visits in total and generated 32 page views. Exactly three visits consisted of a single page view.",
    parts: [
      { label: "(a) Average page views per visit", answer: 2.46, tol: 0.01, unit: "" },
      { label: "(b) Bounce rate", answer: 23.08, tol: 0.05, unit: "%" }
    ],
    explain: "平均 = 32/13 = 2.46；弹跳率 = 3/13 = 23.08%。分母都是 visits（13），不是 customers（6）。",
    tag: "分母用了 visitors"
  },
  {
    id: "wa-f3", module: "wa", type: "fill", diff: 2, source: "practice",
    stem: "Version A: 8,000 visitors, 400 purchases. Version B: 7,500 visitors, 450 purchases.",
    parts: [
      { label: "(a) Relative conversion rate improvement", answer: 20, tol: 0.1, unit: "%" },
      { label: "(b) Additional purchases if 20,000 future visitors use B", answer: 200, tol: 0.5, unit: "" }
    ],
    explain: "A=5%，B=6%；相对提升=(6−5)/5=20%。增量=20,000×(0.06−0.05)=200。",
    tag: "相对提升分母用错"
  },
  {
    id: "wa-f4", module: "wa", type: "fill", diff: 2, source: "variant",
    stem: "An ad received 50,000 impressions and 2,500 clicks; 150 of the clicks led to purchases.",
    parts: [
      { label: "(a) CTR", answer: 5, tol: 0.05, unit: "%" },
      { label: "(b) Purchase conversion rate among clicks", answer: 6, tol: 0.05, unit: "%" }
    ],
    explain: "CTR=2,500/50,000=5%；转化率=150/2,500=6%。",
    tag: "合并率/分母"
  },
  {
    id: "wa-f5", module: "wa", type: "fill", diff: 2, source: "variant",
    stem: "A site had 20 visits and 55 page views. Four visits consisted of a single page view.",
    parts: [
      { label: "(a) Average page views per visit", answer: 2.75, tol: 0.01, unit: "" },
      { label: "(b) Bounce rate", answer: 20, tol: 0.05, unit: "%" }
    ],
    explain: "55/20=2.75；4/20=20%。",
    tag: "弹跳率分母"
  },
  {
    id: "wa-f6", module: "wa", type: "fill", diff: 2, source: "variant",
    stem: "Version A: 10,000 visitors, 500 purchases. Version B: 10,000 visitors, 600 purchases.",
    parts: [
      { label: "(a) Relative conversion rate improvement", answer: 20, tol: 0.1, unit: "%" },
      { label: "(b) Additional purchases if 50,000 future visitors use B", answer: 500, tol: 0.5, unit: "" }
    ],
    explain: "A=5%，B=6%；(6−5)/5=20%；50,000×0.01=500。",
    tag: "相对提升 vs 绝对增量"
  },
  {
    id: "wa-f7", module: "wa", type: "fill", diff: 2, source: "variant",
    stem: "A funnel has four stages: 100,000 → 20,000 → 5,000 → 2,000.",
    parts: [
      { label: "(a) Overall conversion rate", answer: 2, tol: 0.05, unit: "%" },
      { label: "(b) Stage 1 → 2 rate", answer: 20, tol: 0.05, unit: "%" },
      { label: "(c) Stage 2 → 3 rate", answer: 25, tol: 0.05, unit: "%" },
      { label: "(d) Stage 3 → 4 rate", answer: 40, tol: 0.05, unit: "%" }
    ],
    explain: "整体=2,000/100,000=2%；逐步=20,000/100,000=20%，5,000/20,000=25%，2,000/5,000=40%。",
    tag: "漏斗每步除以哪一级"
  },
  {
    id: "wa-f8", module: "wa", type: "fill", diff: 2, source: "variant",
    stem: "A page had 1,200 views and 300 exits. A link on the page was seen 800 times and clicked 40 times.",
    parts: [
      { label: "(a) Page exit ratio", answer: 25, tol: 0.05, unit: "%" },
      { label: "(b) Link clickthrough rate", answer: 5, tol: 0.05, unit: "%" }
    ],
    explain: "300/1,200=25%；40/800=5%。",
    tag: "exit ratio / link CTR 分母"
  },

  /* ================= Platform Economy · 选择题 ================= */
  {
    id: "pe-m1", module: "pe", type: "mc", diff: 1, source: "practice",
    stem: "Which of the following best distinguishes a platform business from a pipeline business?",
    options: [
      "Platforms create value primarily through controlling internal production resources.",
      "Platforms must own all products and services exchanged by their users.",
      "Platforms create value by facilitating interactions between different groups of participants.",
      "Platforms do not need to manage participant interactions."
    ],
    answer: 2,
    optionWhy: [
      "这是 pipeline 的特征。",
      "平台通常不拥有交换物（Uber 不拥有车）。",
      "正确：平台协调外部两侧的互动。",
      "平台恰恰要治理互动。"
    ],
    explain: "Pipeline 控制内部资源、线性创造价值；Platform 协调外部生产者与消费者的互动，资产是网络。",
    tag: "平台 vs 管道"
  },
  {
    id: "pe-m2", module: "pe", type: "mc", diff: 1, source: "practice",
    stem: "A ride-sharing platform becomes more attractive to passengers when more drivers join. This is an example of:",
    options: ["Negative same-side network effect", "Positive cross-side network effect", "Economies of scale in manufacturing", "Platform envelopment"],
    answer: 1,
    optionWhy: [
      "司机增加对乘客是正效应，不是负的。",
      "正确：一侧（司机）增加提升另一侧（乘客）价值。",
      "不是制造业规模经济。",
      "envelopment 是相邻平台包抄。"
    ],
    explain: "司机与乘客是两侧；司机增多让乘客更愿意用，是正跨侧网络效应。",
    tag: "同侧/跨侧判断"
  },
  {
    id: "pe-m3", module: "pe", type: "mc", diff: 1, source: "practice",
    stem: "Which of the following is an example of a negative network effect?",
    options: [
      "More game developers attract more gamers to a console.",
      "More sellers provide buyers with greater product variety.",
      "More users increase congestion and reduce service quality.",
      "More users attract complementary service providers."
    ],
    answer: 2,
    optionWhy: [
      "正跨侧效应。",
      "正跨侧效应。",
      "正确：拥堵是典型的负网络效应。",
      "正网络效应。"
    ],
    explain: "负网络效应/外部性：用户越多，服务越不值。典型是 congestion 和 pollution。",
    tag: "负网络效应识别"
  },
  {
    id: "pe-m4", module: "pe", type: "mc", diff: 2, source: "practice",
    stem: "A new platform allows sellers to cross-post their products on an established marketplace to attract customers. Which strategy is it using to overcome the chicken-and-egg problem?",
    options: ["Seeding", "Big-bang", "Piggyback", "Platform envelopment"],
    answer: 2,
    optionWhy: [
      "Seeding 是拿下关键用户。",
      "Big-bang 是同时向两侧大推。",
      "正确：借成熟平台的用户基础。",
      "Envelopment 是包抄别人，不是借用户。"
    ],
    explain: "Piggyback = 接入另一个平台的用户基础；Airbnb 让房东 cross-post 到 Craigslist、PayPal 搭 eBay 都是例子。",
    tag: "冷启动三策略混淆"
  },
  {
    id: "pe-m5", module: "pe", type: "mc", diff: 2, source: "practice",
    stem: "Why might a two-sided platform charge one group a very low or even negative access fee?",
    options: [
      "Because charging different prices to different groups is impossible.",
      "To attract participants whose presence increases the value of the platform to the other side.",
      "Because network effects eliminate operating costs.",
      "To prevent the subsidized group from interacting with the other side."
    ],
    answer: 1,
    optionWhy: [
      "平台可以差别定价。",
      "正确：补贴能提升另一侧价值的一侧。",
      "网络效应不消除成本。",
      "补贴是为了让他们来，不是阻止互动。"
    ],
    explain: "补贴侧通常是质量/价格敏感、且其加入能提升另一侧价值的人；负 access fee 是获客投资。",
    tag: "补贴侧逻辑"
  },
  {
    id: "pe-m6", module: "pe", type: "mc", diff: 3, source: "practice",
    stem: "Which combination of market characteristics makes a winner-takes-all outcome more likely?",
    options: [
      "Weak network effects, low multi-homing costs, and high niche specialization.",
      "Strong network effects, low multi-homing costs, and high niche specialization.",
      "Weak network effects, high multi-homing costs, and heterogeneous user needs.",
      "Strong network effects, high multi-homing costs, and low niche specialization."
    ],
    answer: 3,
    optionWhy: [
      "三项都反了。",
      "低 multi-homing 成本 + 高差异化支持多平台共存。",
      "弱效应 + 异质需求不支持赢家通吃。",
      "正确：强正效应 + 高归属成本 + 需求同质。"
    ],
    explain: "赢家通吃三条件：强正网络效应、至少一侧 multi-homing 成本高、niche specialization 低（需求同质）。",
    tag: "赢家通吃三条件"
  },
  {
    id: "pe-m7", module: "pe", type: "mc", diff: 2, source: "variant",
    stem: "Which of the following is NOT one of the three conditions for a two-sided platform?",
    options: [
      "It serves two distinct types of consumers.",
      "It creates value by helping the two types interact.",
      "At least one side cares about the size of the other side.",
      "It owns all the products and services exchanged on the platform."
    ],
    answer: 3,
    optionWhy: [
      "这是条件之一。",
      "这是条件之一。",
      "这是条件之一。",
      "正确（它不是条件）：平台通常不拥有交换物。"
    ],
    explain: "平台三条件：两类用户、帮助互动、至少一侧在乎另一侧规模。拥有交换物不是条件。",
    tag: "平台定义"
  },
  {
    id: "pe-m8", module: "pe", type: "mc", diff: 2, source: "variant",
    stem: "Which of the following is NOT a source of network-effect value discussed in the lecture?",
    options: [
      "Direct exchange value from more possible partners",
      "Complementary benefits from other firms",
      "Switching costs that create lock-in",
      "Lower manufacturing cost per unit"
    ],
    answer: 3,
    optionWhy: [
      "这是来源之一。",
      "这是来源之一。",
      "这是来源之一。",
      "正确（它不是）：这是规模经济，不是网络效应。"
    ],
    explain: "网络价值三来源：direct exchange、complementary benefits、switching costs。制造成本下降属于规模经济。",
    tag: "网络价值来源"
  },
  {
    id: "pe-m9", module: "pe", type: "mc", diff: 1, source: "variant",
    stem: "Under Metcalfe’s Law, how many possible connections exist among 10 users?",
    options: ["10", "45", "90", "100"],
    answer: 1,
    optionWhy: [
      "10 是用户数，不是连接数。",
      "正确：10×9/2=45。",
      "90 是 10×9，忘记除以 2。",
      "100 是 n²，不是精确连接数。"
    ],
    explain: "V(n)=n(n−1)/2；10×9/2=45。",
    tag: "Metcalfe 计算"
  },
  {
    id: "pe-m10", module: "pe", type: "mc", diff: 2, source: "variant",
    stem: "Which situation best illustrates network pollution as a negative network effect?",
    options: [
      "More users cause server congestion and slower response.",
      "Spam and scam accounts reduce the quality of interactions for everyone.",
      "More sellers increase product variety for buyers.",
      "More developers attract more users to an operating system."
    ],
    answer: 1,
    optionWhy: [
      "这是 congestion，不是 pollution。",
      "正确：内容/互动质量下降，属于 pollution。",
      "这是正效应。",
      "这是正跨侧效应。"
    ],
    explain: "Negative network effect 有两类：congestion（拥堵）与 pollution（内容/互动质量下降，如 spam、scam）。",
    tag: "负网络效应细分"
  },
  {
    id: "pe-m11", module: "pe", type: "mc", diff: 2, source: "variant",
    stem: "What is the main trade-off of strict platform governance, such as host verification?",
    options: [
      "It increases trust but may discourage some legitimate participants from joining.",
      "It increases the number of participants but lowers trust.",
      "It eliminates all negative network effects.",
      "It has no effect on participation."
    ],
    answer: 0,
    optionWhy: [
      "正确：严格验证提升信任，但可能减少合法供给。",
      "反了。",
      "治理不能消除所有负效应。",
      "治理会影响参与。"
    ],
    explain: "平台治理在“参与规模”和“质量/信任”之间权衡：严格规则提高信任，但可能减少参与者。",
    tag: "治理 trade-off"
  },
  {
    id: "pe-m12", module: "pe", type: "mc", diff: 2, source: "variant",
    stem: "Platform envelopment occurs when:",
    options: [
      "A platform lowers its access fee to attract more users.",
      "A rival platform with the same users offers your functionality as part of its bundle.",
      "A platform switches from transaction fees to access fees.",
      "A platform seeds key users in a new city."
    ],
    answer: 1,
    optionWhy: [
      "这是定价策略。",
      "正确：相邻平台用同一批用户包住你。",
      "这是收费模式变化。",
      "这是冷启动策略。"
    ],
    explain: "Envelopment：拥有同一批用户的竞争平台，把你的功能打包进它的产品（如 BAT）。",
    tag: "envelopment 定义"
  },

  /* ================= Platform Economy · 填空题 ================= */
  {
    id: "pe-f1", module: "pe", type: "fill", diff: 2, source: "practice",
    stem: "A messaging platform has 40 users and adds 10 more. Every pair of users can form one distinct connection; V(n)=n(n−1)/2.",
    parts: [
      { label: "(a) Additional network value", answer: 445, tol: 0.5, unit: "" },
      { label: "(b) Percentage increase in network value", answer: 57.05, tol: 0.05, unit: "%" }
    ],
    explain: "V(40)=780，V(50)=1,225，ΔV=445；445/780=57.05%。",
    tag: "增量分母/新增连接"
  },
  {
    id: "pe-f2", module: "pe", type: "fill", diff: 3, source: "practice",
    stem: "Q^E = 100 − 2p^E + 0.4Q^F and Q^F = 80 − 2p^F + 0.25Q^E; initially p^E=20 and p^F=10.",
    parts: [
      { label: "(a) Initial equilibrium employer participation Q^E", answer: 93.33, tol: 0.02, unit: "" },
      { label: "(b) A higher Q^E raises Q^F through a positive ______-side network effect", answer: "cross", tol: 0, unit: "", kind: "text", accept: ["cross-side", "cross side", "crossside", "cross"] }
    ],
    explain: "Q^E=60+0.4Q^F；Q^F=60+0.25Q^E；代入得 Q^E=84+0.1Q^E，所以 Q^E=93.33。",
    tag: "联立只解了一半"
  },
  {
    id: "pe-f3", module: "pe", type: "fill", diff: 2, source: "practice",
    stem: "Students: fee $12, participants 2,000, service cost $4. Instructors: fee $30, participants 300, service cost $10. Fixed cost $8,000.",
    parts: [
      { label: "(a) Initial profit", answer: 14000, tol: 1, unit: "$" },
      { label: "(b) New profit if student fee falls to $8 and participation rises to 2,800", answer: 9200, tol: 1, unit: "$" }
    ],
    explain: "初始=(12−4)×2,000+(30−10)×300−8,000=16,000+6,000−8,000=14,000。新=(8−4)×2,800+20×300−8,000=11,200+6,000−8,000=9,200。",
    tag: "漏服务成本/固定成本"
  },
  {
    id: "pe-f4", module: "pe", type: "fill", diff: 2, source: "variant",
    stem: "A platform grows from 20 to 30 users; V(n)=n(n−1)/2.",
    parts: [
      { label: "(a) Additional network value", answer: 245, tol: 0.5, unit: "" },
      { label: "(b) Percentage increase", answer: 128.95, tol: 0.05, unit: "%" }
    ],
    explain: "V(20)=190，V(30)=435，Δ=245；245/190=128.95%。",
    tag: "Metcalfe 增量"
  },
  {
    id: "pe-f5", module: "pe", type: "fill", diff: 3, source: "variant",
    stem: "Q^E = 120 − 2p^E + 0.5Q^F and Q^F = 90 − p^F + 0.3Q^E; p^E=25, p^F=20.",
    parts: [
      { label: "(a) Equilibrium Q^E", answer: 123.53, tol: 0.03, unit: "" },
      { label: "(b) Equilibrium Q^F", answer: 107.06, tol: 0.03, unit: "" }
    ],
    explain: "Q^E=70+0.5Q^F；Q^F=70+0.3Q^E；Q^E=70+35+0.15Q^E=105+0.15Q^E，0.85Q^E=105，Q^E=123.53；Q^F=107.06。",
    tag: "联立求解"
  },
  {
    id: "pe-f6", module: "pe", type: "fill", diff: 2, source: "variant",
    stem: "Students: fee $15, participants 1,000, service cost $5. Instructors: fee $40, participants 100, service cost $12. Fixed cost $5,000.",
    parts: [
      { label: "Profit", answer: 7800, tol: 1, unit: "$" }
    ],
    explain: "(15−5)×1,000+(40−12)×100−5,000=10,000+2,800−5,000=7,800。",
    tag: "access fee 利润"
  },
  {
    id: "pe-f7", module: "pe", type: "fill", diff: 3, source: "variant",
    stem: "Q^D=100−2P^D and Q^S=10+3P^S; the platform charges a transaction fee f=5, so P^D=P^S+5.",
    parts: [
      { label: "(a) Seller price P^S", answer: 16, tol: 0.02, unit: "$" },
      { label: "(b) Buyer price P^D", answer: 21, tol: 0.02, unit: "$" },
      { label: "(c) Equilibrium quantity Q", answer: 58, tol: 0.05, unit: "" },
      { label: "(d) Buyer share of the fee", answer: 60, tol: 0.1, unit: "%" }
    ],
    explain: "100−2(P^S+5)=10+3P^S → 90−2P^S=10+3P^S → P^S=16，P^D=21，Q=58。买方份额=3/(2+3)=60%。",
    tag: "交易费 wedge/费用归属"
  },
  {
    id: "pe-f8", module: "pe", type: "fill", diff: 2, source: "variant",
    stem: "A platform grows from 10 to 15 users; V(n)=n(n−1)/2.",
    parts: [
      { label: "(a) Additional network value", answer: 60, tol: 0.5, unit: "" },
      { label: "(b) Percentage increase", answer: 133.33, tol: 0.05, unit: "%" }
    ],
    explain: "V(10)=45，V(15)=105，Δ=60；60/45=133.33%。",
    tag: "Metcalfe 增量"
  },

  /* ================= Recommendation · 选择题 ================= */
  {
    id: "rec-m1", module: "rec", type: "mc", diff: 1, source: "practice",
    stem: "Which of the following best describes collaborative filtering?",
    options: [
      "It recommends items based on their textual descriptions and attributes.",
      "It recommends items based on patterns of interactions among users and items.",
      "It recommends the most popular items to all users.",
      "It recommends items based exclusively on demographic information."
    ],
    answer: 1,
    optionWhy: [
      "这是 content-based。",
      "正确：只用用户-物品交互矩阵。",
      "这是 popularity baseline。",
      "这不是 CF 的定义。"
    ],
    explain: "CF 只用交互矩阵，找“过去口味相似的人/物”；不需要物品内容。",
    tag: "CF 定义"
  },
  {
    id: "rec-m2", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "Which of the following is an advantage of content-based filtering over collaborative filtering?",
    options: [
      "It can recommend new items using their attributes, even without historical interactions.",
      "It does not require item attributes.",
      "It completely eliminates the user cold-start problem.",
      "It always produces more diverse recommendations."
    ],
    answer: 0,
    optionWhy: [
      "正确：有属性就能推新物品。",
      "反了：content-based 必须要有属性。",
      "它不能解决新用户冷启动。",
      "它容易过度专业化，不一定更多样。"
    ],
    explain: "Content-based 的最大优势是 item cold start：新物品第一天就能靠属性被推荐。",
    tag: "content-based 优势"
  },
  {
    id: "rec-m3", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "A movie recommendation system observes that a user has not clicked on a recommended film. Which interpretation is most appropriate?",
    options: [
      "The user definitely dislikes the film.",
      "The user has explicitly given the film a negative rating.",
      "The absence of a click does not necessarily indicate dislike because the user may not have noticed the recommendation.",
      "The film should automatically receive a rating of zero."
    ],
    answer: 2,
    optionWhy: [
      "没点击不等于不喜欢。",
      "没点击不是显式负评分。",
      "正确：implicit feedback 有噪声，可能只是没看到。",
      "不能自动打 0 分。"
    ],
    explain: "Implicit feedback（点击、观看、购买）噪声大；“没点击”可能只是没曝光，不能当作负样本。",
    tag: "implicit feedback 误读"
  },
  {
    id: "rec-m4", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "Why is Pearson correlation often preferred to raw cosine similarity when comparing users’ movie ratings?",
    options: [
      "Pearson correlation considers movie genres instead of ratings.",
      "Pearson correlation accounts for differences in users’ average rating levels.",
      "Pearson correlation guarantees positive similarity values.",
      "Pearson correlation does not require overlapping ratings."
    ],
    answer: 1,
    optionWhy: [
      "Pearson 仍然只用评分。",
      "正确：先减去各自均值，消除松/紧评分者差异。",
      "Pearson 可以为负。",
      "仍然需要共同评分。"
    ],
    explain: "Pearson = 中心化后的余弦；减去每个用户自己的均值，比较偏好模式而非分数高低。",
    tag: "Pearson vs cosine"
  },
  {
    id: "rec-m5", module: "rec", type: "mc", diff: 1, source: "practice",
    stem: "In item-based collaborative filtering, how is the predicted rating of an unrated item typically obtained?",
    options: [
      "By averaging the ratings of all users.",
      "By predicting the item’s popularity using its textual description.",
      "By combining the target user’s ratings of similar items, weighted by item similarity.",
      "By using only the highest rating the user has ever given."
    ],
    answer: 2,
    optionWhy: [
      "不是全体用户平均。",
      "不是用文本描述预测流行度。",
      "正确：目标用户对相似物品的评分，按物品相似度加权。",
      "不是取最高分。"
    ],
    explain: "Item-CF：找与目标物品相似的物品，用目标用户对它们的评分加权平均。",
    tag: "item-CF 定义"
  },
  {
    id: "rec-m6", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "What is a potential problem when the number of nearest neighbors k is too large in collaborative filtering?",
    options: [
      "The recommendation system cannot calculate similarities.",
      "Weakly related neighbors may dilute the prediction.",
      "The recommendation system becomes identical to content-based filtering.",
      "All predicted ratings necessarily become zero."
    ],
    answer: 1,
    optionWhy: [
      "k 大不影响相似度计算。",
      "正确：弱相关邻居稀释信号。",
      "不会变成 content-based。",
      "不会全变 0。"
    ],
    explain: "k 太小噪声大；k 太大弱邻居稀释。常用几十个，需验证集调。",
    tag: "k 的 trade-off"
  },
  {
    id: "rec-m7", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "Which of the following best explains why item-based collaborative filtering is often computationally efficient?",
    options: [
      "It does not require historical user-item interactions.",
      "Item similarities typically change relatively slowly and can be precomputed.",
      "It calculates item similarity using only item descriptions.",
      "It eliminates the need to predict missing ratings."
    ],
    answer: 1,
    optionWhy: [
      "仍然需要交互数据。",
      "正确：物品相似度稳定，可离线预计算。",
      "不是用描述算相似度。",
      "仍然要预测缺失评分。"
    ],
    explain: "Item-based 的工业优势：物品相似度变化慢、可预计算；物品数通常少于用户数；解释自然。",
    tag: "item-CF 效率来源"
  },
  {
    id: "rec-m8", module: "rec", type: "mc", diff: 2, source: "practice",
    stem: "Which statement about hybrid recommendation systems is correct?",
    options: [
      "They use only collaborative filtering and ignore item content.",
      "They always use popularity rankings as their final recommendations.",
      "They combine multiple recommendation approaches to exploit complementary information.",
      "They eliminate all cold-start and sparsity problems."
    ],
    answer: 2,
    optionWhy: [
      "Hybrid 会结合多种方法。",
      "不一定用 popularity。",
      "正确：组合多种方法，利用互补信息。",
      "只是缓解，不能消除所有问题。"
    ],
    explain: "Hybrid 通过 weighted、switching、mixed、cascade、feature augmentation 等方式组合 CF 与 content-based。",
    tag: "hybrid 定义"
  },
  {
    id: "rec-m9", module: "rec", type: "mc", diff: 2, source: "variant",
    stem: "In user-based collaborative filtering, the predicted rating is best described as:",
    options: [
      "The target user’s mean rating plus a similarity-weighted average of neighbors’ excess ratings.",
      "The average of all users’ ratings for the item.",
      "The target user’s mean rating minus the item’s mean rating.",
      "The highest rating among the k nearest neighbors."
    ],
    answer: 0,
    optionWhy: [
      "正确：目标均值 + 邻居超额评分的加权平均。",
      "这是全局平均。",
      "这不是 CF 公式。",
      "不是取最高分。"
    ],
    explain: "User-CF：r̂(u,i)=r̄(u)+Σ[sim·(r(v,i)−r̄(v))]/Σ|sim|。",
    tag: "user-CF 公式结构"
  },
  {
    id: "rec-m10", module: "rec", type: "mc", diff: 1, source: "variant",
    stem: "Which of the following is explicit feedback?",
    options: ["Clicking a recommendation", "Watching 80% of a video", "Giving a movie a 4-star rating", "Skipping a song"],
    answer: 2,
    optionWhy: [
      "点击是 implicit。",
      "观看时长是 implicit。",
      "正确：星级是用户明确表达的偏好。",
      "跳过是 implicit。"
    ],
    explain: "Explicit：星级、点赞/点踩、评论；Implicit：点击、观看时长、购买、跳过。",
    tag: "explicit vs implicit"
  },
  {
    id: "rec-m11", module: "rec", type: "mc", diff: 2, source: "variant",
    stem: "Which cold-start problem does content-based filtering still fail to solve?",
    options: ["New item cold start", "New user cold start", "Both are fully solved", "Neither is solved"],
    answer: 1,
    optionWhy: [
      "新物品有属性就能推，content-based 能缓解。",
      "正确：新用户没有历史，也没有 profile。",
      "它没有全解决。",
      "它至少能解决新物品。"
    ],
    explain: "Content-based 用物品属性解决 item cold start；但新用户没有评分历史，仍然没有 user profile。",
    tag: "冷启动类型"
  },
  {
    id: "rec-m12", module: "rec", type: "mc", diff: 2, source: "variant",
    stem: "In matrix factorization, how is a rating prediction produced?",
    options: [
      "By multiplying a user latent vector and an item latent vector (dot product).",
      "By counting shared genres between the user and the item.",
      "By averaging the item’s ratings across all users.",
      "By applying TF-IDF to the item description."
    ],
    answer: 0,
    optionWhy: [
      "正确：r̂(u,i)=p_u·q_i。",
      "不是数 genre。",
      "不是全体平均。",
      "不是 TF-IDF。"
    ],
    explain: "矩阵分解把用户和物品映射到低维隐空间，点积即预测评分；隐因子是学出来的。",
    tag: "矩阵分解"
  },

  /* ================= Recommendation · 填空题 ================= */
  {
    id: "rec-f1", module: "rec", type: "fill", diff: 3, source: "practice",
    stem: "Four books: A=data science machine; B=data science statistics; C=machine learning algorithms; D=history politics society. N=4. Use TF=count/|d|, IDF=log10(N/DF), and the full vocabulary.",
    parts: [
      { label: "(a) IDF(statistics)", answer: 0.6021, tol: 0.001, unit: "" },
      { label: "(b) Cosine similarity between A and B using TF-IDF", answer: 0.4714, tol: 0.002, unit: "" }
    ],
    explain: "IDF(statistics)=log10(4/1)=0.6021。A、B 的 TF-IDF 向量点积=0.02012，长度 0.1737 与 0.2458，余弦=0.4714。",
    tag: "TF-IDF 未加权/余弦算错"
  },
  {
    id: "rec-f2", module: "rec", type: "fill", diff: 2, source: "practice",
    stem: "Alex’s average rating is 3.8. Ben: sim=0.8, avg=3.5, rating of X=5. Chris: sim=0.6, avg=4.0, rating=4. Diana: sim=−0.4, avg=3.0, rating=1. Use r̂(u,i)=r̄(u)+Σ[sim(u,v)(r(v,i)−r̄(v))]/Σ|sim(u,v)|.",
    parts: [
      { label: "Predicted rating for X", answer: 4.91, tol: 0.02, unit: "" }
    ],
    explain: "分子=0.8×1.5+0.6×0+(−0.4)×(−2)=1.2+0+0.8=2.0；分母=1.8；r̂=3.8+2.0/1.8=4.91。",
    tag: "忘记减均值/分母绝对值"
  },
  {
    id: "rec-f3", module: "rec", type: "fill", diff: 2, source: "practice",
    stem: "Movie X has similarities 0.8, 0.6, 0.3, −0.2 with movies A, B, C, D. The user rated them 5, 4, 2, 1. Use r̂(u,i)=Σ[sim(i,j)r(u,j)]/Σ|sim(i,j)|.",
    parts: [
      { label: "(a) Predicted rating using all four movies", answer: 3.58, tol: 0.02, unit: "" },
      { label: "(b) Predicted rating using only A and B", answer: 4.57, tol: 0.02, unit: "" }
    ],
    explain: "全用=(0.8×5+0.6×4+0.3×2−0.2×1)/1.9=6.8/1.9=3.58；只用 A、B=6.4/1.4=4.57。",
    tag: "负相似度/分母"
  },
  {
    id: "rec-f4", module: "rec", type: "fill", diff: 2, source: "variant",
    stem: "Three films. Film 1 = space travel time. The word space appears in 2 of 3 films. N=3.",
    parts: [
      { label: "(a) IDF(space)", answer: 0.1761, tol: 0.001, unit: "" },
      { label: "(b) TF-IDF weight of space in Film 1", answer: 0.0587, tol: 0.001, unit: "" }
    ],
    explain: "IDF=log10(3/2)=0.1761；TF=1/3；权重=0.0587。",
    tag: "TF-IDF 计算"
  },
  {
    id: "rec-f5", module: "rec", type: "fill", diff: 2, source: "variant",
    stem: "Using raw term-frequency vectors (not TF-IDF), A=(1,1,1) and B=(1,1,0) over the same three terms.",
    parts: [
      { label: "Cosine similarity", answer: 0.8165, tol: 0.002, unit: "" }
    ],
    explain: "点积=1×1+1×1+1×0=2；|A|=√3，|B|=√2；cos=2/(√3×√2)=0.8165。",
    tag: "余弦未开根号"
  },
  {
    id: "rec-f6", module: "rec", type: "fill", diff: 2, source: "variant",
    stem: "Alex’s average is 3.5. Ben: sim=0.6, avg=3.5, rating=4. Chris: sim=0.4, avg=4.0, rating=5.",
    parts: [
      { label: "Predicted rating", answer: 4.2, tol: 0.02, unit: "" }
    ],
    explain: "分子=0.6×0.5+0.4×1=0.3+0.4=0.7；分母=1.0；r̂=3.5+0.7=4.2。",
    tag: "user-CF 公式"
  },
  {
    id: "rec-f7", module: "rec", type: "fill", diff: 2, source: "variant",
    stem: "Item X has similarities 0.9, 0.5, −0.1 with items rated 5, 3, 1 by the target user.",
    parts: [
      { label: "Predicted rating for X", answer: 3.93, tol: 0.02, unit: "" }
    ],
    explain: "分子=0.9×5+0.5×3+(−0.1)×1=4.5+1.5−0.1=5.9；分母=1.5；r̂=3.93。",
    tag: "item-CF 负相似度"
  },
  {
    id: "rec-f8", module: "rec", type: "fill", diff: 2, source: "variant",
    stem: "Global mean μ=3.8, user bias b_u=−0.3, item bias b_i=+0.6.",
    parts: [
      { label: "Predicted rating", answer: 4.1, tol: 0.02, unit: "" }
    ],
    explain: "r̂=3.8−0.3+0.6=4.1。",
    tag: "基线偏差符号"
  }
];
