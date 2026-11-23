#!/usr/bin/env python3
"""把 PDF / PPTX / IPYNB / HTML 抽成纯文本，便于通读课件。"""
import os, re, sys, json, html, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # courses/
REPO = ROOT / "_repo"
OUT  = ROOT / "_extract"
COURSES = sys.argv[1:] or ["ISOM3210", "ISOM3310", "ISOM4030"]

def clean(t: str) -> str:
    t = t.replace("\u00a0", " ")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t.strip()

def pdf_text(p: Path) -> str:
    from pypdf import PdfReader
    r = PdfReader(str(p))
    chunks = []
    for i, page in enumerate(r.pages, 1):
        try:
            t = page.extract_text() or ""
        except Exception as e:
            t = f"[page {i} extract error: {e}]"
        chunks.append(f"\n<<<page {i}>>>\n{t}")
    return clean("".join(chunks))

def pptx_text(p: Path) -> str:
    from pptx import Presentation
    prs = Presentation(str(p))
    chunks = []
    for i, slide in enumerate(prs.slides, 1):
        chunks.append(f"\n<<<slide {i}>>>")
        for sh in slide.shapes:
            if sh.has_text_frame:
                t = sh.text_frame.text.strip()
                if t:
                    chunks.append(t)
            if getattr(sh, "has_table", False) and sh.has_table:
                for row in sh.table.rows:
                    cells = [c.text.strip() for c in row.cells]
                    if any(cells):
                        chunks.append(" | ".join(cells))
        if slide.has_notes_slide:
            n = slide.notes_slide.notes_text_frame.text.strip()
            if n:
                chunks.append(f"[notes] {n}")
    return clean("\n".join(chunks))

def ipynb_text(p: Path) -> str:
    nb = json.loads(p.read_text(encoding="utf-8", errors="ignore"))
    out = []
    for i, c in enumerate(nb.get("cells", []), 1):
        src = "".join(c.get("source", []))
        if not src.strip():
            continue
        kind = c.get("cell_type")
        if kind == "markdown":
            out.append(f"\n<<<md {i}>>>\n{src}")
        elif kind == "code":
            out.append(f"\n<<<code {i}>>>\n{src}")
    return clean("\n".join(out))

def docx_text(p: Path) -> str:
    import docx
    d = docx.Document(str(p))
    out = []
    for para in d.paragraphs:
        t = para.text.strip()
        if t: out.append(t)
    for ti, tbl in enumerate(d.tables, 1):
        out.append(f"\n<<<table {ti}>>>")
        for row in tbl.rows:
            cells = [c.text.strip().replace("\n", " ") for c in row.cells]
            if any(cells): out.append(" | ".join(cells))
    return clean("\n".join(out))

def xlsx_text(p: Path) -> str:
    import openpyxl
    wb = openpyxl.load_workbook(str(p), data_only=True)
    out = []
    for ws in wb.worksheets:
        out.append(f"\n<<<sheet {ws.title}>>>")
        for row in ws.iter_rows(values_only=True):
            vals = [str(v) for v in row if v is not None]
            if vals: out.append(" | ".join(vals))
    return clean("\n".join(out))

def html_text(p: Path) -> str:
    s = p.read_text(encoding="utf-8", errors="ignore")
    s = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?i)<br\s*/?>", "\n", s)
    s = re.sub(r"(?i)</(p|div|li|tr|h[1-6])>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    return clean(re.sub(r"[ \t]+", " ", s))

EXTRACTORS = {".pdf": pdf_text, ".pptx": pptx_text, ".ipynb": ipynb_text,
              ".docx": docx_text, ".xlsx": xlsx_text,
              ".html": html_text, ".md": lambda p: p.read_text(encoding="utf-8", errors="ignore"),
              ".txt": lambda p: p.read_text(encoding="utf-8", errors="ignore")}

rows = []
for course in COURSES:
    src = REPO / course
    if not src.exists():
        continue
    dst = OUT / course
    dst.mkdir(parents=True, exist_ok=True)
    for f in sorted(src.rglob("*")):
        if not f.is_file():
            continue
        ext = f.suffix.lower()
        if ext not in EXTRACTORS:
            continue
        rel = f.relative_to(src)
        target = dst / (str(rel).replace("/", "__") + ".txt")
        if target.exists() and target.stat().st_size > 0:
            rows.append((course, str(rel), target.stat().st_size, "cached"))
            continue
        try:
            text = EXTRACTORS[ext](f)
        except Exception as e:
            text = f"[EXTRACT ERROR] {e}"
        target.write_text(text, encoding="utf-8")
        rows.append((course, str(rel), len(text), "ok" if not text.startswith("[EXTRACT ERROR]") else "ERR"))

print(f"{'course':<10}{'chars':>8}  file")
for c, n, ln, st in rows:
    flag = "" if st in ("ok", "cached") else "  ⚠"
    print(f"{c:<10}{ln:>8}  {n}{flag}")
print(f"\n总计 {len(rows)} 个文件，{sum(r[2] for r in rows):,} 字符")
