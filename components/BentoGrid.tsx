import React from "react";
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

// Раскладка bento: 1 колонка на мобилке, 2 на планшете, 4 на десктопе
export const BentoGrid: React.FC = () => (
	<main className="mx-auto grid w-full max-w-6xl auto-rows-[minmax(170px,auto)] grid-cols-1 gap-4 px-4 py-8 md:grid-cols-2 md:py-12 lg:grid-cols-4">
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
				delay={idx * 0.05}
				className={PROJECT_SPANS[idx] ?? ""}
			/>
		))}

		<EducationCard />
		<LanguagesCard />
	</main>
);
