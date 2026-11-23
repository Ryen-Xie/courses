#!/usr/bin/env python3
"""三本教材的一致性 / 完整性验收。"""
import re, sys, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["isom3210.html", "isom3310.html", "isom4030.html", "isom4040.html", "mgmt2130.html", "sosc1859.html"]
EXPECT = {"isom3210.html": 11, "isom3310.html": 12, "isom4030.html": 13,
          "isom4040.html": 13, "mgmt2130.html": 10, "sosc1859.html": 10}

def check(path: Path):
    name = path.name
    r = {"file": name, "ok": True, "errs": [], "warn": []}
    if not path.exists():
        r["ok"] = False; r["errs"].append("文件不存在"); return r
    s = path.read_text(encoding="utf-8", errors="replace")
    r["bytes"] = len(s.encode())
    r["zh"] = len(re.findall(r"[\u4e00-\u9fff]", s))

    # 结构
    if 'id="kit-style"' not in s: r["errs"].append("缺 kit-style")
    if 'id="kit-js"' not in s: r["errs"].append("缺 kit-js")
    if 'data-course=' not in s: r["errs"].append("缺 data-course")
    m = re.search(r'data-course="([^"]+)"', s)
    r["course"] = m.group(1) if m else None

    n_sec = len(re.findall(r'<section class="chapter"', s))
    n_l1 = len(re.findall(r'class="layer l1"', s))
    n_l2 = len(re.findall(r'class="layer l2"', s))
    n_l3 = len(re.findall(r'class="layer l3"', s))
    r.update(sections=n_sec, l1=n_l1, l2=n_l2, l3=n_l3)
    exp = EXPECT.get(name)
    if exp and not (n_sec == n_l1 == n_l2 == n_l3 == exp):
        r["errs"].append(f"层级不齐/数量不符: sections={n_sec} l1={n_l1} l2={n_l2} l3={n_l3} 期望={exp}")

    # 标签配对（粗略）
    for tag in ("section", "div", "table", "details", "figure", "nav", "aside"):
        o = len(re.findall(rf"<{tag}[\s>]", s))
        c = len(re.findall(rf"</{tag}>", s))
        if o != c:
            r["errs"].append(f"<{tag}> 开闭不匹配 {o}/{c}")

    # 收尾
    if not s.rstrip().endswith("</html>"):
        r["errs"].append("结尾不是 </html>（可能被截断）")

    # 组件统计
    r["quiz"] = len(re.findall(r'class="quiz"', s))
    r["q"] = len(re.findall(r'<div class="q" data-a=', s))
    r["termcard"] = s.count("termcard")
    r["widget"] = len(re.findall(r'class="widget"', s))
    r["tables"] = len(re.findall(r"<table", s))
    r["acc"] = len(re.findall(r'class="acc"', s))
    r["canvas"] = len(re.findall(r"<canvas", s))

    # 阈值
    if r["zh"] < 12000: r["warn"].append(f"汉字数偏低 {r['zh']} < 12000")
    if r["q"] < 18: r["warn"].append(f"题目偏少 {r['q']}")
    if r["widget"] < 6: r["warn"].append(f"widget 偏少 {r['widget']}")
    if r["termcard"] < 30: r["warn"].append(f"术语卡偏少 {r['termcard']}")

    # 重复 id
    ids = re.findall(r'\sid="([^"]+)"', s)
    dup = {i for i in ids if ids.count(i) > 1}
    if dup: r["errs"].append(f"重复 id: {sorted(dup)[:6]}")

    # quiz key 唯一
    qk = re.findall(r'data-quiz="([^"]+)"', s)
    if len(qk) != len(set(qk)): r["errs"].append("data-quiz 有重复")

    # 内联脚本语法（交给 node 单独跑）
    r["scripts"] = len(re.findall(r"<script", s))
    # data-a 合法性
    bad = [a for a in re.findall(r'<div class="q" data-a="([^"]*)"', s) if a not in list("ABCD")]
    if bad: r["errs"].append(f"data-a 非法值: {bad[:5]}")

    return r

out = []
for f in FILES:
    out.append(check(ROOT / f))

print(f"{'file':<18}{'sections':>9}{'q':>4}{'widget':>7}{'terms':>6}{'tbl':>5}{'zh':>8}{'KB':>7}  status")
for r in out:
    if "sections" in r:
        print(f"{r['file']:<18}{r['sections']:>9}{r['q']:>4}{r['widget']:>7}{r['termcard']:>6}"
              f"{r['tables']:>5}{r['zh']:>8}{r['bytes']//1024:>7}  {'OK' if not r['errs'] else 'FAIL'}")
    else:
        print(f"{r['file']:<18}{'-':>9}{'-':>4}{'-':>7}{'-':>6}{'-':>5}{'-':>8}{'-':>7}  MISSING")

print()
for r in out:
    for e in r["errs"]:
        print(f"  ✗ {r['file']}: {e}")
    for w in r["warn"]:
        print(f"  ! {r['file']}: {w}")
    if not r["errs"] and not r["warn"]:
        print(f"  ✓ {r['file']}: 全部通过")
sys.exit(0 if all(not r["errs"] for r in out) else 1)
