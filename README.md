# Courses — HKUST 在读课程课件归档

本仓库收录 HKUST Canvas（canvas.ust.hk）当前在读六门课程的教学课件，按课程分目录存放。

| 课程目录 | 课程名称 | 文件数 | 大小 |
|---|---|---|---|
| [ISOM3210](./ISOM3210) | ISOM3210 (L1-L3) - Information Systems Analysis and Design | 90 | 69.5 MB |
| [ISOM3310](./ISOM3310) | ISOM3310 (L1) - e-Business Management and Web Analytics | 21 | 76.0 MB |
| [ISOM4030](./ISOM4030) | ISOM4030 (L1) - Deep Learning for Business Applications | 74 | 124.9 MB |
| [ISOM4040](./ISOM4040) | ISOM4040 (L1) - Digital Strategy and Transformation | 43 | 35.3 MB |
| [MGMT2130](./MGMT2130) | MGMT2130 (L01-L04) - Business Ethics and Social Responsibility | 40 | 39.3 MB |
| [SOSC1859](./SOSC1859) | SOSC1859 (L1) - Exploring Society | 40 | 58.1 MB |
| **合计** | | **308** | **403.1 MB** |

## 课程信息归档（2026-11-27 新增）

除课件文件外，每门课的 Canvas 公告、通知与讨论区也已归档为 Markdown，可离线查阅：

| 课程 | 公告与通知 | 讨论区 | 课程页面存档 |
|---|---|---|---|
| ISOM3210 | [公告与通知](./ISOM3210/公告与通知.md) · 33 条 | — | [课程页面存档](./ISOM3210/课程页面存档.md) · 32 页 |
| ISOM3310 | [公告与通知](./ISOM3310/公告与通知.md) · 17 条 | — | [课程页面存档](./ISOM3310/课程页面存档.md) · 20 页 |
| ISOM4030 | [公告与通知](./ISOM4030/公告与通知.md) · 6 条 | — | [课程页面存档](./ISOM4030/课程页面存档.md) · 3 页 |
| ISOM4040 | [公告与通知](./ISOM4040/公告与通知.md) · 27 条 | — | [课程页面存档](./ISOM4040/课程页面存档.md) · 4 页 |
| MGMT2130 | [公告与通知](./MGMT2130/公告与通知.md) · 9 条 | [讨论区](./MGMT2130/讨论区.md) · 9 主题 | — |
| SOSC1859 | [公告与通知](./SOSC1859/公告与通知.md) · 7 条 | — | — |


## 复习教材（2026-11-23 新增）

依据本仓库课件整理的两套复习教材，共 12 本单文件 HTML（零外部依赖，可离线打开）：

| 课程 | 交互版 | 逐页精读本 |
|---|---|---|
| ISOM3210 | [isom3210.html](./docs/isom3210.html) | [isom3210-detail.html](./docs/isom3210-detail.html) · 212 页 |
| ISOM3310 | [isom3310.html](./docs/isom3310.html) | [isom3310-detail.html](./docs/isom3310-detail.html) · 439 页 |
| ISOM4030 | [isom4030.html](./docs/isom4030.html) | [isom4030-detail.html](./docs/isom4030-detail.html) · 513 页 |
| ISOM4040 | [isom4040.html](./docs/isom4040.html) | [isom4040-detail.html](./docs/isom4040-detail.html) · 456 页 |
| MGMT2130 | [mgmt2130.html](./docs/mgmt2130.html) | [mgmt2130-detail.html](./docs/mgmt2130-detail.html) · 273 页 |
| SOSC1859 | [sosc1859.html](./docs/sosc1859.html) | [sosc1859-detail.html](./docs/sosc1859-detail.html) · 459 页 |

入口页：[docs/index.html](./docs/index.html)　｜　说明：[docs/README.md](./docs/README.md)　｜　可编辑源码：[textbooks-src/](./textbooks-src)

## 目录结构

```
courses/
├── ISOM3210/
├── ISOM3310/
├── ISOM4030/
├── ISOM4040/
├── MGMT2130/
├── SOSC1859/
├── docs/            # 复习教材（GitHub Pages 站点）
├── textbooks-src/   # 教材的分章源码与构建脚本
└── README.md
```

每个课程目录内的 `课件清单.md` 列出了模块、课件名与本地文件名的对应关系；`公告与通知.md`、`讨论区.md`、`课程页面存档.md` 保存 Canvas 上的文字信息。

## 内容说明

- 课件均通过 Canvas 课程 Modules 中挂载的 File 附件逐一下载，并按内容哈希去重。
- ISOM3210、ISOM4030 沿用 2026-11-10 已完成的下载结果；ISOM3310、ISOM4040、MGMT2130、SOSC1859 于 2026-11-13 下载。
- SOSC1859 课程未配置 Modules，改由课程 Files 目录下载，其中同名同内容的 `140 seating plan.xlsx` 已去重。
- 文件名保留教师的原始命名，仅去掉浏览器重复下载产生的 ` (1)`、` (2)` 后缀。
- 2026-11-19 增量归档：对照 2026-11-13 基线，仅补录此后新上传或更新的 13 个课件，已归档的旧文件不重复下载。
- 2026-11-27 增量归档：对照 2026-11-19 基线补录 16 个新增/更新课件，并首次归档全部课程的公告、通知、讨论区与课程页面文字。
- `ISOM4030/translator_seq2seq.weights.h5`（约 383 MB）超过 GitHub 单文件 100 MB 限制，未纳入仓库。

## 备注

- 本仓库用于个人学习与复习归档，当前为公开仓库（GitHub Pages 复习教材依赖公开访问）。
- 课件版权归 HKUST 及各课程教师所有，请勿对外分发。
