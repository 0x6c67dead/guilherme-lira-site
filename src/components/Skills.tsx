import { skillGroups } from "../data/skills"

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-mono text-sm text-(--color-violet) [text-shadow:0_0_12px_var(--color-violet-soft)]">
        03. skills
      </h2>
      <h3 className="mt-2 text-3xl font-bold">Stack e áreas de estudo</h3>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-md border border-(--color-border) bg-(--color-surface) p-5"
          >
            <h4 className="font-mono text-sm text-(--color-crab)">{group.title}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-(--color-border) bg-(--color-bg-soft) px-3 py-1.5 text-sm transition-colors hover:border-(--color-violet) hover:shadow-[0_0_16px_-4px_var(--color-violet)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
