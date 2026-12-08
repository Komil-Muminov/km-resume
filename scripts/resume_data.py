"""Данные резюме — единый источник для PDF."""

RESUME = {
    "name": "Комил Муминов",
    "title": "Frontend-разработчик",
    "stack": "React · Next.js · TypeScript",
    "contacts": [
        ("Телефон", "+992 90 001 9116"),
        ("Email", "itmuminoff@gmail.com"),
        ("Город", "Душанбе, Таджикистан"),
        ("Сайт", "km-resume.vercel.app"),
    ],
    "about": (
        "Frontend-разработчик с опытом более 2 лет, работал в ГУП ЦФИТ. Создаю быстрые и удобные "
        "веб-интерфейсы на React, Next.js и TypeScript: от вёрстки по макетам "
        "Figma до работы с API и базами данных. Ценю чистый код, продуманный UX "
        "и постоянно прокачиваю стек."
    ),
    "experience": [{
        "role": "Frontend-разработчик",
        "place": "ГУП ЦФИТ",
        "period": "Ноябрь 2024 — Ноябрь 2026",
        "points": [
            "Разработка веб-интерфейсов для госпроектов на React, Next.js и TypeScript.",
            "Формы, таблицы и отчёты с данными из SQL-баз (MS SQL Server, PostgreSQL).",
            "Работа с серверными данными и формами: React Query, React Hook Form, Zod.",
            "Адаптивная вёрстка по макетам Figma, анимации на Framer Motion.",
        ],
    }],
    "projects": [
        ("Cargo Zubbar", "React, Next.js, Tailwind CSS",
         "Логистическая платформа для управления грузоперевозками.",
         "cargo-zubbar.vercel.app"),
        ("Госпроекты", "React, TypeScript, MS SQL",
         "Веб-интерфейсы для ГУП ЦФИТ: формы, таблицы и отчёты.", ""),
        ("E-Commerce дашборд", "Next.js, Tailwind, React Query",
         "Панель управления товарами и заказами с визуализацией данных.", ""),
    ],
    "skills": [
        ("Frontend", ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3"]),
        ("Стили", ["Tailwind CSS", "SCSS", "Framer Motion", "GSAP"]),
        ("Данные", ["React Query", "React Hook Form", "Zod"]),
        ("Backend и БД", ["Node.js (Express)", "PostgreSQL", "MS SQL Server", "MongoDB"]),
        ("Инструменты", ["Git", "Vite", "Figma", "VS Code"]),
    ],
    "education": [("СКФУ, Пятигорск", "Информационные системы и технологии", "2015–2019")],
    "courses": [
        ("Frontend-разработчик PRO", "Skillbox"),
        ("JavaScript 1 & 2 (React)", "Алиф Академия"),
        ("Основы Python", "Нетология"),
    ],
    "languages": [("Таджикский", "родной"), ("Русский", "свободный"), ("Английский", "элементарный")],
}
