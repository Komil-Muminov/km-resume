import { NavigationItem, Project, SkillCategory } from "./types";

export const RESUME_CONTEXT = `
Имя: Комил Муминов
Дата рождения: 01 апреля 1997
Контакты: +992900019116, itmuminoff@gmail.com
Местоположение: Душанбе
Желаемая должность: Frontend-разработчик (React)

Обо мне: Frontend-разработчик с опытом более 2 лет. Работаю в госструктуре Таджикистана: разрабатываю веб-интерфейсы для госпроектов. Стек: React, Next.js, TypeScript, MS SQL Server.
Образование: СКФУ (Пятигорск), Информационные системы и технологии (2015-2019).
Языки: Таджикский (родной), Русский (свободный), Английский (элементарный).

Навыки Frontend: React, Next.js, TypeScript, JavaScript (ES6+), HTML, CSS (Flexbox, Grid), Tailwind, SCSS, Bootstrap, Framer Motion, GSAP.
Инструменты сборки: Vite.
Навыки Backend: Основы Python, Node.js (Express).
Базы данных: SQL, PostgreSQL, Microsoft SQL Server, MongoDB.
Инструменты: Git, Figma.

Опыт работы:
Сентябрь 2023 - настоящее время: Frontend-разработчик, госструктура Таджикистана (госпроекты).
Использовал: React Query, React Hook Form, Zod.

Курсы и Сертификаты:
- Frontend-разработчик PRO - Skillbox (Успешно окончен)
- JavaScript level 1 & 2 (React) - Алиф академия
- Основы Python - Нетология
`;

export const NAV_ITEMS: NavigationItem[] = [
	{ label: "Обо мне", href: "#about" },
	{ label: "Навыки", href: "#skills" },
	{ label: "Проекты", href: "#projects" },
	{ label: "Контакты", href: "#contact" },
];

export const SKILLS: SkillCategory[] = [
	{
		name: "Основы Frontend",
		skills: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3"],
	},
	{
		name: "Стилизация и Анимация",
		skills: ["Tailwind CSS", "SCSS", "Framer Motion", "GSAP", "Bootstrap"],
	},
	{
		name: "Инструменты",
		skills: ["Vite", "Git", "React Query", "Figma", "VS Code"],
	},
	{
		name: "Backend и БД",
		skills: ["Node.js", "PostgreSQL", "MS SQL Server", "MongoDB", "Python (Basic)"],
	},
];

export const PROJECTS: Project[] = [
	{
		id: 1,
		title: "Cargo Zubbar",
		description:
			"Современная логистическая платформа для управления грузоперевозками. Интуитивный интерфейс и быстрая работа.",
		tech: ["React", "Next.js", "Tailwind CSS"],
		link: "http://cargo-zubbar.vercel.app/",
		image: `${"/truck.webp"}`,
	},
	{
		id: 2,
		title: "Госпроекты",
		description:
			"Веб-интерфейсы для государственной структуры Таджикистана: формы, таблицы и отчёты с данными из MS SQL Server.",
		tech: ["React", "TypeScript", "MS SQL"],
		image: `${"/builder.jpg"}`,
	},
	{
		id: 3,
		title: "E-Commerce Дашборд",
		description:
			"Адаптивная панель управления для товаров и заказов с визуализацией данных.",
		tech: ["Next.js", "Tailwind", "React Query"],
		image: "/dashboard.jpg",
	},
	{
		id: 4,
		title: "LalilaShop",
		description:
			"Интернет-магазин: каталог товаров, корзина и адаптивная вёрстка.",
		tech: ["React", "TypeScript"],
		link: "https://lalila.vercel.app/",
	},
	{
		id: 5,
		title: "TimeTracker",
		description: "Трекер рабочего времени: учёт задач, таймеры и статистика.",
		tech: ["React", "TypeScript"],
	},
];
