import type { ProjectEntry } from "../data/profile";

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article
      data-testid="project-card"
      data-featured={project.featured ? "true" : "false"}
      className={`relative flex flex-col gap-3 rounded-lg border p-6 transition hover:border-emerald-500 dark:hover:border-emerald-400 ${
        project.featured
          ? "border-emerald-500/60 bg-emerald-500/5 md:col-span-2"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {project.title}
      </h3>
      {project.stack.length > 0 && (
        <div className="flex flex-wrap gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      )}
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{project.description}</p>
      <div className="mt-auto pt-2">
        {/* after:inset-0 stretches this link over the whole card */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View on GitHub: ${project.title}`}
          className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition after:absolute after:inset-0 after:rounded-lg hover:border-emerald-500 hover:text-emerald-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
        >
          View on GitHub
        </a>
      </div>
    </article>
  );
}
