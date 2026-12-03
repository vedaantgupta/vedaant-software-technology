import type { ProjectItem } from "@/types";
import { ProjectIllustrativeMockup } from "@/components/visuals/ProjectIllustrativeMockup";

interface ProjectCardProps {
  project: ProjectItem;
  showExtendedDetails?: boolean;
}

export function ProjectCard({
  project,
  showExtendedDetails = false,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600/30 hover:shadow-card-hover">
      <ProjectIllustrativeMockup
        variant={project.visualVariant}
        projectName={project.name}
      />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
              {project.industry}
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {project.engagementType}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-900">
            {project.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {project.summary}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            <span className="font-semibold text-slate-700">Role & Contribution: </span>
            {project.contribution}
          </p>

          {showExtendedDetails ? (
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
