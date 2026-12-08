import React from "react";
import { ArrowUpRight, Briefcase, Code2 } from "lucide-react";
import { BentoCard, CardLabel, Chip } from "../ui/BentoCard";
import { EXPERIENCE } from "../../config/profile";
import { SKILLS } from "../../constants";
import { Project } from "../../types";

// Опыт работы
export const ExperienceCard: React.FC = () => (
	<BentoCard className="md:col-span-2 lg:row-span-2">
		<CardLabel icon={Briefcase}>Опыт работы</CardLabel>
		{EXPERIENCE.map((job) => (
			<article key={job.company}>
				<div className="flex flex-wrap items-baseline justify-between gap-2">
					<h3 className="text-xl font-semibold text-white">{job.company}</h3>
					<span className="text-sm text-zinc-500">{job.period}</span>
				</div>
				<p className="mt-1 text-accent">{job.role}</p>
				<ul className="mt-5 space-y-3">
					{job.points.map((point) => (
						<li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
							<span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
							{point}
						</li>
					))}
				</ul>
			</article>
		))}
	</BentoCard>
);

// Стек, сгруппированный по категориям
export const StackCard: React.FC = () => (
	<BentoCard delay={0.05} id="skills" className="md:col-span-2 lg:row-span-2">
		<CardLabel icon={Code2}>Стек</CardLabel>
		<div className="space-y-5">
			{SKILLS.map((group) => (
				<div key={group.name}>
					<p className="mb-2 text-xs text-zinc-500">{group.name}</p>
					<div className="flex flex-wrap gap-2">
						{group.skills.map((skill) => (
							<Chip key={skill}>{skill}</Chip>
						))}
					</div>
				</div>
			))}
		</div>
	</BentoCard>
);

interface ProjectCardProps {
	project: Project;
	className?: string;
	delay?: number;
}

// Карточка проекта: превью, описание, стек и ссылка (если есть)
export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className = "", delay }) => (
	<BentoCard delay={delay} className={`flex flex-col !p-0 ${className}`}>
		{project.image && (
			<div className="h-40 overflow-hidden">
				<img
					src={project.image}
					alt={project.title}
					loading="lazy"
					className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
				/>
			</div>
		)}
		<div className="flex flex-1 flex-col p-6">
			<div className="flex items-start justify-between gap-3">
				<h3 className="text-lg font-semibold text-white">{project.title}</h3>
				{project.link && (
					<a
						href={project.link}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`Открыть ${project.title}`}
						className="rounded-full p-1 text-zinc-400 transition-colors hover:text-accent"
					>
						<ArrowUpRight size={18} />
					</a>
				)}
			</div>
			<p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>
			<div className="mt-4 flex flex-wrap gap-2">
				{project.tech.map((tech) => (
					<Chip key={tech}>{tech}</Chip>
				))}
			</div>
		</div>
	</BentoCard>
);
