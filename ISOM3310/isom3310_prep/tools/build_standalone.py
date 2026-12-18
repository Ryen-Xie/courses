# -*- coding: utf-8 -*-
"""Build single-file versions of the three HTML deliverables.
KaTeX CSS fonts are embedded as base64 woff2; all CSS/JS is inlined.
"""
import base64
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(rel):
    with open(os.path.join(BASE, rel), encoding="utf-8") as f:
        return f.read()


def write(rel, data):
    with open(os.path.join(BASE, rel), "w", encoding="utf-8") as f:
        f.write(data)


def inline_katex_css():
    css = read("assets/katex/katex.min.css")
    count = 0

    def repl(m):
        nonlocal count
        block = m.group(0)
        f = re.search(r"url\(fonts/([^)]+\.woff2)\)", block)
        if not f:
            return block
        path = os.path.join(BASE, "assets", "katex", "fonts", f.group(1))
        if not os.path.exists(path):
            return block
        b64 = base64.b64encode(open(path, "rb").read()).decode("ascii")
        block = re.sub(
            r"src:[^;]+;",
            'src:url(data:font/woff2;base64,%s) format("woff2");' % b64,
            block,
            count=1,
        )
        count += 1
        return block

    css = re.sub(r"@font-face\{[^}]*\}", repl, css)
    print("embedded fonts:", count)
    return css


def safe_js(js):
    return js.replace("</script>", "<\\/script>")


def safe_css(css):
    return css.replace("</style>", "<\\/style>")


def build(template, output, css_files, js_files, extra_replacements=()):
    html = read(template)
    for href, rel in css_files:
        pattern = re.compile(r'<link[^>]+href="%s"[^>]*>' % re.escape(href))
        css = safe_css(read(rel))
        html, n = pattern.subn(lambda m: "<style>\n%s\n</style>" % css, html, count=1)
        print(output, "css", rel, "replaced", n)
    for src, rel in js_files:
        pattern = re.compile(r'<script[^>]+src="%s"[^>]*>\s*</script>' % re.escape(src))
        js = safe_js(read(rel))
        html, n = pattern.subn(lambda m: "<script>\n%s\n</script>" % js, html, count=1)
        print(output, "js", rel, "replaced", n)
    for old, new in extra_replacements:
        if old in html:
            html = html.replace(old, new)
            print(output, "extra replacement applied")
    write(output, html)
    print(output, "bytes", os.path.getsize(os.path.join(BASE, output)))


katex_css = inline_katex_css()
write("assets/katex/katex.inline.css", katex_css)

# Main site
build(
    "src/index.template.html",
    "index.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
        ("assets/styles.css?v=5", "assets/styles.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
        ("assets/data.js?v=5", "assets/data.js"),
        ("assets/questions.js?v=5", "assets/questions.js"),
        ("assets/latex.js?v=5", "assets/latex.js"),
        ("assets/app.js?v=5", "assets/app.js"),
    ],
)

# Lecture
build(
    "src/lecture.template.html",
    "lecture.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
        ("lecture.css?v=4", "lecture.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
    ],
)

# One-page
build(
    "src/one-page.template.html",
    "one-page.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
    ],
)

# Multi-paper mock exams
build(
    "src/papers.template.html",
    "papers.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
        ("papers.css", "papers.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
        ("assets/questions.js", "assets/questions.js"),
        ("papers-data.js", "papers-data.js"),
        ("papers.js", "papers.js"),
    ],
)

# One-day cram
build(
    "src/cram.template.html",
    "ISOM3310_一天抢分.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
        ("cram.css", "cram.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
        ("cram.js", "cram.js"),
    ],
)

# Last-minute checklist
build(
    "src/checklist.template.html",
    "ISOM3310_考前抢分清单.html",
    [
        ("assets/katex/katex.min.css", "assets/katex/katex.inline.css"),
        ("checklist.css", "checklist.css"),
    ],
    [
        ("assets/katex/katex.min.js", "assets/katex/katex.min.js"),
        ("assets/katex/contrib/auto-render.min.js", "assets/katex/contrib/auto-render.min.js"),
    ],
)
