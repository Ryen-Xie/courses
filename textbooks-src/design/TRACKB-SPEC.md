# 逐页精读本 · 写作规范（TRACKB-SPEC）

你要写的不是"又一本提纲"，而是**把课件一页一页讲透的书**。
读者：上课听过但没记笔记、现在想彻底搞懂、并且要考试的人。

## 0. 三条铁律

1. **一页 PPT = 一个 `.slide` 块。** 不许合并、不许跳过。讲义里每个 `<<<page N>>>` 都要有一个对应块。
2. **语言必须说人话。** 像助教坐你旁边讲，不要像教科书。
   - ✅ "这页其实在回答一个问题：为什么模型越深越难训？"
   - ❌ "综上所述，深度神经网络的训练困难主要源于梯度传播过程中的衰减现象。"
   - 多用：说白了、你想想、注意这里、这一步的意思是、换句话说、打个比方
   - 每段不超过 4 行；宁可多分段
3. **课件没写的，你来补。** 这是这本书最大的价值。PPT 上只有一行字的，你要讲出它背后的一整段；PPT 跳过的推导、例子、背景、常见误解，都补上。

## 1. 文件形态

- 只写**片段**，不要 `<!DOCTYPE>`、`<html>`、`<head>`、`<style>`、`<script>`。
- 文件名由任务指定，例如 `_build/isom4030/p1.html`。
- 片段 = 若干 `<section class="chapter">…</section>` 首尾相接。

## 2. 章（一章 = 一讲）

```html
<section class="chapter" id="ch14" data-title="14 · 大语言模型 I：预训练与任务适配">
  <div class="ch-head">
    <div class="ch-kicker">Topic 14 · 原 PPT 22 页</div>
    <h2>大语言模型 I：预训练与任务适配<span class="en">Large Language Models I: Pretraining &amp; Task Adaptation</span></h2>
    <p class="ch-lead">这一讲把"预训练 + 微调"这套范式讲清楚：为什么先在海量文本上训一个通用模型，再拿小数据去改它，能比直接训任务模型效果更好。</p>
  </div>

  <!-- 逐页 slide 块 -->

  <div class="recap">
    <h3>这一讲记住这几条</h3>
    <ol>
      <li>……</li>
    </ol>
  </div>

  <div class="quiz" data-quiz="ch14">
    <div class="quiz-head"><span>本讲自测</span><span class="quiz-score">0 / 0</span></div>
    <!-- 5~8 题 -->
  </div>
</section>
```

- `id` 用 `ch<讲号>`；`data-title` 会被用来生成侧栏，写成 `"14 · 标题"` 这种形式。
- `ch-kicker` 里写清"原 PPT 共 N 页"，让读者有预期。

## 3. 每一页长这样

```html
<div class="slide" id="s14-1">
  <div class="slide-hd">
    <span class="sno">P1</span>
    <span class="stitle">预训练 / 微调 两步走</span>
    <span class="smeta">原 PPT 第 1 页</span>
  </div>
  <div class="slide-body">
    <p class="says"><b>这页在说什么：</b>一句话把这一页的目的点破。</p>
    <p>展开讲两到四段。可以用列表把页面上的项目符号展开成"为什么"。</p>
    <p class="plain"><b>说白了</b>用一句大白话重讲一遍。</p>
    <div class="anno"><b>PPT 没写出来的</b>补背景、补推导、补例子、补常见误解。这段至少占一半页面的篇幅。</div>
    <div class="box pitfall"><div class="box-title">✕ 易错</div><p>……</p></div>
  </div>
</div>
```

字段要求：
- `sno`：`P1`、`P2`……**必须对应原 PPT 页码**（讲义里的 `<<<page N>>>`）。
- `stitle`：优先用原 PPT 的标题；原页只有图没有标题的，你自己起一个准确的。
- `says`：**必填**，一句话。
- `plain`：**至少 60% 的页要有**。
- `anno`：**至少 60% 的页要有**，且要真的写出"课件省略的东西"。
- 图片页 / 只有大字的过渡页：用 `<div class="imgonly">原页为图片，文字信息有限；按上下文推断这页在强调……</div>`，但仍要写 `says` 和 `anno`，不要留空。

## 4. 可用组件（全部来自 kit + 精读本模板）

| 用途 | 写法 |
|---|---|
| 直觉 | `<div class="box intuition"><div class="box-title">◆ 直觉</div><p>…</p></div>` |
| 易错 | `<div class="box pitfall"><div class="box-title">✕ 易错</div><p>…</p></div>` |
| 考点 | `<div class="box exam"><div class="box-title">★ 如果考</div><p>…</p></div>` |
| 案例 | `<div class="box case"><div class="box-title">▣ 例子</div><p>…</p></div>` |
| 公式 | `<div class="box formula"><div class="box-title">ƒ 公式</div><p>…</p></div>` |
| 记住 | `<div class="box win"><div class="box-title">✓ 记住</div><p>…</p></div>` |
| 表格 | `<div class="table-wrap"><table>…</table></div>` |
| 折叠 | `<details class="acc"><summary>问题</summary><div class="acc-body"><p>…</p></div></details>` |
| 行内术语 | `<span class="term" data-def="中文释义">English</span>` |
| 图注 | `<figure class="fig"><svg…></svg><figcaption>…</figcaption></figure>` |

题目写法：

```html
<div class="q" data-a="B">
  <p class="qtext"><span class="qn">Q1</span>题干……</p>
  <button class="opt" data-opt="A"><span class="k">A</span>……</button>
  <button class="opt" data-opt="B"><span class="k">B</span>……</button>
  <button class="opt" data-opt="C"><span class="k">C</span>……</button>
  <button class="opt" data-opt="D"><span class="k">D</span>……</button>
  <div class="explain"><b>B。</b>解析……</div>
</div>
```

## 5. 不要做的事

- ❌ 不要写 `<style>`、`<script>`、`<html>`、`<body>`
- ❌ 不要用外部图片 / CDN / iframe
- ❌ 不要自己加 CSS 类（模板里没有的 class 不会生效）
- ❌ 不要把三页并成一页
- ❌ 不要写"本章介绍了……"这种空话开头，直接讲内容
- ❌ 不要用"综上所述 / 由此可见 / 笔者 / 本文"

## 6. 交付前自检

```bash
python3 - <<'PY'
import re,sys
p="你要写的文件"
s=open(p,encoding="utf-8").read()
print("汉字", len(re.findall(r"[\u4e00-\u9fff]", s)))
print("章", s.count('<section class="chapter"'), "页", s.count('class="slide"'))
print("anno", s.count('class="anno"'), "plain", s.count('class="plain"'), "题", s.count('class="q" data-a='))
print("禁用标签", any(t in s for t in ["<html","<body","<style","<script","<!DOCTYPE"]))
print("未闭合 section", s.count("<section")-s.count("</section>"))
PY
```

要求：`页` 数 ≈ 本部分讲义的总页数；`anno` 和 `plain` 各 ≥ 页数 × 0.5；禁用标签为 False；未闭合 section 为 0。
