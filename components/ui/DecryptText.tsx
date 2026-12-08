import React, { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "!@#$%^&*():{};|,.<>/?";
const CYCLES_PER_LETTER = 2;
const SHUFFLE_MS = 50;
const AUTO_REPEAT_MS = 5000;

interface DecryptTextProps {
	text: string;
	className?: string;
}

// Текст с эффектом «расшифровки»: перебор символов, затем фиксация букв слева направо
export const DecryptText: React.FC<DecryptTextProps> = ({ text, className = "" }) => {
	const [display, setDisplay] = useState(text);
	const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const scramble = useCallback(() => {
		let pos = 0;
		if (timerRef.current) clearInterval(timerRef.current);

		timerRef.current = setInterval(() => {
			const next = text
				.split("")
				.map((char, i) =>
					pos / CYCLES_PER_LETTER > i
						? char
						: CHARS[Math.floor(Math.random() * CHARS.length)],
				)
				.join("");
			setDisplay(next);
			pos++;
			if (pos >= text.length * CYCLES_PER_LETTER && timerRef.current) {
				clearInterval(timerRef.current);
			}
		}, SHUFFLE_MS);
	}, [text]);

	useEffect(() => {
		// Уважаем системную настройку «меньше движения»
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduced) return;

		scramble();
		const auto = setInterval(scramble, AUTO_REPEAT_MS);
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			clearInterval(auto);
		};
	}, [scramble]);

	return (
		<span className={className} onMouseEnter={scramble} aria-label={text}>
			{display}
		</span>
	);
};
