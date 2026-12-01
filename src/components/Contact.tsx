import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons"

// TODO(guilherme): confirmar/ajustar links reais antes de publicar.
const channels = [
  { href: "mailto:TODO@example.com", label: "TODO@example.com", icon: Mail },
  { href: "https://github.com/0x6c67dead", label: "github.com/0x6c67dead", icon: GithubIcon },
  { href: "https://linkedin.com/in/TODO", label: "linkedin.com/in/TODO", icon: LinkedinIcon },
]

export function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-mono text-sm text-(--color-mangue)">04. contato</h2>
      <h3 className="mt-2 text-3xl font-bold">Bora conversar?</h3>
      <p className="mt-4 max-w-2xl text-(--color-ink-muted)">
        Aberto a oportunidades CLT/PJ como desenvolvedor, trocas sobre
        segurança ofensiva ou só um papo sobre o que você está estudando.
      </p>
      <ul className="mt-8 flex flex-col gap-3">
        {channels.map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex w-fit items-center gap-3 font-mono text-sm text-(--color-ink-muted) transition-colors hover:text-(--color-crab)"
            >
              <Icon size={18} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
