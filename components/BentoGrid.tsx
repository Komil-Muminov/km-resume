import React from "react";
import { Landmark, LayoutDashboard, Truck } from "lucide-react";
import { ProfileCard } from "./bento/ProfileCard";
import {
	BrandCard,
	ContactCard,
	EducationCard,
	LanguagesCard,
	StatCard,
} from "./bento/InfoCards";
import { ExperienceCard, ProjectCard, StackCard } from "./bento/WorkCards";
import { PROJECTS } from "../constants";

// Ширина карточек проектов: первый (флагман) шире остальных
const PROJECT_SPANS = ["md:col-span-2", "", ""];
// Иконки проектов по порядку: логистика, госпроекты, дашборд
const PROJECT_ICONS = [Truck, Landmark, LayoutDashboard];

// Раскладка bento: 1 колонка на мобилке, 2 на планшете, 4 на десктопе
export const BentoGrid: React.FC = () => (
	<main className="mx-auto grid w-full max-w-6xl auto-rows-[minmax(150px,auto)] grid-cols-1 gap-3 px-3 py-6 md:gap-4 md:px-4 md:grid-cols-2 md:py-12 lg:grid-cols-4">
		<ProfileCard />
		<BrandCard />
		<StatCard />
		<ContactCard />

		<ExperienceCard />
		<StackCard />

		{PROJECTS.map((project, idx) => (
			<ProjectCard
				key={project.id}
				project={project}
				id={idx === 0 ? "projects" : undefined}
				icon={PROJECT_ICONS[idx]}
				delay={idx * 0.05}
				className={PROJECT_SPANS[idx] ?? ""}
			/>
		))}

		<EducationCard />
		<LanguagesCard />
	</main>
);
