import { useCallback, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
// Цвет панели браузера на мобилке под тему
const META_COLORS: Record<Theme, string> = { light: "#f4f4f5", dark: "#09090b" };

// Валидация значения из localStorage
const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

// Текущая тема берётся с <html>: её уже выставил inline-скрипт в index.html
const readTheme = (): Theme =>
	document.documentElement.classList.contains("dark") ? "dark" : "light";

// Переключение светлой/тёмной темы с сохранением выбора
export const useTheme = () => {
	const [theme, setTheme] = useState<Theme>(readTheme);

	const applyTheme = useCallback((next: Theme) => {
		if (!isTheme(next)) return;
		document.documentElement.classList.toggle("dark", next === "dark");
		document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META_COLORS[next]);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Приватный режим и т.п. — тема просто не запомнится
		}
		setTheme(next);
	}, []);

	const toggleTheme = useCallback(
		() => applyTheme(theme === "dark" ? "light" : "dark"),
		[theme, applyTheme],
	);

	return { theme, toggleTheme };
};
