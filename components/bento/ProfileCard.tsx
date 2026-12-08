import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { BentoCard } from "../ui/BentoCard";
import { ThemeToggle } from "../ui/ThemeToggle";
import { PROFILE } from "../../config/profile";

// Главная карточка: кто я, чем занимаюсь, основные действия
export const ProfileCard: React.FC = () => (
	<BentoCard className="flex flex-col justify-between gap-8 md:col-span-2 lg:row-span-2 lg:p-8">
		<div className="flex items-center gap-4">
			<img
				src={PROFILE.avatar}
				alt={PROFILE.name}
				width={56}
				height={56}
				className="h-14 w-14 rounded-2xl object-cover"
			/>
			<span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
				<span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
				{PROFILE.status}
			</span>
			<div className="ml-auto">
				<ThemeToggle />
			</div>
		</div>

		<div>
			<h1 className="text-4xl font-bold tracking-tight text-fg md:text-5xl">
				{PROFILE.name}
			</h1>
			<p className="mt-2 text-lg text-body">
				{PROFILE.role} <span className="text-accent">· {PROFILE.stack}</span>
			</p>
			<p className="mt-4 max-w-xl leading-relaxed text-muted">{PROFILE.about}</p>
		</div>

		<div className="flex flex-col gap-3 sm:flex-row">
			<a
				href={`mailto:${PROFILE.email}`}
				className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			>
				Написать мне <ArrowUpRight size={16} aria-hidden />
			</a>
			<a
				href={PROFILE.resumeUrl}
				download={PROFILE.resumeFileName}
				className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold text-body transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			>
				Скачать резюме <Download size={16} aria-hidden />
			</a>
		</div>
	</BentoCard>
);
