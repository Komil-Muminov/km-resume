import React, { useEffect, useState } from "react";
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

// Липкий хедер: логотип, навигация (десктоп), тема и резюме
export const Header: React.FC = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
				scrolled ? "border-line bg-page/95" : "border-transparent bg-page"
			}`}
		>
			<div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-3 md:px-4">
				<a href="#top" className="flex items-center gap-3" aria-label="На главную">
					<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold tracking-tight text-white">
						KM
					</span>
					<span className="hidden text-sm font-semibold text-fg sm:block">{PROFILE.name}</span>
				</a>

				<nav aria-label="Разделы" className="ml-auto hidden md:block">
					<ul className="flex items-center gap-1">
						{NAV_LINKS.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-soft hover:text-fg"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className="ml-auto flex items-center gap-2 md:ml-0">
					<ThemeToggle />
					<a
						href={PROFILE.resumeUrl}
						download={PROFILE.resumeFileName}
						className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
					>
						<Download size={16} aria-hidden />
						Резюме
					</a>
				</div>
			</div>
		</header>
	);
};
