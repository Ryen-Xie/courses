#!/usr/bin/env python3
"""把分章写好的 HTML 片段拼成单文件「逐页精读本」。

用法：
  python3 _design/build_trackb.py            # 全部课程
  python3 _design/build_trackb.py isom4030   # 只构建一门

片段放在 _build/<course>/p*.html，按文件名排序拼接。
每个片段是若干 <section class="chapter" id="..." data-title="...">…</section>，不含 head/foot。
"""
import re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KIT = ROOT / "_design" / "kit.html"
TPL = ROOT / "_design" / "trackb-template.html"
BUILD = ROOT / "_build"

CONFIG = {
    "isom3210": dict(
        code="3210", course="isom3210",
        title="ISOM 3210 信息系统分析与设计 · 逐页精读本",
        short_zh="信息系统分析与设计", short_en="Systems Analysis and Design · 逐页精读",
        accent="#3f51b5", accent_soft="#eceefb", accent2="#00897b",
        accent_d="#8e9bff", accent_soft_d="#1c1f38", accent2_d="#2dd4bf"),
    "isom3310": dict(
        code="3310", course="isom3310",
        title="ISOM 3310 电商管理与网络分析 · 逐页精读本",
        short_zh="电商管理与网络分析", short_en="e-Business & Web Analytics · 逐页精读",
        accent="#0f766e", accent_soft="#e6f4f1", accent2="#f59e0b",
        accent_d="#2dd4bf", accent_soft_d="#0f2a27", accent2_d="#fbbf24"),
    "isom4030": dict(
        code="4030", course="isom4030",
        title="ISOM 4030 商业深度学习应用 · 逐页精读本",
        short_zh="商业深度学习应用", short_en="Deep Learning for Business · 逐页精读",
        accent="#7c3aed", accent_soft="#f3ecfe", accent2="#ec4899",
        accent_d="#a78bfa", accent_soft_d="#241a3d", accent2_d="#f472b6"),
    "isom4040": dict(
        code="4040", course="isom4040",
        title="ISOM 4040 数字战略与转型 · 逐页精读本",
        short_zh="数字战略与转型", short_en="Digital Strategy & Transformation · 逐页精读",
        accent="#1d4ed8", accent_soft="#e8eeff", accent2="#06b6d4",
        accent_d="#93b4ff", accent_soft_d="#141c33", accent2_d="#22d3ee"),
    "mgmt2130": dict(
        code="2130", course="mgmt2130",
        title="MGMT 2130 商业伦理与社会责任 · 逐页精读本",
        short_zh="商业伦理与社会责任", short_en="Business Ethics & CSR · 逐页精读",
        accent="#9a3412", accent_soft="#fdf0e7", accent2="#ca8a04",
        accent_d="#f0a37c", accent_soft_d="#2b1a12", accent2_d="#eab308"),
    "sosc1859": dict(
        code="1859", course="sosc1859",
        title="SOSC 1859 探索社会 · 逐页精读本",
        short_zh="探索社会", short_en="Exploring Society · 逐页精读",
        accent="#166534", accent_soft="#e9f5ec", accent2="#0d9488",
        accent_d="#66c98d", accent_soft_d="#122a1c", accent2_d="#2dd4bf"),
}


HOWTO = """
      <section class="chapter" id="howto" data-title="这本书怎么读">
        <div class="ch-head">
          <div class="ch-kicker">How to use</div>
          <h2>这本书怎么读</h2>
          <p class="ch-lead">这是一本"逐页精读"的书：课件有几页，这里就有几块。</p>
        </div>
        <p>每一块对应原 PPT 的一页，左上角的 <b>P1 / S1</b> 就是原页页码。每块固定四段：</p>
        <div class="table-wrap"><table>
          <thead><tr><th>段落</th><th>它在干什么</th></tr></thead>
          <tbody>
            <tr><td><b>这页在说什么</b></td><td>一句话点破这一页的目的，三秒判断要不要细读。</td></tr>
            <tr><td>展开</td><td>把页面上的项目符号讲成"为什么"，补推导、补例子。</td></tr>
            <tr><td><b>说白了</b></td><td>一句大白话重讲，卡住的时候看这段。</td></tr>
            <tr><td><b>PPT 没写出来的</b></td><td>课件省略的背景、常见误解、真实项目里的做法——这本书最大的价值在这里。</td></tr>
          </tbody>
        </table></div>
        <div class="box intuition"><div class="box-title">◆ 怎么配合课件用</div>
          <p>左边开课件、右边开这本书，翻到同一页对照看。图里的箭头和框线往往比文字重要，文字层抽不出来的图片页，书里会标"原页为图片"并给出按上下文推断的说明。</p></div>
        <div class="box exam"><div class="box-title">★ 时间不够怎么办</div>
          <p>顶部切到「只看骨架」可隐藏长段落，只留每页的一句话和记住要点；每讲末尾的「这一讲记住这几条」和自测题，是考前最后一小时的复习线。</p></div>
      </section>
"""

def block(text, opener):
    """从 kit.html 里抠出 <style id="kit-style">…</style> 之类的整块。"""
    m = re.search(re.escape(opener) + r"([\s\S]*?)</(?:style|script)>", text)
    if not m:
        raise SystemExit(f"找不到 {opener}")
    tag = "style" if "style" in opener else "script"
    return f'{opener}{m.group(1)}</{tag}>'

def build(course: str):
    cfg = CONFIG[course]
    pdir = BUILD / course
    if not pdir.exists():
        print(f"  ! {course}: 没有 _build/{course}/"); return False
    parts = sorted(p for p in pdir.glob("p*.html") if p.stat().st_size > 200)
    if not parts:
        print(f"  ! {course}: 目录里没有片段"); return False

    body = HOWTO + "\n".join(p.read_text(encoding="utf-8") for p in parts)

    # 生成导航
    nav = []
    for m in re.finditer(r'<section[^>]*class="chapter"[^>]*>', body):
        tag = m.group(0)
        cid = re.search(r'id="([^"]+)"', tag)
        ctitle = re.search(r'data-title="([^"]*)"', tag)
        if not cid: continue
        label = ctitle.group(1) if ctitle else cid.group(1)
        nav.append(f'        <a href="#{cid.group(1)}"><i class="dot"></i>{label}<i class="tick">✓</i></a>')
    nav_html = "\n".join(nav)

    kit = KIT.read_text(encoding="utf-8")
    out = TPL.read_text(encoding="utf-8")
    out = out.replace("{{KIT_STYLE}}", block(kit, '<style id="kit-style">'))
    out = out.replace("{{KIT_JS}}", block(kit, '<script id="kit-js">'))
    for k, v in cfg.items():
        out = out.replace("{{" + k.upper() + "}}", v)
    out = out.replace("{{NAV}}", nav_html)
    out = out.replace("{{BODY}}", body)

    if "{{" in out:
        leftover = set(re.findall(r"\{\{[A-Z_]+\}\}", out))
        print(f"  ! 还有未替换占位符: {leftover}")

    dest = ROOT / f"{course}-detail.html"
    dest.write_text(out, encoding="utf-8")

    n_ch = len(nav)
    n_slide = len(re.findall(r'class="slide"', body))
    zh = len(re.findall(r"[\u4e00-\u9fff]", body))
    print(f"  ✓ {dest.name:<28} {n_ch:>3} 讲 · {n_slide:>4} 页 · {zh:>7,} 汉字 · {dest.stat().st_size//1024:>4} KB")
    return True

targets = sys.argv[1:] or list(CONFIG)
ok = all(build(c) for c in targets)
sys.exit(0 if ok else 1)
