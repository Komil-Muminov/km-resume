"""Генерация PDF-резюме (RU) в public/resume.pdf.

Запуск из корня репо: python3 scripts/generate_resume.py
Зависимость: reportlab. Шрифт DejaVu Sans — для кириллицы.
Макет: тёмный сайдбар слева (контакты, навыки, языки), справа основной блок.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.fonts import addMapping
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, FrameBreak, PageTemplate,
                                Paragraph, Spacer)

from resume_data import RESUME

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "resume.pdf"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")

PAGE_W, PAGE_H = A4
SIDEBAR_W = 66 * mm
PAD = 9 * mm

# Палитра в тон сайту
NAVY = HexColor("#0f172a")
ACCENT = HexColor("#3b82f6")
ACCENT_SOFT = HexColor("#93c5fd")
TEXT = HexColor("#1e293b")
MUTED = HexColor("#64748b")
SIDE_TEXT = HexColor("#e2e8f0")
SIDE_MUTED = HexColor("#94a3b8")


def register_fonts() -> None:
    """Подключает DejaVu Sans; без неё кириллица не отрисуется."""
    for name, file in (("Sans", "DejaVuSans.ttf"), ("Sans-Bold", "DejaVuSans-Bold.ttf")):
        path = FONT_DIR / file
        if not path.is_file():
            raise FileNotFoundError(f"Шрифт не найден: {path}")
        pdfmetrics.registerFont(TTFont(name, str(path)))
    # Связка для тега <b>
    addMapping("Sans", 0, 0, "Sans")
    addMapping("Sans", 1, 0, "Sans-Bold")


def style(name: str, **kw) -> ParagraphStyle:
    base = dict(fontName="Sans", fontSize=9, leading=12.5, textColor=TEXT)
    return ParagraphStyle(name, **{**base, **kw})


S = {
    "name": style("name", fontName="Sans-Bold", fontSize=19, leading=23, textColor="white"),
    "title": style("title", fontSize=11, leading=14, textColor=ACCENT_SOFT),
    "stack": style("stack", fontSize=8.5, textColor=SIDE_MUTED),
    "side_h": style("side_h", fontName="Sans-Bold", fontSize=9, textColor=ACCENT_SOFT,
                    spaceBefore=12, spaceAfter=5),
    "side": style("side", fontSize=8.5, leading=12, textColor=SIDE_TEXT),
    "side_muted": style("side_muted", fontSize=7.5, leading=10, textColor=SIDE_MUTED),
    "h": style("h", fontName="Sans-Bold", fontSize=11.5, leading=15, textColor=NAVY,
               spaceBefore=12, spaceAfter=6),
    "body": style("body", leading=13.5),
    "role": style("role", fontName="Sans-Bold", fontSize=10, leading=13),
    "meta": style("meta", fontSize=8.5, textColor=MUTED, spaceAfter=3),
    "bullet": style("bullet", leftIndent=9, leading=13, spaceAfter=1.5),
    "proj": style("proj", leading=13, spaceAfter=7),
}


def heading(text: str, key: str = "h") -> Paragraph:
    """Заголовок секции с акцентной меткой."""
    mark = "▍" if key == "h" else ""
    color = "#3b82f6" if key == "h" else "#93c5fd"
    return Paragraph(f'<font color="{color}">{mark}</font>{text.upper()}', S[key])


def sidebar() -> list:
    story = [Paragraph(RESUME["name"], S["name"]), Spacer(1, 3),
             Paragraph(RESUME["title"], S["title"]),
             Paragraph(RESUME["stack"], S["stack"])]

    story.append(heading("Контакты", "side_h"))
    for label, value in RESUME["contacts"]:
        story += [Paragraph(label, S["side_muted"]), Paragraph(value, S["side"]), Spacer(1, 3)]

    story.append(heading("Навыки", "side_h"))
    for group, items in RESUME["skills"]:
        story += [Paragraph(group, S["side_muted"]),
                  Paragraph(" · ".join(items), S["side"]), Spacer(1, 4)]

    story.append(heading("Языки", "side_h"))
    # Язык подписью, уровень строкой ниже — чтобы не было переносов
    for lang, level in RESUME["languages"]:
        story += [Paragraph(lang, S["side_muted"]), Paragraph(level[:1].upper() + level[1:], S["side"]),
                  Spacer(1, 3)]
    return story


def main_column() -> list:
    story = [heading("Обо мне"), Paragraph(RESUME["about"], S["body"])]

    story.append(heading("Опыт работы"))
    for job in RESUME["experience"]:
        story += [Paragraph(job["role"], S["role"]),
                  Paragraph(f'{job["place"]} · {job["period"]}', S["meta"])]
        story += [Paragraph(p, S["bullet"], bulletText="•") for p in job["points"]]

    story.append(heading("Проекты"))
    for name, stack, desc, link in RESUME["projects"]:
        tail = f' <font color="#3b82f6">{link}</font>' if link else ""
        story.append(Paragraph(
            f'<b>{name}</b> <font color="#64748b" size="8">· {stack}</font><br/>{desc}{tail}',
            S["proj"]))

    story.append(heading("Образование"))
    for place, spec, years in RESUME["education"]:
        story += [Paragraph(place, S["role"]), Paragraph(f"{spec} · {years}", S["meta"])]

    story.append(heading("Курсы"))
    story += [Paragraph(f'{course} <font color="#64748b">— {school}</font>',
                        S["bullet"], bulletText="•") for course, school in RESUME["courses"]]
    return story


def draw_background(canvas, _doc) -> None:
    """Фон сайдбара и тонкая акцентная полоса."""
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 0, SIDEBAR_W, PAGE_H, stroke=0, fill=1)
    canvas.setFillColor(ACCENT)
    canvas.rect(SIDEBAR_W, 0, 1.2 * mm, PAGE_H, stroke=0, fill=1)
    canvas.restoreState()


def build() -> None:
    register_fonts()
    side = Frame(PAD * 0.8, PAD, SIDEBAR_W - PAD * 1.6, PAGE_H - 2 * PAD, id="side",
                 leftPadding=0, rightPadding=0, topPadding=4, bottomPadding=0)
    main_x = SIDEBAR_W + 1.2 * mm + PAD
    main = Frame(main_x, PAD, PAGE_W - main_x - PAD, PAGE_H - 2 * PAD, id="main",
                 leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = BaseDocTemplate(str(OUT), pagesize=A4, title=f"{RESUME['name']} — Резюме",
                          author=RESUME["name"])
    doc.addPageTemplates([PageTemplate(id="cv", frames=[side, main], onPage=draw_background)])
    doc.build(sidebar() + [FrameBreak()] + main_column())
    print(f"Готово: {OUT}")


if __name__ == "__main__":
    build()
