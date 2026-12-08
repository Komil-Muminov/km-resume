import { Course, Experience, Language } from "../types";

// Основные данные профиля для bento-сетки
export const PROFILE = {
	name: "Комил Муминов",
	role: "Frontend-разработчик",
	stack: "React · Next.js · TypeScript",
	about:
		"Создаю быстрые и удобные веб-интерфейсы: от вёрстки по макетам Figma до работы с API и базами данных. Ценю чистый код, продуманный UX и постоянно прокачиваю стек.",
	email: "kmuminov0104@gmail.com",
	location: "Душанбе, Таджикистан",
	status: "Открыт к предложениям",
	experienceYears: "3+",
	resumeUrl: "/resume.pdf",
	resumeFileName: "Komil_Muminov_Resume.pdf",
	avatar: "/km.jpg",
} as const;

export const EXPERIENCE: Experience[] = [
	{
		company: "ГУП ЦФИТ",
		role: "Frontend-разработчик",
		period: "Июль 2023 — Ноябрь 2026",
		points: [
			"Разработка веб-интерфейсов для госпроектов на React, Next.js и TypeScript.",
			"Формы, таблицы и отчёты с данными из MS SQL Server и PostgreSQL.",
			"Серверные данные и формы: React Query, React Hook Form, Zod.",
			"Адаптивная вёрстка по макетам Figma, анимации на Framer Motion.",
		],
	},
];

export const EDUCATION = {
	place: "СКФУ, Пятигорск",
	speciality: "Информационные системы и технологии",
	years: "2015–2019",
};

export const COURSES: Course[] = [
	{ title: "Frontend-разработчик PRO", school: "Skillbox" },
	{ title: "JavaScript 1 & 2 (React)", school: "Алиф Академия" },
	{ title: "Основы Python", school: "Нетология" },
];

export const LANGUAGES: Language[] = [
	{ name: "Таджикский", level: "Родной" },
	{ name: "Русский", level: "Свободный" },
	{ name: "Английский", level: "A2" },
];
