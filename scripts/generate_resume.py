"""Генерация PDF-резюме (RU) в public/resume.pdf.

Запуск из корня репо: python3 scripts/generate_resume.py
Зависимость: reportlab. Шрифт DejaVu Sans — для кириллицы.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
from reportlab.platypus import (Paragraph, SimpleDocTemplate, Spacer,
                                Table, TableStyle)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "resume.pdf"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")

ACCENT = HexColor("#3b82f6")
TEXT = HexColor("#1e293b")
MUTED = HexColor("#64748b")

# Данные резюме — единый источник для PDF
RESUME = {
    "name": "Комил Муминов",
    "title": "Frontend-разработчик (React / Next.js)",
    "contacts": "+992 90 001 9116 · itmuminoff@gmail.com · Душанбе, Таджикистан",
    "about": (
        "Frontend-разработчик с опытом более 2 лет. Разрабатываю веб-интерфейсы "
        "на React, Next.js и TypeScript. Ценю чистый код, продуманный UX и "
        "непрерывное обучение."
    ),
    "experience": [{
        "role": "Frontend-разработчик",
        "place": "Проектная деятельность",
        "period": "Сентябрь 2023 — н.в.",
        "points": [
            "Разработка веб-интерфейсов на React, Next.js и TypeScript.",
            "Формы, таблицы и отчёты с данными из MS SQL Server.",
            "Работа с данными и формами: React Query, React Hook Form, Zod.",
        ],
    }],
    "projects": [
        ("Cargo Zubbar", "Логистическая платформа для управления грузоперевозками. "
         "React, Next.js, Tailwind CSS. cargo-zubbar.vercel.app"),
        ("Внутренние веб-сервисы", "Формы, таблицы и отчёты с данными из "
         "MS SQL Server. React, TypeScript."),
        ("E-Commerce дашборд", "Адаптивная панель управления товарами и заказами "
         "с визуализацией данных. Next.js, Tailwind, React Query."),
    ],
    "skills": [
        ("Frontend", "React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3"),
        ("Стили и анимация", "Tailwind CSS, SCSS, Bootstrap, Framer Motion, GSAP"),
        ("Данные и формы", "React Query, React Hook Form, Zod"),
        ("Инструменты", "Vite, Git, Figma, VS Code"),
        ("Backend и БД", "Node.js (Express), Python (основы), SQL, MS SQL Server, MongoDB"),
    ],
    "education": [
        ("СКФУ, Пятигорск", "Информационные системы и технологии, 2015–2019"),
    ],
    "courses": [
        "Frontend-разработчик PRO — Skillbox",
        "JavaScript level 1 & 2 (React) — Алиф Академия",
        "Основы Python — Нетология",
    ],
    "languages": "Таджикский — родной · Русский — свободный · Английский — B1",
}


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


def styles() -> dict:
    base = dict(fontName="Sans", textColor=TEXT, fontSize=9.5, leading=13.5)
    return {
        "name": ParagraphStyle("name", **{**base, "fontName": "Sans-Bold", "fontSize": 22, "leading": 26}),
        "title": ParagraphStyle("title", **{**base, "textColor": ACCENT, "fontSize": 12, "leading": 16}),
        "muted": ParagraphStyle("muted", **{**base, "textColor": MUTED}),
        "h": ParagraphStyle("h", **{**base, "fontName": "Sans-Bold", "textColor": ACCENT,
                                    "fontSize": 11, "spaceBefore": 10, "spaceAfter": 4}),
        "body": ParagraphStyle("body", **base),
        "item": ParagraphStyle("item", **{**base, "spaceAfter": 4}),
        "bullet": ParagraphStyle("bullet", **{**base, "leftIndent": 10, "bulletIndent": 0}),
    }


def section(title: str, s: dict) -> list:
    line = Table([[""]], colWidths=[180 * mm], rowHeights=[1])
    line.setStyle(TableStyle([("LINEABOVE", (0, 0), (-1, -1), 0.6, ACCENT)]))
    return [Paragraph(title.upper(), s["h"]), line, Spacer(1, 4)]


def header(s: dict) -> list:
    return [Paragraph(RESUME["name"], s["name"]), Spacer(1, 2),
            Paragraph(RESUME["title"], s["title"]), Spacer(1, 4),
            Paragraph(RESUME["contacts"], s["muted"])]


def build() -> None:
    register_fonts()
    s = styles()
    story = header(s)

    story += section("Обо мне", s) + [Paragraph(RESUME["about"], s["body"])]

    story += section("Опыт работы", s)
    for job in RESUME["experience"]:
        story.append(Paragraph(f"<b>{job['role']}</b> — {job['place']}", s["body"]))
        story.append(Paragraph(job["period"], s["muted"]))
        story += [Paragraph(p, s["bullet"], bulletText="•") for p in job["points"]]

    story += section("Проекты", s)
    story += [Paragraph(f"<b>{name}.</b> {desc}", s["item"]) for name, desc in RESUME["projects"]]

    story += section("Навыки", s)
    story += [Paragraph(f"<b>{k}:</b> {v}", s["body"]) for k, v in RESUME["skills"]]

    story += section("Образование", s)
    story += [Paragraph(f"<b>{k}</b> — {v}", s["body"]) for k, v in RESUME["education"]]

    story += section("Курсы и сертификаты", s)
    story += [Paragraph(c, s["bullet"], bulletText="•") for c in RESUME["courses"]]

    story += section("Языки", s) + [Paragraph(RESUME["languages"], s["body"])]

    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm,
                            topMargin=14 * mm, bottomMargin=14 * mm,
                            title=f"{RESUME['name']} — Резюме", author=RESUME["name"])
    doc.build(story)
    print(f"Готово: {OUT}")


if __name__ == "__main__":
    build()
