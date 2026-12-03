import { useState } from 'react';
import { ArrowUpRight, Code2, Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="py-20 lg:py-24 border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F2B705]">04. Projects</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Selected Builds
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Practical applications built to solve everyday tracking and task-management workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#101114] transition-all duration-200 hover:-translate-y-1 hover:border-zinc-700"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open interactive preview for ${project.title}`}
                className="relative block w-full overflow-hidden border-b border-zinc-800/80 bg-[#070709] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#101114] to-[#070709] p-6">
                    <Code2 className="h-8 w-8 text-[#F2B705]" aria-hidden="true" />
                    <span className="font-display text-lg font-semibold text-zinc-200">
                      {project.title}
                    </span>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-medium text-zinc-400">{project.meta}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F6]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#f7c839] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>{project.actionLabel}</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#070709] px-4 py-2 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-zinc-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
