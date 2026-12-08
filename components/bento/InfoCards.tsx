import React from "react";
import { GraduationCap, Languages, Mail, MapPin } from "lucide-react";
import { BentoCard, CardLabel } from "../ui/BentoCard";
import { DecryptText } from "../ui/DecryptText";
import { COURSES, EDUCATION, LANGUAGES, PROFILE } from "../../config/profile";

// Фирменная карточка с анимацией PHENOMEN
export const BrandCard: React.FC = () => (
	<BentoCard delay={0.05} className="flex items-center justify-center md:col-span-2">
		<DecryptText
			text="PHENOMEN"
			className="cursor-default select-none font-mono text-5xl font-black tracking-tighter text-white sm:text-6xl"
		/>
	</BentoCard>
);

// Стаж — крупная цифра
export const StatCard: React.FC = () => (
	<BentoCard delay={0.1} className="flex flex-col justify-end">
		<p className="text-5xl font-bold tracking-tight text-white">{PROFILE.experienceYears}</p>
		<p className="mt-2 text-sm text-zinc-400">года коммерческой разработки</p>
	</BentoCard>
);

// Контакты
export const ContactCard: React.FC = () => (
	<BentoCard delay={0.15} id="contact" className="flex flex-col justify-between gap-4">
		<CardLabel icon={Mail}>Контакты</CardLabel>
		<div className="space-y-3 text-sm">
			<a
				href={`mailto:${PROFILE.email}`}
				className="block break-all font-medium text-white transition-colors hover:text-accent"
			>
				{PROFILE.email}
			</a>
			<p className="flex items-center gap-1.5 text-zinc-400">
				<MapPin size={14} aria-hidden /> {PROFILE.location}
			</p>
		</div>
	</BentoCard>
);

// Образование и курсы
export const EducationCard: React.FC = () => (
	<BentoCard className="md:col-span-2">
		<CardLabel icon={GraduationCap}>Образование и курсы</CardLabel>
		<p className="font-semibold text-white">{EDUCATION.place}</p>
		<p className="text-sm text-zinc-400">
			{EDUCATION.speciality} · {EDUCATION.years}
		</p>
		<ul className="mt-4 space-y-2 text-sm">
			{COURSES.map((course) => (
				<li key={course.title} className="flex justify-between gap-4">
					<span className="text-zinc-200">{course.title}</span>
					<span className="shrink-0 text-zinc-500">{course.school}</span>
				</li>
			))}
		</ul>
	</BentoCard>
);

// Языки
export const LanguagesCard: React.FC = () => (
	<BentoCard delay={0.05} className="md:col-span-2">
		<CardLabel icon={Languages}>Языки</CardLabel>
		<ul className="grid grid-cols-3 gap-3">
			{LANGUAGES.map((lang) => (
				<li key={lang.name} className="rounded-2xl bg-white/[0.04] p-4">
					<p className="text-xs text-zinc-500">{lang.name}</p>
					<p className="mt-1 font-semibold text-white">{lang.level}</p>
				</li>
			))}
		</ul>
	</BentoCard>
);
