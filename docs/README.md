# 教材（Textbooks）

依据本仓库六门课的 Canvas 课件整理的两套复习教材，共 12 本，全部为单文件 HTML，零外部依赖，可离线双击打开。

## 两套书的分工

| | A · 交互式统领教材 | B · 逐页精读本 |
|---|---|---|
| 用途 | 先建框架、考前一周快速过 | 逐页抠细节、写作业、听不懂某几页 |
| 结构 | 每章三层：大意 / 深挖 / 应试，顶部可切 | 课件每页对应一块，左上角是原页页码 |
| 每块内容 | 直觉框、公式、考点、陷阱、自测 | 这页在说什么 / 说白了 / PPT 没写出来的 |
| 篇幅 | 每本 4–6 万字 | 每本 212–513 页，10–25 万字 |

## 文件

| 课程 | 交互动统领版 | 逐页精读本 |
|---|---|---|
| ISOM 3210 信息系统分析与设计 | [isom3210.html](./isom3210.html) | [isom3210-detail.html](./isom3210-detail.html) · 212 页 |
| ISOM 3310 电商管理与网络分析 | [isom3310.html](./isom3310.html) | [isom3310-detail.html](./isom3310-detail.html) · 439 页 |
| ISOM 4030 商业深度学习应用 | [isom4030.html](./isom4030.html) | [isom4030-detail.html](./isom4030-detail.html) · 513 页 |
| ISOM 4040 数字战略与转型 | [isom4040.html](./isom4040.html) | [isom4040-detail.html](./isom4040-detail.html) · 456 页 |
| MGMT 2130 商业伦理与社会责任 | [mgmt2130.html](./mgmt2130.html) | [mgmt2130-detail.html](./mgmt2130-detail.html) · 273 页 |
| SOSC 1859 探索社会 | [sosc1859.html](./sosc1859.html) | [sosc1859-detail.html](./sosc1859-detail.html) · 459 页 |

入口页：[index.html](./index.html)

## 依据的课件

| 课程 | 考核结构（据 syllabus 原文） |
|---|---|
| ISOM 3210 | Midterm 20% / Final 25% / Team Project 35% / 平时 20%；以 UML 画图题为主 |
| ISOM 3310 | 三场闭卷：Digital Marketing 20% / Web Analytics + Platform Economy 25% / Recommendation System 15% |
| ISOM 4030 | Labs 10% / Assignments 45% / Final Concepts 25% + Applications 20% |
| ISOM 4040 | Final 40%（闭卷 MCQ + 简答）/ 三轮模拟 30% / 参与与互评 30% |
| MGMT 2130 | 课堂参与 40% / Insight Quiz 29% / 团队项目 21% / 问卷 10% |
| SOSC 1859 | Quiz 1 25% / Quiz 2 25% / Exam 40% / 参与 10% |

精读本的页数与课件页一一对应：ISOM 4030 覆盖 Topic 1–15（含 2026-11-19 新增的 LLM 两讲），ISOM 4040 覆盖 Session 1–22 与 AI Frontier，SOSC 1859 覆盖 Topic 1–10。

## 可编辑源码

`../textbooks-src/` 下有分章源文件和构建脚本：

```
textbooks-src/
├── parts/<课程>/p*.html     # 每章一个片段
└── design/
    ├── kit.html             # 共享设计系统（CSS + JS）
    ├── trackb-template.html # 精读本外壳
    ├── build_trackb.py      # 拼装脚本
    └── *.md                 # 写作规范与内容情报
```

课件更新后，改对应的 `p*.html`，再跑：

```bash
python3 design/build_trackb.py            # 全部重建
python3 design/build_trackb.py isom4030   # 只重建一门
```

## 说明

- 教材依据课件重写，用于复习；若与课堂讲授或最新公告冲突，以课堂为准。
- 纯图片页（文字层抽不出内容）在精读本里标为「原页为图片」，并给出按上下文推断的说明，不冒充课件原文。
- 本仓库为私有，教材仅供个人复习使用。
