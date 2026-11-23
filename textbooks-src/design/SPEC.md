# 教材编写规格书（SPEC）

你要为一门 HKUST ISOM 课程写**一部单文件交互式 HTML 教材**。
读者：一个准备期末考试的本科生。他要的不是论文，是**看懂 + 记住 + 会做题**。

## 0. 三条铁律

1. **单文件、零外部依赖。** 不许有 CDN、Google Fonts、外部图片、import。双击即可离线打开。图形全部用 Canvas / inline SVG / CSS 画。
2. **中文讲解为主，英文术语为骨。** 所有专业名词第一次出现必须同时给英文原词；正文用中文写透，不要翻译腔。
3. **三层递进不可省。** 每章必须是：`大意`（先建立直觉和全局位置）→ `深挖`（拆机制、给公式、给图）→ `应试`（考法、陷阱、模板）。

## 1. 复用设计系统（必须照做）

先读 `courses/_design/kit.html`。你要**原封不动**复制其中的：

- `<style id="kit-style"> ... </style>` 整块
- `<script id="kit-js"> ... </script>` 整块

然后把课程主题色覆盖写在 kit-style **之后**的第二个 `<style>` 里：

```html
<style>
:root{ --accent:#...; --accent-soft:#...; --accent-2:#...; }
[data-theme="dark"]{ --accent:#...; --accent-soft:#...; --accent-2:#...; }
</style>
```

配色：
- ISOM 3210 → 靛蓝/钢蓝：`--accent:#3f51b5; --accent-soft:#eceefb; --accent-2:#00897b`
- ISOM 3310 → 青绿/翠：`--accent:#0f766e; --accent-soft:#e6f4f1; --accent-2:#f59e0b`
- ISOM 4030 → 紫/品红：`--accent:#7c3aed; --accent-soft:#f3ecfe; --accent-2:#ec4899`

暗色模式对应给淡一点的同色系（参考 kit 里 dark 变量写法）。

## 2. 页面骨架（必须一致）

```html
<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-mode="standard" data-course="isom3210">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>...</title>
  <style id="kit-style">…照抄…</style>
  <style>…主题色覆盖…</style>
</head>
<body>
<div class="scrim" data-scrim></div>
<div class="app">
  <aside class="sidebar" id="sidebar">
    <div class="brand">
      <div class="brand-mark">3210</div>
      <div class="brand-txt"><b>课程中文名</b><span>English Name</span></div>
    </div>
    <nav class="nav" id="nav">
      <div class="nav-group">
        <p>第 0 站 · 导航</p>
        <a href="#overview"><i class="dot"></i>这本书怎么用<i class="tick">✓</i></a>
        <a href="#exammap"><i class="dot"></i>考点地图<i class="tick">✓</i></a>
      </div>
      <div class="nav-group">
        <p>正课</p>
        <a href="#ch1"><i class="dot"></i>01 …<i class="tick">✓</i></a>
        …
      </div>
      <div class="nav-group">
        <p>收网</p>
        <a href="#glossary"><i class="dot"></i>术语总表<i class="tick">✓</i></a>
        <a href="#cheatsheet"><i class="dot"></i>考前速查<i class="tick">✓</i></a>
      </div>
    </nav>
  </aside>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn hamburger" data-nav-toggle aria-label="目录">☰</button>
      <div class="mode-switch" role="group" aria-label="阅读层级">
        <button data-mode-btn="outline" aria-pressed="false">大意</button>
        <button data-mode-btn="standard" aria-pressed="true">标准</button>
        <button data-mode-btn="full" aria-pressed="false">全解</button>
      </div>
      <div class="progress-wrap">
        <span data-progress-label>0%</span>
        <div class="progress-bar"><i data-progress-bar></i></div>
        <button class="icon-btn" data-theme-toggle aria-label="切换主题">◐</button>
      </div>
    </header>
    <main class="content" id="content">
       … 全部内容 …
    </main>
  </div>
</div>
<button class="top-link" data-top>↑</button>
<script id="kit-js">…照抄…</script>
</body>
</html>
```

`data-course` 必须正确，它是 localStorage 命名空间。

## 3. 章节模板（每章照这个结构）

```html
<section class="chapter" id="ch3" data-title="需求获取">
  <h2 class="ch-title"><span class="ch-num">03</span>需求获取 <span class="ch-en">Requirements Determination</span></h2>
  <p class="ch-lead">一句话点出这一章在整个体系里的位置，以及它为什么难。</p>

  <div class="layer l1">
    <div class="layer-tag">大意 · Big picture</div>
    <!-- 400~700 字。先讲"解决什么问题"，再讲"这一章有哪几个部件"，最后一句指路 -->
    <div class="box intuition">…</div>
    <p class="layer-hint">↓ 机制与细节，点顶部 <b>标准 / 全解</b>。</p>
  </div>

  <div class="layer l2">
    <div class="layer-tag">深挖 · Deep dive</div>
    <!-- 1200~2200 字。分 h3 小节。必须有：机制解释、公式/规则、术语卡、对照表、至少 1 个交互 widget、至少 1 个 acc 折叠 -->
  </div>

  <div class="layer l3">
    <div class="layer-tag">应试 · Exam</div>
    <!-- 400~700 字。考点 box + 陷阱 box + 1~3 道 quiz + 答题模板 -->
  </div>
</section>
```

## 4. 可用组件（全部已在 kit 中定义，直接用 class）

| 组件 | 写法 |
|---|---|
| 直觉框 | `<div class="box intuition"><div class="box-title">◆ 直觉 Intuition</div><p>…</p></div>` |
| 陷阱框 | `class="box pitfall"`，标题 `✕ 易错 Pitfall` |
| 考点框 | `class="box exam"`，标题 `★ 考点 Exam hit` |
| 案例框 | `class="box case"`，标题 `▣ 案例 Case` |
| 公式框 | `class="box formula"`，标题 `ƒ 公式` |
| 结论框 | `class="box win"`，标题 `✓ 记住这个` |
| 行内术语 | `<span class="term" data-def="中文释义">English Term</span>` |
| 术语卡 | `<div class="terms"><div class="termcard"><b>term</b><div class="zh">中文</div><span>解释</span></div>…</div>` |
| 表格 | `<div class="table-wrap"><table>…</table></div>` |
| 折叠 | `<details class="acc"><summary>问题</summary><div class="acc-body"><p>…</p></div></details>` |
| 标签页 | `<div class="tabs" data-tabs><button aria-selected="true" data-tab="a">…</button>…</div><div class="tabpane on" data-pane="a">…</div>` |
| 步骤条 | `<div class="stepper" data-stepper="x"><button aria-pressed="true" data-step="1">…</button></div><div class="readout" data-step-out></div>` |
| 自测 | 见下 |
| 卡片组 | `<div class="deck"><div class="card"><div class="cf">英文<small>点击翻面</small></div><div class="cb">中文解释</div></div></div>` |
| 交互容器 | `<div class="widget"><div class="widget-head"><span class="tag">Sim</span>标题</div><div class="widget-body">… <p class="cap">说明</p></div></div>` |
| 图 | `<figure class="fig"><svg…></svg><figcaption>图注</figcaption></figure>` |

自测题写法（JS 自动绑定，无需自己写逻辑）：

```html
<div class="quiz" data-quiz="ch3-exam">
  <div class="quiz-head"><span>随堂自测</span><span class="quiz-score">0 / 0</span></div>
  <div class="q" data-a="B">
    <p class="qtext"><span class="qn">Q1</span>题干…</p>
    <button class="opt" data-opt="A"><span class="k">A</span>选项</button>
    <button class="opt" data-opt="B"><span class="k">B</span>选项</button>
    <button class="opt" data-opt="C"><span class="k">C</span>选项</button>
    <button class="opt" data-opt="D"><span class="k">D</span>选项</button>
    <div class="explain"><b>B。</b>解析，说清为什么对、其他为什么错。</div>
  </div>
</div>
```

`data-quiz` 必须全篇唯一。

## 5. 交互 widget 要求（这是"生动"的关键）

- 每门课 **≥ 6 个** widget，每个都必须**真的能算/能变**，不是静态图。
- 用 `window.KIT.hidpi(canvas)` 拿高清 ctx；用 `window.KIT.onResize(fn)` 处理缩放；用 `window.KIT.css('--accent')` 取主题色（保证暗色模式可读）。
- 监听 `window.addEventListener('kit:theme', redraw)` 以便切主题时重绘。
- 每个 widget 下方必须有 `<p class="cap">` 说明"你在拖什么、该看出什么规律"。
- 所有自己写的 JS 放在文件末尾**第二个** `<script>`（不要污染 kit 的 script），用 IIFE 包起来，`"use strict"`。

**禁止**：把 canvas 固定像素宽度写死导致移动端溢出；用 `alert()`；依赖全局变量名冲突（一律 IIFE）。

## 6. 质量与篇幅

- 每门课 **9~11 章**，正文中文总量 **≥ 12000 字**（含表格）。
- 每章：`l2` 里至少 3 个 `<h3>` 小节。
- 全文：quiz 题 ≥ 18 道；术语卡 ≥ 30 个；表格 ≥ 8 个；widget ≥ 6 个；`<details class="acc">` ≥ 8 个。
- 术语卡要求：英文原词 + 中文 + 一句"人话"解释（不是词典抄写）。
- 写作风格：像一个很会讲课的助教。多用"你想想""注意这里""这就是为什么"。**不要**写成百科词条。

## 7. 最后两节必须有

**`#glossary` 术语总表**：`<div class="table-wrap">` 三列表格（English / 中文 / 一句话），≥ 45 行，按主题分组用小标题。

**`#cheatsheet` 考前速查**：可打印的一页纸。用 `.summary-grid` + `.checklist` + 表格，把全书公式、模板、判断规则压缩进去。

## 8. 交付

只写一个文件，路径由任务指定。写完后自检：

```bash
python3 - <<'PY'
import re,sys
p="路径"
s=open(p,encoding="utf-8").read()
print("chars",len(s))
for tag in ["kit-style","kit-js"]: print(tag, s.count(tag))
print("sections", s.count('<section class="chapter"'))
print("layers", s.count('class="layer l1"'), s.count('class="layer l2"'), s.count('class="layer l3"'))
print("quiz", s.count('class="quiz"'), "termcards", s.count("termcard"), "widgets", s.count('class="widget"'))
PY
```

并确认：`<section class="chapter"` 数量 == l1 == l2 == l3 数量。
