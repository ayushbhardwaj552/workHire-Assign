import { ExternalLink, FolderGit2, Github } from 'lucide-react';

export default function ProjectsSection({ projects }) {
  if (!Array.isArray(projects) || projects.length === 0) return null;

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
          <FolderGit2 className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Projects</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <article
            key={`${project.title}-${idx}`}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/35 hover:bg-card-hover"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                {project.title && (
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                )}

                <div className="flex flex-shrink-0 items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title || 'Project'} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-surface text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title || 'Project'} live demo`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-surface text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {project.description && (
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              )}
            </div>

            {Array.isArray(project.technologies) && project.technologies.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
