/* ISOM3310 期末作战室 — 内容数据
   所有内容依据课件 10/11/12 与 Practice Final Exam 整理。 */

const DATA = {
  meta: {
    title: "ISOM3310 期末作战室",
    subtitle: "Web Analytics · Platform Economy · Recommendation Systems",
    exams: [
      {
        name: "Web Analytics + Platform Economy",
        weight: "25%",
        format: "12 道选择 + 6 道填空",
        points: 25,
        note: "与推荐系统考试连着考"
      },
      {
        name: "Recommendation Systems",
        weight: "15%",
        format: "8 道选择 + 3 道填空",
        points: 15,
        note: "搜索与数字营销基础仍在范围内"
      }
    ]
  },

  modules: {
    wa: {
      key: "wa",
      name: "Web Analytics",
      en: "Web Analytics",
      color: "#1d4ed8",
      soft: "#e8efff",
      weight: "25 分里的前半",
      bigIdea:
        "这块的计算只有 6 个动作：合并率、平均值、弹跳率、相对提升、漏斗、A/B 增量。概念题只考三件事：两种采集方式的优缺点、cookie 能识别到哪一层、KPI 的层级。",
      mustKnow: [
        "合并率：先加分子、再加分母，绝不平均两个百分比",
        "弹跳率分母是 visits，不是 visitors",
        "A/B 的“相对提升”除以对照组，不是除以实验组",
        "服务器日志能记录失败请求；页面埋点不能",
        "Cookie 识别的是浏览器，不是人",
        "Objective → Goal → KPI 的顺序不能反"
      ],
      concepts: [
        {
          t: "Web Analytics",
          en: "网络分析",
          def: "收集并分析数据，用来监控和改进网页或营销活动的表现。",
          exam: "概念题问“web analytics 的目的/关键问题”。",
          trap: "不是只做报表；核心是“监控 + 改进”。"
        },
        {
          t: "Server-based tracking",
          en: "服务器日志",
          def: "每次用户与服务器交互，服务器把内容写进日志文件。",
          exam: "选择题问“哪种方式能记录 failed page requests / 错误 URL”。",
          trap: "不能记录不经过服务器的行为，例如暂停视频。"
        },
        {
          t: "Page tagging",
          en: "页面埋点 / Cookie",
          def: "在网页里放脚本或 cookie，由浏览器记录并回传行为。",
          exam: "选择题问“哪种方式记录不到失败请求”“哪种方式跨域”。",
          trap: "浏览器不支持 JavaScript 时会丢记录。"
        },
        {
          t: "First-party vs third-party cookie",
          en: "第一方 / 第三方 Cookie",
          def: "第一方由你访问的网站创建；第三方由其他方创建并放置。",
          exam: "概念题问两者的区别，或第三方 cookie 的隐私问题。",
          trap: "第一方 cookie 仍可做购物车、识别新老访客；不等于“安全”。"
        },
        {
          t: "Cookie 的识别边界",
          en: "Browser, not person",
          def: "Cookie 只能识别“一个浏览器”，不能识别“一个人”。",
          exam: "场景题：同一个人用 Chrome + Safari，会被算成几个 visitor？",
          trap: "同一人换设备/浏览器/清 cookie，就会被重复计数。"
        },
        {
          t: "User-ID / Google Signals",
          en: "跨设备识别",
          def: "User-ID 用登录账号跨设备；没有 User-ID 时，GA4 可用 Google Signals；再不行就用设备代理。",
          exam: "选择题问“GA4 如何实现 cross-device tracking”。",
          trap: "Google Signals 只覆盖登录 Google 且开启广告个性化的用户。"
        },
        {
          t: "第三方 Cookie 的现状",
          en: "Phase-out",
          def: "Chrome 原计划 2024 Q3 淘汰第三方 cookie，2024 年 7 月撤回该计划。",
          exam: "概念题问“第三方 cookie 是否已被完全淘汰”。",
          trap: "答案是“没有完全淘汰”；隐私压力和第一方数据趋势仍在。"
        },
        {
          t: "第三方 Cookie 的替代",
          en: "Alternatives",
          def: "Contextual targeting、cohort-based advertising、anonymized ID、AI predictive targeting、device ID (MAID)。",
          exam: "选择题问“哪种方法不依赖个人跨站追踪”。",
          trap: "Contextual 看页面内容；Cohort 看一群人，不看个人。"
        },
        {
          t: "Objective / Goal / KPI",
          en: "目标层级",
          def: "Objective 是概念性成就；Goal 是用户应做的行动；KPI 是衡量 Goal 的指标。",
          exam: "选择题给三个词，问哪个组合顺序正确。",
          trap: "KPI 是“可测量的数”，不是“鼓励 repeat purchase”这种行动。"
        },
        {
          t: "CTR",
          en: "点击率",
          def: "Clicks ÷ Impressions。PPC 最常用的 KPI。",
          exam: "填空题给两张 campaign 表，问 combined CTR。",
          trap: "合并时分子分母分别相加，不能把两个 CTR 平均。"
        },
        {
          t: "Conversion rate",
          en: "转化率",
          def: "Conversions ÷ Visitors；若题目说“among clicks”，分母换成 Clicks。",
          exam: "填空题明确写“purchase conversion rate among clicks”。",
          trap: "先看题目给的分母；不要默认用 visitors。"
        },
        {
          t: "Session / Visit",
          en: "会话 / 访问",
          def: "一段连续的用户活动；两次事件间隔很小；通常以关闭页面或超时结束。",
          exam: "计算平均 page views per visit 时，分母是 visits。",
          trap: "一个 visitor 可以有多次 visits；visits ≠ visitors。"
        },
        {
          t: "Traffic KPIs",
          en: "流量指标",
          def: "Page views（成功请求数）、visits（会话数）、unique visitors、new visitors、returning visitors。",
          exam: "给一张访客-访问-浏览表，问平均浏览页数或访客类型。",
          trap: "Page views 可以大于 visits 很多倍；一个 visit 可含多个 page views。"
        },
        {
          t: "Bounce rate",
          en: "弹跳率",
          def: "Single-page-view visits ÷ Visits。",
          exam: "填空题给“恰好 3 次访问只有 1 个页面”，问 bounce rate。",
          trap: "分母是 visits；不是 unique visitors，也不是 page views。"
        },
        {
          t: "Entry / Landing / Exit page",
          en: "入口 / 落地 / 退出页",
          def: "Entry 是一次访问的第一页；Landing 是营销活动指向的页；Exit 是一次访问的最后一页。",
          exam: "概念题给访问路径，问哪个是 landing page。",
          trap: "Landing page 不一定是 entry page；广告可能先经过重定向。"
        },
        {
          t: "Page exit ratio",
          en: "页面退出率",
          def: "从该页退出的次数 ÷ 该页被浏览的次数。",
          exam: "填空题给 exits 和 page views，问百分比。",
          trap: "分母是该页的 views，不是全站 visits。"
        },
        {
          t: "Clickthrough rate (link)",
          en: "链接点击率",
          def: "链接被点击的次数 ÷ 链接被看到的次数。",
          exam: "概念题区分 CTR（广告）与 link clickthrough rate。",
          trap: "“被看到”不是“页面被浏览”；看题目给的 exposure。"
        },
        {
          t: "Funnel / Micro-conversion",
          en: "漏斗 / 微转化",
          def: "把最终转化拆成多个阶段；每个阶段是一次 event 或 micro-conversion。",
          exam: "给漏斗各阶段人数，问某一步的 step-to-step 转化率。",
          trap: "每一步除以上一步，不是都除以第一步。"
        },
        {
          t: "Click density vs attention density",
          en: "点击密度 / 注意力密度",
          def: "Click density 看用户点在哪；attention density 看用户看哪。",
          exam: "场景题：用户反复点一张不是链接的图片，用哪种分析？",
          trap: "问“点了但没反应”用 click density/heatmap；问“没看到”用 attention。"
        },
        {
          t: "Segmentation",
          en: "分群",
          def: "按共享特征选一小群访客分析，例如只看新访客、只看法国访客。",
          exam: "概念题问“为什么分群”。",
          trap: "分群是为了发现不同群体的行为差异，不是抽样造假。"
        },
        {
          t: "A/B vs Multivariate",
          en: "单变量 / 多变量测试",
          def: "A/B 一次测一个变量；multivariate 同时测多个变量，并能判断每个变量的显著效果。",
          exam: "选择题问两者的区别。",
          trap: "A/B 也能有多个版本，但一次只改一个变量。"
        },
        {
          t: "GA4 报告",
          en: "GA4 reports",
          def: "Standard Reports 是预置看板；Explorations 是自定义分析。生命周期含 Acquisition、Engagement、Monetization、Retention。",
          exam: "概念题问 GA4 的两类报告或四个生命周期阶段。",
          trap: "Acquisition 看来源；Engagement 看页面/事件；Retention 看回访。"
        }
      ],
      formulas: [
        {
          name: "CTR（点击率）",
          expr: "CTR = <span class=\"frac\"><span class=\"num\">Clicks</span><span class=\"den\">Impressions</span></span> × 100%",
          why: "衡量“看到广告的人里有多少人点”。分子是点击，分母是展示。",
          use: "Q13(a)：两个 campaign 合并，先加点击、再加展示。",
          trap: "不能 (6% + 8%) / 2；合并率必须用总分子 ÷ 总分母。"
        },
        {
          name: "Conversion rate（转化率）",
          expr: "CVR = <span class=\"frac\"><span class=\"num\">Conversions</span><span class=\"den\">Visitors（或题目指定的 Clicks）</span></span> × 100%",
          why: "衡量“来了的人里有多少人做了你想要的动作”。",
          use: "Q13(b) 明确写 among clicks，所以分母用总点击 6,800。",
          trap: "先读题目括号里的分母；不要一律用 visitors。"
        },
        {
          name: "合并率（pooled rate）",
          expr: "合并率 = <span class=\"frac\"><span class=\"num\">Σ 分子</span><span class=\"den\">Σ 分母</span></span>",
          why: "两组样本量不同，平均两个百分比会被小样本带偏。",
          use: "所有“combined / overall”字样的率。",
          trap: "这是最高频陷阱：先加再除，不是先算率再平均。"
        },
        {
          name: "Average page views per visit",
          expr: "平均浏览页数 = <span class=\"frac\"><span class=\"num\">Total page views</span><span class=\"den\">Total visits</span></span>",
          why: "衡量一次访问平均看了几个页面。",
          use: "Q14(a)：32 ÷ 13 = 2.46。",
          trap: "分母是 visits（13），不是 customers（6），也不是 page views。"
        },
        {
          name: "Bounce rate（弹跳率）",
          expr: "Bounce rate = <span class=\"frac\"><span class=\"num\">Single-page-view visits</span><span class=\"den\">Total visits</span></span> × 100%",
          why: "衡量“只看一页就走”的访问占比。",
          use: "Q14(b)：3 ÷ 13 = 23.08%。",
          trap: "分母是 visits；不是 visitors，也不是 page views。"
        },
        {
          name: "相对提升（relative improvement）",
          expr: "Relative lift = <span class=\"frac\"><span class=\"num\">New rate − Control rate</span><span class=\"den\">Control rate</span></span> × 100%",
          why: "衡量实验组相对对照组提高了多少。",
          use: "Q15(a)：(6% − 5%) ÷ 5% = 20%。",
          trap: "分母是 control（5%），不是 treatment（6%），也不是 100%。",
          viz: "ab"
        },
        {
          name: "A/B 增量购买",
          expr: "Additional purchases = N × (CVR<sub>B</sub> − CVR<sub>A</sub>)",
          why: "把“率的差”乘到未来流量上，得到绝对增量。",
          use: "Q15(b)：20,000 × (6% − 5%) = 200。",
          trap: "不要用相对提升 20% × 20,000；那是 4,000，错得离谱。"
        },
        {
          name: "漏斗 step-to-step",
          expr: "Step rate<sub>k</sub> = <span class=\"frac\"><span class=\"num\">Stage<sub>k</sub></span><span class=\"den\">Stage<sub>k−1</sub></span></span> × 100%",
          why: "定位用户在哪一步流失。",
          use: "Marriott：367,495/2,347,892 = 15.65%；103,471/367,495 = 28.16%；72,498/103,471 = 70.07%。",
          trap: "每一步除以“上一步”；整体转化率才是 72,498/2,347,892 = 3.09%。",
          viz: "funnel"
        },
        {
          name: "Page exit ratio / Link CTR",
          expr: "Exit ratio = <span class=\"frac\"><span class=\"num\">Exits from page</span><span class=\"den\">Views of page</span></span>；Link CTR = <span class=\"frac\"><span class=\"num\">Clicks on link</span><span class=\"den\">Times link seen</span></span>",
          why: "Exit ratio 看页面“赶客”程度；link CTR 看链接吸引力。",
          use: "概念题给数字时直接套。",
          trap: "Exit ratio 的分母是该页 views；不是全站 visits。"
        }
      ],
      examples: [
        {
          title: "Q13 两张 campaign 合并",
          q: "A：60,000 展示 / 3,600 点击 / 180 购买；B：40,000 展示 / 3,200 点击 / 128 购买。求 combined CTR 与 combined purchase conversion rate among clicks。",
          steps: [
            { t: "合并点击", m: "3,600 + 3,200 = 6,800", why: "先加分子。" },
            { t: "合并展示", m: "60,000 + 40,000 = 100,000", why: "再加分母。" },
            { t: "合并 CTR", m: "6,800 ÷ 100,000 = 0.068 = 6.8%", why: "一次性用总点击 ÷ 总展示。" },
            { t: "合并购买", m: "180 + 128 = 308", why: "转化率的分子。" },
            { t: "among clicks", m: "308 ÷ 6,800 = 0.04529 = 4.53%", why: "题目指定分母是 clicks，不是 visitors。" }
          ],
          ans: "6.8%；4.53%",
          trap: "如果你算成 (6%+8%)/2=7%，或 308/100,000=0.31%，就是分母/合并方式错了。"
        },
        {
          title: "Q14 流量与访客识别",
          q: "A–F 六位顾客：访问 4/2/1/3/2/1，浏览 12/5/1/9/3/2。求平均每次访问浏览页数与弹跳率（恰好 3 次访问只看了 1 页）。",
          steps: [
            { t: "总访问", m: "4+2+1+3+2+1 = 13", why: "分母是 visits。" },
            { t: "总浏览", m: "12+5+1+9+3+2 = 32", why: "分子是 page views。" },
            { t: "平均", m: "32 ÷ 13 = 2.4615 ≈ 2.46", why: "这是 visit-level 指标。" },
            { t: "弹跳", m: "3 ÷ 13 = 0.23077 ≈ 23.08%", why: "3 次单页访问 ÷ 13 次总访问。" }
          ],
          ans: "2.46；23.08%",
          trap: "用 32/6=5.33 是“每顾客”，不是“每次访问”；用 3/6=50% 是分母错。"
        },
        {
          title: "Q15 A/B 测试",
          q: "A：8,000 visitors / 400 purchases；B：7,500 / 450。求相对转化率提升；若未来 20,000 人用 B，预期比 A 多多少购买？",
          steps: [
            { t: "A 转化率", m: "400 ÷ 8,000 = 5%", why: "control rate。" },
            { t: "B 转化率", m: "450 ÷ 7,500 = 6%", why: "treatment rate。" },
            { t: "相对提升", m: "(6% − 5%) ÷ 5% = 20%", why: "分母是 control。" },
            { t: "绝对增量", m: "20,000 × (6% − 5%) = 200", why: "率的差 × 流量。" }
          ],
          ans: "20%；200 笔",
          trap: "相对提升不是 1 个百分点；增量不是 20,000×20%。"
        },
        {
          title: "Marriott 漏斗",
          q: "2,347,892 → 367,495 → 103,471 → 72,498。求三步转化率与整体转化率。",
          steps: [
            { t: "Rates → Review", m: "367,495 ÷ 2,347,892 = 15.65%", why: "除以紧邻的上一步。" },
            { t: "Review → Guest", m: "103,471 ÷ 367,495 = 28.16%", why: "同上。" },
            { t: "Guest → Confirmation", m: "72,498 ÷ 103,471 = 70.07%", why: "同上。" },
            { t: "整体", m: "72,498 ÷ 2,347,892 = 3.09%", why: "整体转化看首尾。" }
          ],
          ans: "15.65%；28.16%；70.07%；整体 3.09%",
          trap: "不要三步都除以 2,347,892。"
        },
        {
          title: "页面退出率 + 链接点击率",
          q: "某页被浏览 1,200 次，其中 300 次从该页退出；某链接被看到 800 次，被点击 40 次。",
          steps: [
            { t: "Exit ratio", m: "300 ÷ 1,200 = 25%", why: "分母是该页 views。" },
            { t: "Link CTR", m: "40 ÷ 800 = 5%", why: "分母是 link seen。" }
          ],
          ans: "25%；5%",
          trap: "不要把 exit ratio 的分母写成全站 visits。"
        }
      ]
    },

    pe: {
      key: "pe",
      name: "Platform Economy",
      en: "Platform Economy",
      color: "#b45309",
      soft: "#fff3e0",
      weight: "25 分里的后半 · 老师说偏难",
      bigIdea:
        "平台经济的“难”在概念判断，不在算术。计算只有三类：Metcalfe 网络价值、两侧参与联立、收费与利润。概念题围绕四组对比：平台 vs 管道、同侧 vs 跨侧、正 vs 负网络效应、冷启动三策略 + 赢家通吃 + 包抄。",
      mustKnow: [
        "平台的三个条件：两类用户、帮助互动、至少一侧在乎另一侧规模",
        "管道控制内部资源；平台协调外部互动",
        "Metcalfe：V(n)=n(n−1)/2；新增价值要算“新总价值 − 旧总价值”",
        "无网络效应先令 Q^D=Q^S；平台市场再联立两侧",
        "两侧参与必须联立，不能只解一条方程",
        "交易费是一个 wedge：P^D = P^S + f",
        "谁承担费用看相对斜率，不看谁被收费",
        "Access fee 利润：每侧（价格−服务成本）×人数，再减固定成本",
        "赢家通吃三条件：强正网络效应 + 高 multi-homing 成本 + 低 niche specialization"
      ],
      concepts: [
        {
          t: "Platform 的三个条件",
          en: "What is a platform",
          def: "（1）服务两类不同用户；（2）通过帮助两类用户互动创造价值；（3）至少一侧在乎另一侧的规模。",
          exam: "选择题问“以下哪个是平台”“平台的定义”。",
          trap: "只连接两类人还不够；必须“彼此在乎对方的存在”。"
        },
        {
          t: "Pipeline vs Platform",
          en: "管道 vs 平台",
          def: "管道：控制内部资源，线性创造并销售价值；平台：协调外部生产者与消费者的互动，资产是网络。",
          exam: "选择题问两者的区别；给 Uber/Airbnb 例子问属于哪种。",
          trap: "平台的 critical asset 是网络，不是厂房/原料/库存。"
        },
        {
          t: "平台不拥有生产资料",
          en: "Owning little",
          def: "Uber 不拥有车；Facebook 不生产内容；Alibaba 无库存；Airbnb 不拥有房产。",
          exam: "例子题问“为什么说它们是平台”。",
          trap: "它们创造的是“连接的手段”，不是“生产的手段”。"
        },
        {
          t: "Digital transformation",
          en: "从管道到平台",
          def: "管道企业采用平台战略的转变；例如 Apple 从卖设备/内容，转为用 iTunes 连接用户与内容。",
          exam: "概念题问“什么是 digital transformation”，或给 Apple 例子问转变方向。",
          trap: "不是“把业务搬到网上”；是价值创造方式从控制内部资源转向协调外部互动。"
        },
        {
          t: "Normal market equilibrium",
          en: "无网络效应的基准",
          def: "没有网络效应时，令 Q^D = Q^S 解出 P 与 Q；Q^D > Q^S 价格上升，Q^D < Q^S 价格下降。",
          exam: "计算题常先考无网络效应的基准，再加跨侧项或费用。",
          trap: "平台市场的 Q^D 含另一侧的 Q，不能直接当普通供需。"
        },
        {
          t: "Stand-alone vs Network effect value",
          en: "独立价值 vs 网络价值",
          def: "Stand-alone：技术本身的功能、简单、便利、设计、风险；Network：随其他用户数量上升的价值。",
          exam: "概念题问“两种技术价值来源”。",
          trap: "不是所有产品都有网络效应；多数产品没有。"
        },
        {
          t: "网络价值的三个来源",
          en: "Sources of network value",
          def: "Direct exchange value（更多交换对象）、complementary benefits（互补品）、switching costs（锁定）。",
          exam: "选择题问“以下哪个不是网络效应价值的来源”。",
          trap: "“降低生产成本”是规模经济，不是网络效应。"
        },
        {
          t: "Metcalfe's Law",
          en: "梅特卡夫定律",
          def: "n 个用户有 n(n−1)/2 对可能连接；网络价值大致与 n² 成正比。",
          exam: "填空题给 n 和新增人数，问新增价值/增长百分比。",
          trap: "新增 10 人不是只加 C(10,2)；还要加“新人与旧人”的 10n 条连接。"
        },
        {
          t: "Same-side vs Cross-side",
          en: "同侧 / 跨侧网络效应",
          def: "同侧：一侧用户增加，使同侧其他用户更有价值；跨侧：一侧增加，使另一侧更有价值。",
          exam: "场景题：更多司机让乘客更愿意用 → 正跨侧；更多用户导致拥堵 → 负同侧。",
          trap: "平台同时有 same-side 和 cross-side；管道通常只有 same-side。"
        },
        {
          t: "Negative network effect",
          en: "负网络效应 / 外部性",
          def: "用户越多，服务对用户越不值：拥堵（congestion）、内容质量下降/污染（pollution）。",
          exam: "选择题问“哪个是负网络效应”。",
          trap: "更多卖家带来更多选择是正效应；更多用户带来拥堵才是负效应。"
        },
        {
          t: "Platform governance",
          en: "平台治理",
          def: "通过验证、评价、争议解决等规则保证参与者质量。",
          exam: "概念题问治理的 trade-off。",
          trap: "严格规则提高信任，但可能减少合法参与者；松规则增加供给，但降低体验。"
        },
        {
          t: "Chicken-and-egg",
          en: "先有鸡还是先有蛋",
          def: "早期用户没有网络可享，只能靠 stand-alone value 决定是否加入。",
          exam: "概念题问“平台冷启动的核心问题”。",
          trap: "不是“先做产品再做营销”；核心是两侧互相等待。"
        },
        {
          t: "Big-bang",
          en: "同时引爆",
          def: "用 push marketing 同时触达两侧，制造高兴趣。Airbnb 进入新城市时做本地推广、说明会、摊位、传单。",
          exam: "场景题：同时在新城市两侧大推 → big-bang。",
          trap: "不是 piggyback；big-bang 不依赖另一个平台。"
        },
        {
          t: "Piggyback",
          en: "搭便车",
          def: "接入另一个平台的用户基础。PayPal 搭 eBay；Airbnb 让房东把房源 cross-post 到 Craigslist。",
          exam: "场景题：把商品同步到成熟市场 → piggyback。",
          trap: "关键词是“借另一个平台的用户”；不是自己同时推广。"
        },
        {
          t: "Seeding",
          en: "种子用户",
          def: "先拿下关键用户，或最看重 stand-alone 功能的人；其他想与他们互动的人会跟进。",
          exam: "场景题：先请一批专家/核心用户 → seeding。",
          trap: "Seeding 的重点是“关键少数”，不是“大规模广告”。"
        },
        {
          t: "Subsidy side vs Money side",
          en: "补贴侧 / 收费侧",
          def: "补贴质量敏感、价格敏感的一侧；向另一侧收钱；目标是平衡两侧规模。",
          exam: "选择题问“为什么对一侧收很低甚至负的 access fee”。",
          trap: "负价格是为了吸引能提升另一侧价值的人，不是做慈善。"
        },
        {
          t: "Transaction fee",
          en: "交易费",
          def: "每完成一次匹配收费；在买方支付价与卖方收入之间打入 wedge：P^D = P^S + f。",
          exam: "填空题给供需函数和 f，问均衡 Q、P^S、P^D。",
          trap: "不是对“参与者”收费；只有成交才收。"
        },
        {
          t: "Access fee",
          en: "接入费",
          def: "只要参与就收费，不论是否成交；可以为负。利润 = (p^D−c^D)Q^D + (p^S−c^S)Q^S − F。",
          exam: "填空题给两侧价格、人数、服务成本、固定成本，问利润。",
          trap: "要减每侧服务成本，还要减固定成本；不是只算收入。"
        },
        {
          t: "Fee incidence",
          en: "费用归属",
          def: "交易费由谁承担，取决于相对供需敏感性，而不是法律上向谁收。",
          exam: "概念题问“向买方收 10 元，买方就承担 10 元吗”。",
          trap: "本例买方承担 60%，卖方 40%；不是 100% 或 50/50。"
        },
        {
          t: "Winner-takes-all",
          en: "赢家通吃",
          def: "少数赢家拿走整个市场。条件：强正网络效应、至少一侧 multi-homing 成本高、niche specialization 低（需求同质）。",
          exam: "选择题给三个条件组合，问哪个更容易赢家通吃。",
          trap: "低 multi-homing 成本 + 高差异化 → 不容易赢家通吃。"
        },
        {
          t: "Homing costs",
          en: "归属成本",
          def: "Mono-homing：1 setup + 1 ongoing；Switching：2 setups + 1 termination + 1 ongoing；Multi-homing：2 setups + 2 ongoing。",
          exam: "概念题问三种行为的成本构成。",
          trap: "Multi-homing 不是“多次 setup”；是同时维持两个平台。"
        },
        {
          t: "Platform envelopment",
          en: "平台包抄",
          def: "拥有同一批用户的竞争平台，把你的功能打包进它的产品。例：BAT。",
          exam: "概念题问 envelopment 的定义/例子。",
          trap: "不是“新平台进入你的市场”；是“相邻平台用同一批用户包住你”。"
        },
        {
          t: "应对 envelopment",
          en: "Responses",
          def: "提高质量/降价、差异化、DTC 渠道、找更大伙伴、鼓励 multi-homing、法律/监管、收购或退出。",
          exam: "选择题问“以下哪个不是应对策略”。",
          trap: "单纯打价格战通常打不过更大平台；差异化更关键。"
        },
        {
          t: "平台福利与反垄断",
          en: "Welfare",
          def: "消费者剩余 = 总支付意愿 − 支付；生产者剩余 = 收入 − 机会成本；还要算平台成本和网络外部性。",
          exam: "概念题问“利润最大化是否等于福利最大化”。",
          trap: "不一定；定价还要看质量、准入、创新、排斥。"
        },
        {
          t: "Marquee users",
          en: "招牌用户",
          def: "有影响力、创新的用户；让他们独家加入可以带动其他人。",
          exam: "概念题问“pricing right 除了补贴还做什么”。",
          trap: "Marquee 是“影响力用户”，不是“付费最多的用户”。"
        }
      ],
      formulas: [
        {
          name: "Metcalfe 网络价值",
          expr: "V(n) = <span class=\"frac\"><span class=\"num\">n(n − 1)</span><span class=\"den\">2</span></span>",
          why: "每两个用户之间有一条可能的连接；连接数就是网络价值。",
          use: "Q16：n=40 → 780；n=50 → 1,225；新增 445。",
          trap: "新增价值 = V(新) − V(旧)；不是 V(新增人数)。",
          viz: "metcalfe"
        },
        {
          name: "新增网络价值与增幅",
          expr: "ΔV = V(n+k) − V(n)；增幅 = <span class=\"frac\"><span class=\"num\">ΔV</span><span class=\"den\">V(n)</span></span> × 100%",
          why: "衡量“再加 k 个用户”带来的边际网络价值。",
          use: "Q16：445 ÷ 780 = 57.05%。",
          trap: "分母是旧价值 V(n)，不是新价值。"
        },
        {
          name: "正常市场均衡（基准）",
          expr: "Q<sup>D</sup>(P) = Q<sup>S</sup>(P)",
          why: "没有网络效应时，价格调整使需求等于供给。",
          use: "讲义例：120−2P = 20+3P → P=20，Q=80。",
          trap: "这是基准；平台题还要加跨侧项或交易费。"
        },
        {
          name: "两侧参与（联立）",
          expr: "Q<sup>E</sup> = a − b·p<sup>E</sup> + c·Q<sup>F</sup><br>Q<sup>F</sup> = d − e·p<sup>F</sup> + g·Q<sup>E</sup>",
          why: "每一侧的参与都取决于另一侧；必须把一条代入另一条。",
          use: "Q17：Q^E=60+0.4Q^F；Q^F=60+0.25Q^E → Q^E=93.33。",
          trap: "只把价格代进去、保留另一个 Q，是解不出来的。",
          viz: "twosided"
        },
        {
          name: "交易费均衡",
          expr: "P<sup>D</sup> = P<sup>S</sup> + f<br>Q<sup>D</sup>(P<sup>S</sup> + f) = Q<sup>S</sup>(P<sup>S</sup>)",
          why: "平台在买方支付与卖方收入之间插入一个 wedge；均衡数量同时满足两边。",
          use: "讲义例：Q^D=120−2P^D，Q^S=20+3P^S，f=10 → P^S=16，P^D=26，Q=68。",
          trap: "不要分别令 Q^D=120−2P 和 Q^S=20+3P 后再加 f；要先把 P^D 替换掉。",
          viz: "fee"
        },
        {
          name: "交易费利润",
          expr: "π = (f − F) × min(Q<sup>D</sup>, Q<sup>S</sup>)",
          why: "每成交一单赚 f，减去每单固定成本 F；成交量取两边较小值。",
          use: "讲义公式；考试若给 F 和 Q 直接套。",
          trap: "不是 f × Q；要减 F。"
        },
        {
          name: "Access fee 利润",
          expr: "π = (p<sup>D</sup> − c<sup>D</sup>)Q<sup>D</sup> + (p<sup>S</sup> − c<sup>S</sup>)Q<sup>S</sup> − F",
          why: "每个参与者贡献“价格 − 服务成本”；再减平台固定成本。",
          use: "Q18：初始 14,000；学生费降到 8 后 9,200。",
          trap: "漏掉任一侧的服务成本、或漏掉 F，都会错。",
          viz: "access"
        },
        {
          name: "费用归属（线性供需）",
          expr: "买方份额 = <span class=\"frac\"><span class=\"num\">供给斜率 d</span><span class=\"den\">需求斜率 b + 供给斜率 d</span></span>；卖方份额 = <span class=\"frac\"><span class=\"num\">b</span><span class=\"den\">b + d</span></span>",
          why: "较“陡”的一侧更不敏感，承担更多费用。",
          use: "讲义例：b=2，d=3 → 买方 60%，卖方 40%。",
          trap: "不是谁被收费谁承担；也不是固定 50/50。"
        }
      ],
      examples: [
        {
          title: "Q16 Metcalfe 增量",
          q: "平台从 40 个用户增加到 50 个。V(n)=n(n−1)/2。求新增网络价值与百分比增幅。",
          steps: [
            { t: "旧价值", m: "V(40) = 40×39/2 = 780", why: "先算原来的连接数。" },
            { t: "新价值", m: "V(50) = 50×49/2 = 1,225", why: "再算增加后的连接数。" },
            { t: "新增", m: "1,225 − 780 = 445", why: "差值才是“新增价值”。" },
            { t: "增幅", m: "445 ÷ 780 = 0.5705 = 57.05%", why: "除以旧价值。" }
          ],
          ans: "445；57.05%",
          trap: "新增 10 人自身产生 C(10,2)=45 条连接，另外 10×40=400 条“新-旧”连接，共 445。"
        },
        {
          title: "Q17 两侧参与联立",
          q: "Q^E = 100 − 2p^E + 0.4Q^F；Q^F = 80 − 2p^F + 0.25Q^E；p^E=20，p^F=10。求 Q^E。",
          steps: [
            { t: "代入价格", m: "Q^E = 100 − 40 + 0.4Q^F = 60 + 0.4Q^F", why: "先把已知价格算掉。" },
            { t: "另一侧", m: "Q^F = 80 − 20 + 0.25Q^E = 60 + 0.25Q^E", why: "同样处理。" },
            { t: "代入", m: "Q^E = 60 + 0.4(60 + 0.25Q^E)", why: "把 Q^F 整条替换掉。" },
            { t: "展开", m: "Q^E = 60 + 24 + 0.1Q^E = 84 + 0.1Q^E", why: "合并常数。" },
            { t: "求解", m: "0.9Q^E = 84 → Q^E = 93.33", why: "得到唯一均衡。" }
          ],
          ans: "Q^E = 93.33（Q^F = 83.33）",
          trap: "只算到 Q^E=60+0.4Q^F 就停，是未完成。"
        },
        {
          title: "讲义交易费例子",
          q: "Q^D=120−2P^D，Q^S=20+3P^S，f=10。求 P^S、P^D、Q；并说明谁承担多少。",
          steps: [
            { t: "楔子", m: "P^D = P^S + 10", why: "买方支付比卖方收入多 10。" },
            { t: "代入需求", m: "Q^D = 120 − 2(P^S + 10) = 100 − 2P^S", why: "把 P^D 换成 P^S。" },
            { t: "均衡", m: "100 − 2P^S = 20 + 3P^S", why: "令 Q^D = Q^S。" },
            { t: "解", m: "80 = 5P^S → P^S = 16；P^D = 26；Q = 68", why: "回代。" },
            { t: "对照", m: "无费时 P=20，Q=80；买方 +6，卖方 −4", why: "6/10=60%，4/10=40%。" }
          ],
          ans: "P^S=16，P^D=26，Q=68；买方 60%，卖方 40%",
          trap: "不要忘了把 P^D 替换成 P^S+f；也不要说“向买方收就买方全担”。"
        },
        {
          title: "Q18 Access fee 利润",
          q: "学生 p=12、Q=2,000、c=4；讲师 p=30、Q=300、c=10；F=8,000。求初始利润；学生费降到 8、Q 升到 2,800 后的利润。",
          steps: [
            { t: "学生侧", m: "(12 − 4) × 2,000 = 16,000", why: "价格减服务成本，乘人数。" },
            { t: "讲师侧", m: "(30 − 10) × 300 = 6,000", why: "同上。" },
            { t: "初始利润", m: "16,000 + 6,000 − 8,000 = 14,000", why: "减固定成本。" },
            { t: "新学生侧", m: "(8 − 4) × 2,800 = 11,200", why: "降价后重算。" },
            { t: "新利润", m: "11,200 + 6,000 − 8,000 = 9,200", why: "讲师侧不变。" }
          ],
          ans: "$14,000；$9,200",
          trap: "降价带来更多学生，但每人的边际贡献从 8 降到 4，利润反而下降。"
        },
        {
          title: "赢家通吃的三问判断",
          q: "给一个平台市场，如何判断是否容易赢家通吃？",
          steps: [
            { t: "问 1", m: "网络效应是否强且为正？", why: "弱效应无法形成正反馈。" },
            { t: "问 2", m: "至少一侧的 multi-homing 成本是否高？", why: "用户懒得同时用两个平台。" },
            { t: "问 3", m: "niche specialization 是否低（需求是否同质）？", why: "大家要的东西差不多，一个平台就够。" },
            { t: "结论", m: "三个都为“是” → winner-takes-all 更可能", why: "三个条件同时满足才形成极端集中。" }
          ],
          ans: "强正网络效应 + 高 multi-homing 成本 + 低 niche specialization",
          trap: "低 multi-homing 成本、需求高度异质，反而支持多平台共存。"
        }
      ]
    },

    rec: {
      key: "rec",
      name: "Recommendation Systems",
      en: "Recommendation Systems",
      color: "#047857",
      soft: "#e7f7ef",
      weight: "15% · 与平台经济连着考",
      bigIdea:
        "推荐系统的填空只有四个模板：TF-IDF + 余弦、基于用户的 CF、基于物品的 CF、基线偏差。选择题只考“三种方法各擅长什么、各自的冷启动/稀疏/偏差问题”。",
      mustKnow: [
        "TF = 词频 ÷ 该物品总词数；IDF = log10(N/DF)",
        "余弦用 TF-IDF 向量算，不是原始词频",
        "User-CF 的分子是“邻居评分 − 邻居均值”，分母是 |相似度| 之和",
        "Item-CF 的分母也是 |相似度| 之和；负相似度保留负号在分子",
        "k 太大 → 弱邻居稀释；k 太小 → 噪声大",
        "Content-based 能救新物品，救不了新用户",
        "没有点击 ≠ 不喜欢（implicit feedback 有噪声）",
        "Pearson = 先减去各自均值，再算余弦"
      ],
      concepts: [
        {
          t: "Rating prediction vs Top-N",
          en: "评分预测 / Top-N",
          def: "评分预测：预测用户会给物品打几分；Top-N：推荐分数最高的 N 个物品。",
          exam: "概念题问两者区别。",
          trap: "Top-N 不要求预测绝对评分，只需要排序。"
        },
        {
          t: "Popularity baseline",
          en: "热门基线",
          def: "给所有人推荐最常被互动的物品（总体或本周趋势）。",
          exam: "概念题问最简单的 baseline。",
          trap: "它对所有人都一样，没有个性化。"
        },
        {
          t: "Mean / Bias baseline",
          en: "均值 / 偏差基线",
          def: "r̂(u,i) = μ + b_u + b_i；b_u 是用户均值减全局均值，b_i 是物品均值减全局均值。",
          exam: "填空题给 μ、b_u、b_i，问预测评分。",
          trap: "符号看定义：苛刻用户 b_u 为负，好片 b_i 为正。"
        },
        {
          t: "Content-based filtering",
          en: "基于内容",
          def: "用物品属性（genre、文本、标签、图像）和该用户自己的历史，推荐相似物品。",
          exam: "选择题问它的优势/局限。",
          trap: "能推荐新物品（有属性），但新用户没有 profile。"
        },
        {
          t: "TF-IDF",
          en: "词频-逆文档频率",
          def: "TF 衡量词在本文出现多少；IDF 衡量词在全库有多稀有；两者相乘。",
          exam: "填空题给 4 本书的描述，求 IDF 和余弦。",
          trap: "TF 要除以该物品总词数；IDF 的 N 是物品总数。"
        },
        {
          t: "Cosine similarity",
          en: "余弦相似度",
          def: "两个向量的点积除以各自长度；只看方向，不看长度。",
          exam: "填空题算两个 TF-IDF 向量的余弦。",
          trap: "非负 TF-IDF 向量的余弦在 0–1；不要忘记开根号。"
        },
        {
          t: "User profile",
          en: "用户画像",
          def: "把用户喜欢过的物品向量按评分加权平均，得到同一特征空间中的用户向量。",
          exam: "概念题问 content-based 的第二步。",
          trap: "权重是评分；不是简单计数。"
        },
        {
          t: "Content-based 的强弱",
          en: "Strengths & limits",
          def: "强：新物品第一天就能推、无需其他用户、易解释；弱：过度专业化、特征质量决定上限、新用户冷启动。",
          exam: "选择题问“哪个是 content-based 的优势”。",
          trap: "它不能消除 user cold start；只能缓解 item cold start。"
        },
        {
          t: "Collaborative filtering",
          en: "协同过滤",
          def: "只用用户-物品交互矩阵，找“过去口味相似的人/物”来预测。",
          exam: "选择题问 CF 的定义。",
          trap: "不需要物品内容；需要足够多的重叠交互。"
        },
        {
          t: "Explicit vs Implicit feedback",
          en: "显式 / 隐式反馈",
          def: "显式：星级、点赞、评论；隐式：点击、观看时长、购买、跳过。",
          exam: "选择题问哪类是 implicit；或“没点击说明什么”。",
          trap: "隐式反馈噪声大；“没点击”可能只是没看到。"
        },
        {
          t: "User-based CF",
          en: "基于用户的协同过滤",
          def: "找与目标用户最相似的 k 个用户；用他们的“超额评分”加权预测。",
          exam: "填空题给相似度、均值、评分，套公式。",
          trap: "分母是 |sim| 之和；负相似度也要取绝对值进分母。"
        },
        {
          t: "Pearson correlation",
          en: "皮尔逊相关",
          def: "把每个用户的评分减去自己的均值，再算余弦；能消除“松/紧评分者”的差异。",
          exam: "选择题问为什么用 Pearson 而不是 raw cosine。",
          trap: "Pearson 可以为负；负相关表示口味相反。"
        },
        {
          t: "Item-based CF",
          en: "基于物品的协同过滤",
          def: "找与目标物品相似的物品；用目标用户对这些相似物品的评分加权预测。",
          exam: "填空题给物品相似度和用户评分，套公式。",
          trap: "分子是目标用户对邻居物品的评分，不是其他用户的评分。"
        },
        {
          t: "Choosing k",
          en: "邻居数",
          def: "太小 → 预测噪声大；太大 → 弱相关邻居稀释信号。",
          exam: "选择题问 k 太大的问题。",
          trap: "k 不是越大越好；常用几十个，需验证集调。"
        },
        {
          t: "Significance weighting",
          en: "显著性加权",
          def: "共同评分很少时，相似度不可靠；用 min(n,50)/50 或 n/(n+β) 把相似度往 0 拉。",
          exam: "概念题问“为什么两个用户只共同评了 2 部电影，相似度却为 1”。",
          trap: "不是删除相似度；是缩小它。"
        },
        {
          t: "Matrix factorization",
          en: "矩阵分解",
          def: "给每个用户和物品一个隐向量；预测评分 = 两个向量的点积。",
          exam: "概念题问 Netflix Prize 带火的模型。",
          trap: "隐因子是学出来的，不可命名；仍有冷启动。"
        },
        {
          t: "Hybrid",
          en: "混合推荐",
          def: "结合 CF 与 content-based：weighted、switching、mixed、cascade、feature augmentation。",
          exam: "选择题问 hybrid 的定义/策略。",
          trap: "hybrid 不能“消除所有”冷启动和稀疏；只是缓解。"
        },
        {
          t: "CF 的三大局限",
          en: "Cold start / Sparsity / Popularity bias",
          def: "冷启动：新用户/新物品没有交互；稀疏：重叠评分太少；流行度偏差：热门越推越热。",
          exam: "选择题问 CF 的局限。",
          trap: "Content-based 能缓解 item cold start；popularity bias 是 CF 自身的问题。"
        }
      ],
      formulas: [
        {
          name: "基线偏差",
          expr: "r̂(u,i) = μ + b<sub>u</sub> + b<sub>i</sub>",
          why: "全局均值 + 用户偏差 + 物品偏差；用最少的参数抓住“谁苛刻、什么好”。",
          use: "讲义例：μ=3.6，b_u=−0.4，b_i=+0.7 → 3.9。",
          trap: "b_u、b_i 都是“相对全局均值”的偏差，不是原始均值。"
        },
        {
          name: "TF-IDF",
          expr: "TF(t,d) = <span class=\"frac\"><span class=\"num\">count(t,d)</span><span class=\"den\">|d|</span></span><br>IDF(t) = log<sub>10</sub>(<span class=\"frac\"><span class=\"num\">N</span><span class=\"den\">DF(t)</span></span>)<br>w(t,d) = TF × IDF",
          why: "一个词在本文出现越多越重要；但在全库越常见越不值钱。",
          use: "Q27：IDF(statistics)=log10(4/1)=0.6021。",
          trap: "TF 的分母是该物品的总词数，不是全库词数。",
          viz: "tfidf"
        },
        {
          name: "余弦相似度",
          expr: "cos(x,y) = <span class=\"frac\"><span class=\"num\">Σ<sub>k</sub> x<sub>k</sub>y<sub>k</sub></span><span class=\"den\">√Σ<sub>k</sub>x<sub>k</sub><sup>2</sup> · √Σ<sub>k</sub>y<sub>k</sub><sup>2</sup></span></span>",
          why: "比较两个向量的方向，而不是长度；适合文本/TF-IDF。",
          use: "Q27(b)：A、B 的 TF-IDF 余弦 = 0.4714。",
          trap: "先把每个词乘上 IDF，再算余弦；不要直接用词频。"
        },
        {
          name: "Pearson 相关",
          expr: "ρ(x,y) = <span class=\"frac\"><span class=\"num\">Σ(x<sub>k</sub>−x̄)(y<sub>k</sub>−ȳ)</span><span class=\"den\">√Σ(x<sub>k</sub>−x̄)<sup>2</sup> · √Σ(y<sub>k</sub>−ȳ)<sup>2</sup></span></span>",
          why: "先减去各自的平均评分，再算余弦；消除评分尺度差异。",
          use: "选择题问“为什么用 Pearson 而不是 raw cosine”。",
          trap: "减的是“每个用户自己的均值”，不是全局均值。"
        },
        {
          name: "User-based CF 预测",
          expr: "r̂(u,i) = r̄(u) + <span class=\"frac\"><span class=\"num\">Σ<sub>v</sub> sim(u,v)·(r(v,i) − r̄(v))</span><span class=\"den\">Σ<sub>v</sub> |sim(u,v)|</span></span>",
          why: "目标用户的均值 + 相似邻居的“超额评分”加权平均。",
          use: "Q28：3.8 + 2.0/1.8 = 4.91。",
          trap: "分母是 1.8（绝对值和），不是 1.0；分子要减邻居均值。",
          viz: "cfuser"
        },
        {
          name: "Item-based CF 预测",
          expr: "r̂(u,i) = <span class=\"frac\"><span class=\"num\">Σ<sub>j</sub> sim(i,j)·r(u,j)</span><span class=\"den\">Σ<sub>j</sub> |sim(i,j)|</span></span>",
          why: "用目标用户对“相似物品”的评分加权，预测目标物品。",
          use: "Q29：全用 3.58；只用 A、B 为 4.57。",
          trap: "负相似度在分子保留负号，分母仍取绝对值。",
          viz: "cfitem"
        },
        {
          name: "显著性加权",
          expr: "sim′ = sim × <span class=\"frac\"><span class=\"num\">min(n, 50)</span><span class=\"den\">50</span></span>　或　sim′ = sim × <span class=\"frac\"><span class=\"num\">n</span><span class=\"den\">n + β</span></span>",
          why: "共同评分越少，相似度越不可信；把它往 0 拉。",
          use: "概念题问“只有 2 个共同评分”的处理。",
          trap: "不是加一个常数；是乘一个小于 1 的权重。"
        },
        {
          name: "矩阵分解",
          expr: "r̂(u,i) = p<sub>u</sub> · q<sub>i</sub>",
          why: "用户和物品都被映射到低维隐空间；点积就是预测评分。",
          use: "概念题问 Netflix Prize 的方法。",
          trap: "隐因子不可解释；冷启动仍然存在。"
        }
      ],
      examples: [
        {
          title: "Q27 TF-IDF 与余弦",
          q: "四本书：A=data science machine；B=data science statistics；C=machine learning algorithms；D=history politics society。TF=出现次数/总词数，IDF=log10(N/DF)，用全词表算 A、B 的余弦。",
          steps: [
            { t: "N 与 DF", m: "N=4；DF(statistics)=1；DF(data)=DF(science)=DF(machine)=2", why: "IDF 需要“有多少物品含这个词”。" },
            { t: "IDF(statistics)", m: "log10(4/1) = 0.6021", why: "只在一本书出现，很有区分度。" },
            { t: "A 的权重", m: "data/science/machine 各 (1/3)×log10(2)=0.1003", why: "TF 先除以 3 个词。" },
            { t: "B 的权重", m: "data/science 各 0.1003；statistics (1/3)×0.6021=0.2007", why: "statistics 的 IDF 更大。" },
            { t: "点积", m: "0.1003×0.1003 + 0.1003×0.1003 = 0.02012", why: "只乘共同词。" },
            { t: "长度", m: "|A|=0.1737；|B|=0.2458", why: "各自平方和开根号。" },
            { t: "余弦", m: "0.02012 ÷ (0.1737×0.2458) = 0.4714", why: "点积除以长度乘积。" }
          ],
          ans: "IDF=0.6021；cos(A,B)=0.4714",
          trap: "直接用原始词频会得到 2/3=0.667；题目给了 TF-IDF 公式就必须用权重。"
        },
        {
          title: "Q28 User-based CF",
          q: "Alex 均值 3.8；Ben sim=0.8、均值 3.5、给 X 打 5；Chris sim=0.6、均值 4.0、打 4；Diana sim=−0.4、均值 3.0、打 1。预测 Alex 对 X 的评分。",
          steps: [
            { t: "Ben 超额", m: "5 − 3.5 = +1.5", why: "比他自己的平均高 1.5。" },
            { t: "Chris 超额", m: "4 − 4.0 = 0", why: "正好等于自己的平均。" },
            { t: "Diana 超额", m: "1 − 3.0 = −2.0", why: "比她自己的平均低 2。" },
            { t: "加权分子", m: "0.8×1.5 + 0.6×0 + (−0.4)×(−2.0) = 1.2 + 0 + 0.8 = 2.0", why: "Diana 的相似度为负、超额也为负，乘起来是正贡献。" },
            { t: "分母", m: "|0.8|+|0.6|+|−0.4| = 1.8", why: "绝对值和。" },
            { t: "预测", m: "3.8 + 2.0/1.8 = 3.8 + 1.111 = 4.91", why: "回到目标用户均值。" }
          ],
          ans: "4.91",
          trap: "Diana 的负相似度 × 负超额 = 正贡献；分母必须用 1.8。"
        },
        {
          title: "Q29 Item-based CF",
          q: "目标电影 X 与 A/B/C/D 的相似度为 0.8/0.6/0.3/−0.2，用户评分为 5/4/2/1。求全用与只用 A、B 的预测。",
          steps: [
            { t: "全用分子", m: "0.8×5 + 0.6×4 + 0.3×2 + (−0.2)×1 = 6.8", why: "负相似度保留负号。" },
            { t: "全用分母", m: "0.8+0.6+0.3+0.2 = 1.9", why: "绝对值。" },
            { t: "全用预测", m: "6.8 ÷ 1.9 = 3.5789 ≈ 3.58", why: "加权平均。" },
            { t: "只用 A、B", m: "(0.8×5 + 0.6×4) ÷ (0.8+0.6) = 6.4 ÷ 1.4 = 4.57", why: "分母也只剩 1.4。" }
          ],
          ans: "3.58；4.57",
          trap: "只用 A、B 时，分子和分母都要去掉 C、D。"
        },
        {
          title: "基线偏差",
          q: "全局均值 3.6，Sam 的 b_u=−0.4，Toy Story 的 b_i=+0.7。预测 Sam 对 Toy Story 的评分。",
          steps: [
            { t: "套公式", m: "3.6 + (−0.4) + 0.7", why: "μ + 用户偏差 + 物品偏差。" },
            { t: "结果", m: "3.9", why: "苛刻的用户 + 好片，互相抵消一部分。" }
          ],
          ans: "3.9",
          trap: "不要把 b_u 的负号丢掉；也不要把 b_i 减掉。"
        },
        {
          title: "Pearson 的直觉",
          q: "为什么两个用户都打高分，不代表口味相似？",
          steps: [
            { t: "Raw cosine", m: "两人都给 4、5 分，向量方向接近，余弦高", why: "高分本身会制造“相似”。" },
            { t: "去均值", m: "各自减去自己的平均分，得到“相对喜欢/不喜欢”", why: "消除松/紧评分者的尺度。" },
            { t: "再算余弦", m: "这就是 Pearson", why: "比较的是偏好模式，不是分数高低。" }
          ],
          ans: "Pearson 先中心化，消除评分尺度差异",
          trap: "减的是各自均值；减完全局均值不是 Pearson。"
        }
      ]
    }
  },

  cheat: [
    { group: "Web Analytics", items: [
      ["CTR", "Clicks ÷ Impressions"],
      ["Conversion", "Conversions ÷ Visitors（或题目指定 Clicks）"],
      ["合并率", "Σ分子 ÷ Σ分母"],
      ["平均浏览页数", "Page views ÷ Visits"],
      ["Bounce rate", "Single-page visits ÷ Visits"],
      ["Relative lift", "(New − Control) ÷ Control"],
      ["A/B 增量", "N × (CVR_B − CVR_A)"],
      ["Step rate", "Stage_k ÷ Stage_{k−1}"],
      ["Exit ratio", "Exits ÷ Page views"],
      ["Link CTR", "Clicks ÷ Link seen"]
    ]},
    { group: "Platform Economy", items: [
      ["Metcalfe", "V(n)=n(n−1)/2"],
      ["ΔV", "V(n+k) − V(n)；% = ΔV ÷ V(n)"],
      ["两侧参与", "两条方程互相代入，解出唯一 Q"],
      ["交易费", "P^D=P^S+f；令 Q^D=Q^S"],
      ["交易费利润", "π=(f−F)×Q"],
      ["Access fee 利润", "π=(p^D−c^D)Q^D+(p^S−c^S)Q^S−F"],
      ["费用归属", "买方 d/(b+d)；卖方 b/(b+d)"],
      ["赢家通吃", "强正网络效应 + 高 multi-homing 成本 + 低 niche specialization"]
    ]},
    { group: "Recommendation", items: [
      ["Baseline", "r̂=μ+b_u+b_i"],
      ["TF", "count(t,d) ÷ |d|"],
      ["IDF", "log10(N ÷ DF(t))"],
      ["TF-IDF", "TF × IDF"],
      ["Cosine", "Σxy ÷ (√Σx²·√Σy²)"],
      ["Pearson", "中心化后的余弦"],
      ["User-CF", "r̄(u) + Σ[sim·(r−r̄(v))] ÷ Σ|sim|"],
      ["Item-CF", "Σ[sim·r(u,j)] ÷ Σ|sim|"],
      ["Matrix factorization", "r̂=p_u·q_i"]
    ]}
  ],

  appendix: [
    { t: "搜索引擎四步", d: "Crawl → Index → Process query → Return ranked results." },
    { t: "SEM 的构成", d: "SEM = SEO（organic）+ PPC（paid）；SEO 争自然排名，PPC 买付费位。" },
    { t: "SEO 两翼", d: "On-page：HTML、内容、结构；Off-page：外链、社交、数字 PR。" },
    { t: "选词四问", d: "Search volume、Competition、Propensity to convert、Value per lead。" },
    { t: "E-E-A-T", d: "Experience、Expertise、Authoritativeness、Trustworthiness。" },
    { t: "拍卖四型", d: "English ≈ second-price；Dutch ≈ first-price；二价 truthful bidding 是优势策略；一价要 bid shading。" },
    { t: "GSP 排名", d: "\\( \\text{Ad Rank}=\\text{Bid}\\times\\text{Quality Score} \\)；按 Ad Rank 排，不是按出价排。" },
    { t: "GSP 扣费", d: "\\( \\mathrm{CPC}_k=\\dfrac{\\text{next Ad Rank}}{\\text{own QS}}+\\$0.01 \\)；最后一名用 threshold。" },
    { t: "Quality Score", d: "关键词相关性、广告文案相关性、落地页相关性、预期 CTR。" },
    { t: "Target CPA", d: "\\( \\text{bid}=\\mathrm{pCVR}\\times\\text{target CPA} \\)；例 \\(0.02\\times50=\\$1.00\\)。" },
    { t: "展示广告五格式", d: "Banner、Floating、Pop-up、Interstitial、Map。" },
    { t: "展示广告买卖", d: "Direct buying vs RTB；DSP 买方、SSP 卖方、Ad Exchange 撮合、Ad Network 聚合、DMP 数据。" },
    { t: "四种付费模式", d: "CPT、CPM、CPC、CPA；越往下，风险越从广告主转向发布商。" },
    { t: "邮件营销", d: "Promotional / Newsletter / Triggered；看 open rate、CTR、bounce（hard/soft）、unsubscribe；A/B 测主题行。" },
    { t: "社交三媒体", d: "Paid / Owned / Earned；News Feed 按相关性排序；Facebook Pixel 追踪并重定向。" },
    { t: "UX 一句话", d: "Usefulness = Utility + Usability；四维：Accessibility、Usability、Findability、Credibility；重要内容 above the fold；响应式三件套：flexible grid、media queries、flexible images。" }
  ],

  plan: [
    {
      when: "T−48h · 上午",
      title: "Web Analytics：先拿满这块的计算",
      todo: [
        "背 6 个计算动作：合并率、平均、弹跳、相对提升、漏斗、A/B 增量",
        "做 Web Analytics 自测 12 题；错题看“错因标签”",
        "把 Q13–Q15 遮住答案重算一遍，要求 2 次无提示正确"
      ]
    },
    {
      when: "T−48h · 下午",
      title: "Platform Economy：先判断题型，再动笔",
      todo: [
        "背平台三条件、管道 vs 平台、同侧/跨侧、正/负网络效应",
        "背三种冷启动策略 + 赢家通吃三条件 + envelopment 应对",
        "做平台经济自测 18 题；计算题只做 Metcalfe、联立、收费三类"
      ]
    },
    {
      when: "T−48h · 晚上",
      title: "Recommendation：四个填空模板",
      todo: [
        "背 TF-IDF、余弦、User-CF、Item-CF 四条公式",
        "做 Q27–Q29，重点练“分母取绝对值”和“先减均值”",
        "选择题过一遍三种方法的优缺点与冷启动"
      ]
    },
    {
      when: "T−24h · 上午",
      title: "第一次模拟考场",
      todo: [
        "30 分钟做 20 题模拟卷，不查资料",
        "对答案，按模块统计：概念错 / 公式错 / 分母错 / 单位错",
        "只复习错题，不做新题"
      ]
    },
    {
      when: "T−24h · 下午",
      title: "补漏 + 第二次模拟",
      todo: [
        "打开“今日复习”，把 due 的题清完",
        "再做一套模拟卷，目标：计算题全对",
        "把“一页纸公式”打印或截图，考前只看这张"
      ]
    },
    {
      when: "考前 2 小时",
      title: "只做三件事",
      todo: [
        "看一页纸公式，不推导",
        "看错因标签：分母、绝对值、减均值、wedge、固定成本",
        "检查计算器（非图形）和文具；提前到考场"
      ]
    }
  ]
};
