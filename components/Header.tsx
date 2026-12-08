import React from "react";
import { Download } from "lucide-react";
import { ThemeToggle } from "./ui/ThemeToggle";
import { PROFILE } from "../config/profile";

// Якоря на карточки bento-сетки
const NAV_LINKS = [
	{ label: "Опыт", href: "#experience" },
	{ label: "Стек", href: "#skills" },
	{ label: "Проекты", href: "#projects" },
	{ label: "Контакты", href: "#contact" },
];

// Плавающий хедер-капсула: логотип, навигация (десктоп), тема и резюме
export const Header: React.FC = () => (
	<header className="sticky top-3 z-40 px-3 md:top-4 md:px-4">
		<div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-line bg-card/95 pl-5 pr-2 shadow-sm shadow-black/5">
			<a
				href="#top"
				aria-label="На главную"
				className="text-lg font-bold tracking-tight text-fg"
			>
				KM<span className="text-accent">.</span>
			</a>

			<nav aria-label="Разделы" className="hidden md:block">
				<ul className="flex items-center gap-1">
					{NAV_LINKS.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-fg"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>

			<div className="flex items-center gap-1.5">
				<ThemeToggle />
				<a
					href={PROFILE.resumeUrl}
					download={PROFILE.resumeFileName}
					aria-label="Скачать резюме"
					title="Скачать резюме"
					className="inline-flex h-10 items-center gap-2 rounded-xl bg-fg px-3 text-sm font-semibold text-page transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4"
				>
					<Download size={16} aria-hidden />
					<span className="hidden sm:inline">Резюме</span>
				</a>
			</div>
		</div>
	</header>
);
