import React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface BentoCardProps {
	children: React.ReactNode;
	className?: string;
	delay?: number;
	id?: string;
}

// Базовая карточка bento-сетки: плавное появление и акцентная рамка при наведении
export const BentoCard: React.FC<BentoCardProps> = ({
	children,
	className = "",
	delay = 0,
	id,
}) => (
	<motion.section
		id={id}
		initial={{ opacity: 0, y: 16 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true, margin: "-40px" }}
		transition={{ duration: 0.4, delay, ease: "easeOut" }}
		className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/70 p-5 md:rounded-3xl md:p-6 transition-colors duration-300 hover:border-accent/40 ${className}`}
	>
		{children}
	</motion.section>
);

interface CardLabelProps {
	icon: LucideIcon;
	children: React.ReactNode;
}

// Подпись карточки: иконка + заголовок капсом
export const CardLabel: React.FC<CardLabelProps> = ({ icon: Icon, children }) => (
	<h2 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
		<Icon size={14} className="text-accent" aria-hidden />
		{children}
	</h2>
);

// Тег технологии
export const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
	<span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
		{children}
	</span>
);
