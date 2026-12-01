import { ArrowDown, Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons"

// TODO(guilherme): confirmar/ajustar links reais antes de publicar.
const socials = [
  { href: "https://github.com/0x6c67dead", label: "GitHub", icon: GithubIcon },
  { href: "https://linkedin.com/in/TODO", label: "LinkedIn", icon: LinkedinIcon },
  { href: "mailto:TODO@example.com", label: "Email", icon: Mail },
]

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-5xl flex-col justify-center px-6 pt-28 pb-20 md:min-h-[90vh]">
      <p className="font-mono text-sm text-(--color-mangue)">oi, eu sou</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Guilherme Lira
      </h1>
      <p className="mt-2 font-mono text-lg text-(--color-crab)">@CrabG</p>
      <p className="mt-6 max-w-2xl text-lg text-(--color-ink-muted)">
        Desenvolvedor full-stack construindo produtos com React, Next.js e
        TypeScript — e estudando segurança ofensiva na base, da mão nos
        sockets TCP até cifras clássicas. Aqui eu documento o que construo e
        o que estou aprendendo pelo caminho.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projetos"
          className="rounded-md bg-(--color-crab) px-5 py-2.5 text-sm font-semibold text-(--color-bg) transition-opacity hover:opacity-90"
        >
          Ver projetos
        </a>
        <div className="flex gap-3">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-md border border-(--color-border) p-2.5 text-(--color-ink-muted) transition-colors hover:border-(--color-crab) hover:text-(--color-crab)"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <a
        href="#sobre"
        aria-label="Rolar para a seção sobre"
        className="mt-16 hidden animate-bounce text-(--color-ink-muted) md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
