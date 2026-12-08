import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

// Кнопка-иконка переключения темы
export const ThemeToggle: React.FC = () => {
	const { theme, toggleTheme } = useTheme();
	const label = theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={label}
			title={label}
			className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:bg-soft hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
		>
			{theme === "dark" ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
		</button>
	);
};
