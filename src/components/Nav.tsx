const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#skills", label: "Skills" },
  { href: "#contato", label: "Contato" },
]

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-bg)/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          data-text="CrabG.dev"
          className="glitch font-mono text-sm font-medium text-(--color-crab)"
        >
          CrabG<span className="text-(--color-ink-muted)">.dev</span>
        </a>
        <ul className="flex gap-6 font-mono text-sm text-(--color-ink-muted)">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-(--color-violet)">
                <span className="text-(--color-border)">./</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 font-mono text-xs text-(--color-violet) sm:flex">
          <span className="terminal-cursor h-2 w-2 rounded-full bg-(--color-violet)" aria-hidden="true" />
          online
        </div>
      </nav>
    </header>
  )
}
