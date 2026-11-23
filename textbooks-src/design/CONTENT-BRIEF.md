# 内容情报 v2（已核对真实课件，2026-27 Fall）

> 上一版基于公开 syllabus 推断，本版基于仓库里**实际课件**。以本版为准。
> 抽取文本在 `courses/_extract/<课程>/`，文件名 = 原文件名 + `.txt`。

---

# 一、ISOM 3210 — Information Systems Analysis and Design

**教师**：Xiaojun Zhang（lecture）、Chris S H Tse（lab）。2026-27 Fall。
**考核**（Lab 1 第 6 页原文）：Online Learning & Exercises 10% / In-Class Assessment 10% / **Midterm 20%** / **Final 25%（non-cumulative）** / Team Project 15% + 20%。
**教材**：Dennis/Wixom/Tegarden *Systems Analysis and Design: An OO Approach with UML* 6e；Ambler & Menzil（A-M_Ch5/7/8/9/10 是课后阅读）。

## 章 → 课件文件 映射（章序即讲授顺序）

| 章 | 标题 | 主要课件文件 |
|---|---|---|
| 1 | 课程导论与项目启动：SDLC、商业分析师、可行性、System Request | `9-1-2026_students`, `ISOM3210 Project Description`, `Lab 1` |
| 2 | 需求分析：功能需求 vs 非功能需求 | `3-1_Requirement analysis_online`, `9-10-2026_students`, `s01_Functional and nonfunctional requirements`, `CHMS_case description (Functional and Non-Functional)` |
| 3 | UML 与用例建模入门：actor、用例图 | `4-1 Intro to UML and Use Case Modeling`, `s02a_Actor and use case diagram` |
| 4 | 基本用例与条件流（base use case / alternative / exception flow） | `4-2 Base Use Case`, `4-3 Conditional Flows`, `s02b_Base Use Case`, `s03_Elaborated use case_conditonal flows`, `s03_UC004 Base Use Case description`, `UC001.html`, `UC002.html` |
| 5 | 扩展用例与包含用例（EUC / IUC） | `5-1 Extending Use Case`, `5-2 Included Use Case`, `s04a_Extending use case`, `s04b_Included use case` |
| 6 | 类图 I：类、对象、属性、方法、可见性 | `8-1 Class Diagram (Overview)`, `8-2 Class Diagram (Attributes and Methods)` |
| 7 | 类图 II：关联、多重性、泛化、聚合/组合 | `8-3 Class Diagram (Relationships)` |
| 8 | 从叙述开发类图：四条规则与识别方法 | `9-1 Develop Class Diagram (Rules)`, `9-2 Develop Class Diagram (Classes Attributes and Methods)`, `9-3 Develop Class Diagram (Relationships)`, `9-2 campus housing system description` |
| 9 | 顺序图：从用例到对象交互 | `10-1 Sequence Diagram (Introduction)`, `10-2 Sequence Diagram (Development)`, `10-3 Sequence diagram (Highlights)`, `s06_Sequence Diagram`, `10-2 Description of UC-004 check in to use facilities` |
| 10 | 行为状态机 BSM：状态、事件、转移、守卫条件 | `11-1 BSM (Introduction)`, `11-2 BSM (Key Concepts)`, `The DAH system scenario-BSM -student` |
| 11 | 综合：模型一致性、跨图推导、大题拆解 | `Dr Chris exercise` + `_suggested solutions`, `Lab 8 - The DAH system scenario`, `10-15-2026_suggested solutions`, `10-29-2026_suggested solutions` |

## 题库来源（务必拿来当习题）
- `Online Exercise Answers_*` 共 7 份：涵盖功能/非功能需求、用例图+基本用例+条件流、EUC/IUC、类图（Campus Housing、Clinic Appointment）、顺序图、BSM。
- `Lab 5`、`Lab 6-7`：从叙述识别类图组件的练习 + 讨论稿。
- `10-15-2026_suggested solutions`、`10-22`、`10-29`、`10-31-2025`：课堂练习的标准答案，最能反映老师要的"标准写法"。

## 强调
- 这门课**全部是 UML 画图题**，考试就是"给一段叙述 → 画出图 → 说清为什么"。
- 老师的判分偏好藏在 `*_suggested solutions.pdf` 里：注意命名规范（UC-100/UC-200 编号）、格式（表格化的详细用例）、多重性标注位置。
- Lab 2/3/4 是 **AI 辅助的需求分析 / user story**（新东西），可以在第 2 章提一句，不要展开。
- 案例主线是 **CHMS（会所管理系统）** 和 **DAH / Dr Chris**，全书应该一直用同一个案例串下去，读者才有代入感。

---

# 二、ISOM 3310 — e-Business Management and Web Analytics

**教师**：Wangsheng Zhu（2026 Fall）。TA: IEONG Chao。
**教材**：Stokes *eMarketing* 7e（免费开放）；Gupta & Davin *Marketing Reading: Digital Marketing*（HBS 2019）。

## ⚠️ 考核结构（与旧版完全不同，本版为官方原文）
| 项目 | 占比 |
|---|---|
| Individual Assignment 1（GA4 认证） | 5% |
| Individual Assignment 2（观影报告 ≤5 页） | 5% |
| Group Project（为香港 NGO 做 SEM 策略，SEO + PPC 实操） | 25% |
| **Digital marketing exam** | **20%** |
| **Web analytics and platform economy exam** | **25%** |
| **Recommendation system exam** | **15%** |
| Participation（至少出席 2 场组报告） | 5% |

三场考试**全部闭卷、无设备**。补考会加 essay。
`ISOM3310_Practice_Final_Exam.pdf` = **官方样卷**（29 题，含答案），是我见过最直接的应试证据，必须大量吸收。

## 章 → 课件文件 映射（三大部分对应三场考试）

**Part 0 导读**：三场考试地图、公式总表、怎么用这本书。

**Part I · 数字营销（对应 20% 那场）**
| 章 | 标题 | 课件 |
|---|---|---|
| 1 | 电商基础：价值创造与商业模式 | `1_EBusiness_Fnudamentals`（Class 1） |
| 2 | SEM 概念：搜索引擎营销全景 | `2_SEM_Concepts_updated`（Class 2） |
| 3 | SEO：自然搜索优化 | `3_SEO_updated`（Class 3） |
| 4 | Campaign Management：账户结构与投放管理 | `4_CampaignMgmt`（Class 4） |
| 5 | 拍卖理论：搜索广告如何定价 | `5_Auction_Theory_updated`（Class 5） |
| 6 | AI 时代的 SEM | `6_SEM_AI_Era_updated`（Class 6） |
| 7 | 展示广告与程序化 | `7_DigitalMarketing_DisplayAdvertising`（Class 7） |
| 8 | 邮件与社交媒体营销 | `8_Email_and_Social_Media_Marketing`（Class 8） |
| 9 | 网页设计与用户体验 | `9_WebDesign_and_UserExperience`（Class 9） |

**Part II · Web Analytics 与平台经济（25%）**
| 章 | 标题 | 课件 |
|---|---|---|
| 10 | Web Analytics：数据采集、KPI、漏斗、A/B 测试 | `10_WebAnalytics_updated`（Class 7 标号，实为第 10 讲） |
| 11 | 平台经济：网络效应、鸡生蛋问题、补贴与盈利 | `11_Platform_Economy`（Class 11） |

**Part III · 推荐系统（15%）**
| 章 | 标题 | 课件 |
|---|---|---|
| 12 | 推荐系统：协同过滤、TF-IDF、冷启动 | `12_Recommendation_Systems_updated_final`（Class 12） |

**收网**：术语总表、考前速查。

## 强调（这是全书的价值所在）
1. **Part A 全是四选一情景题**：给一个小场景，问"最合适的方法/指标/解释"。不是背定义，是**选对工具**。
2. **Part B 全是计算题**，样卷给了 6 道典型：CTR/转化率对比、访客识别与跳出率、A/B 测试提升（绝对 vs 相对）、网络价值 V(n)=n(n−1)/2、跨边网络效应联立方程、平台接入费与利润。
3. 每个计算题都要**把公式写出来再代数**，并解释经济含义（例："Diana 相似度为负但评分低于均值，负负得正反而抬高预测"）。
4. 必须覆盖：server-based tracking vs page tagging 的优劣、cookie 跨设备识别失败、objective→goal→KPI 三层、funnel analysis、click density/heatmap、A/B vs multivariate、平台 vs 管道、同边/跨边网络效应（正负）、鸡生蛋三策略（seeding / big-bang / piggyback）、winner-takes-all 条件、TF-IDF、cosine similarity、user-based vs item-based CF、Pearson 相关、k 值选择、混合推荐。
5. **公式务必全**：CTR、CVR、CPC、CPA、CPM、ROAS、ROI、AOV、CAC、LTV、CLV、回收期、churn、bounce rate、ad rank、TF-IDF、cosine、V(n)、Pearson、预测评分公式（user-based 与 item-based 两套）。

---

# 三、ISOM 4030 — Deep Learning for Business Applications

**教师**：Dr. Jia JIA。2026 Fall。先修 ISOM 3360 + 微积分/线代 + 概率统计。
**教材**：不指定单一教材；参考 Nielsen《Neural Networks and Deep Learning》、*Dive into Deep Learning*、Prince《Understanding Deep Learning》。
**工具**：Python + Google Colab（Lab 用 TensorFlow）。

## 考核（官方原文）
| 项目 | 占比 |
|---|---|
| Lab submissions | 10% |
| Assignment 1 / 2 / 3 | 15% × 3 |
| **Final exam — Concepts** | **25%** |
| **Final exam — Applications** | **20%** |

考试分两卷：**Concepts**（概念/推导/计算）+ **Applications**（商业问题该用什么架构/损失/指标）。

## 章 → Topic 映射（13 讲，章序照抄）
| 章 | 标题 | 课件 |
|---|---|---|
| 1 | 课程导论：深度学习全景与商业地图 | `Topic 1 - Course Introduction` |
| 2 | 深度学习基础 | `Topic 2 - Deep Learning Basics` |
| 3 | 损失函数与梯度下降 | `Topic 3 - Loss Function & Gradient Descent` |
| 4 | 分类 | `Topic 4 - Classification` |
| 5 | 模型泛化 | `Topic 5 - Model Generalization` |
| 6 | 前馈网络 I | `Topic 6 - Feedforward Networks I` |
| 7 | 前馈网络 II | `Topic 7 - Feedforward Networks II` |
| 8 | 卷积网络 I | `Topic 8 - Convolutional Networks I` |
| 9 | 卷积网络 II | `Topic 9 - Convolutional Networks II` |
| 10 | RNN 与语言模型 | `Topic 10 - RNNs & LM` |
| 11 | 门控 RNN 与双向多层序列模型 | `Topic 11 Gated RNNs & Bidirectional Multi-layer Sequence Models` |
| 12 | 机器翻译、Seq2Seq 与注意力 | `Topic 12 - Machine Translation, Seq2Seq, & Attention` |
| 13 | Transformer | `Topic 13 - Transformers` |

补充：`Optional - Optimization Algorithms.pdf`（优化器细节）。

## 题库来源（高价值）
- **老师亲自出的 72 道复习题**，已抽出为：`_extract/ISOM4030/{Feedforward Networks, Convolutional Networks I, Convolutional Networks II, Language Modeling & RNNs} Review Questions.txt` 等。每题带选项、正确答案、解析。**必须大量改编进各章自测**。
- Lab notebooks（`lab0X_ans.ipynb`）反映实操重点：梯度下降、TensorFlow、CNN、RNN、模型调优。可从中提取"代码背后的概念"作为案例框。

## 强调
- 概念题爱考"**为什么**"：为什么需要非线性激活、为什么全批量梯度下降不可行、深度 vs 宽度、鞍点、Adam 为什么有效、dropout 为什么能正则化。
- 计算题爱考：卷积输出尺寸、参数量、感受野、softmax、交叉熵、attention 形状、困惑度。
- Applications 卷爱考"选型"：给一个商业问题（情感分析/信用评分/机器翻译/文生图/摘要），问用什么架构、损失、指标。
- 全书要用**同一个商业故事**串起来（例如一家零售/金融公司逐步引入模型），别写成论文综述。

---

# 四、通用写作要求（三本都适用）

1. **案例贯穿**：3210 用 CHMS + DAH；3310 用一家香港网店/NGO；4030 用一家公司的 AI 落地历程。每章都回到主线。
2. **术语**：英文原词必须出现，第一次出现给中文。术语卡写"人话"，不抄词典。
3. **三层**：大意（先给全局位置 + 一个直觉比喻）→ 深挖（机制/公式/图/表）→ 应试（考法 + 陷阱 + 模板）。
4. **图比字重要**：能用图说的不写三段话。每章至少 1 个可视化。
5. **不要编造**：课件里没有的，宁可写少。数字、比例、公式要以课件为准。
