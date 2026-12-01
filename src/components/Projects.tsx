import { ExternalLink } from "lucide-react"
import { featuredProjects, otherProjects, type Project } from "../data/projects"

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-lg border border-(--color-border) bg-(--color-surface) p-6 transition-colors hover:border-(--color-crab)"
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-lg font-semibold">{project.name}</h4>
        <ExternalLink
          size={16}
          className="shrink-0 text-(--color-ink-muted) transition-colors group-hover:text-(--color-crab)"
        />
      </div>
      <p className="mt-2 flex-1 text-sm text-(--color-ink-muted)">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-(--color-border) px-2.5 py-1 font-mono text-xs text-(--color-mangue)"
          >
            {tech}
          </li>
        ))}
      </ul>
    </a>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-mono text-sm text-(--color-mangue)">02. projetos</h2>
      <h3 className="mt-2 text-3xl font-bold">O que eu venho construindo</h3>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {otherProjects.length > 0 && (
        <div className="mt-10">
          <p className="text-sm text-(--color-ink-muted)">Outros projetos</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {otherProjects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-(--color-border) px-3 py-1.5 text-sm transition-colors hover:border-(--color-crab) hover:text-(--color-crab)"
                >
                  {project.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-(--color-ink-muted)">
            Mais em{" "}
            <a
              href="https://github.com/0x6c67dead"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-(--color-crab) underline-offset-4 hover:underline"
            >
              github.com/0x6c67dead
            </a>
            .
          </p>
        </div>
      )}
    </section>
  )
}
