import { contactChannels } from "../data/contact"
import { bio, identity } from "../data/profile"
import { projects } from "../data/projects"
import { skillGroups } from "../data/skills"
import { localize, makeTr, useLang } from "../i18n"

// Versão em texto corrido de tudo que o terminal mostra, fora da tela:
// buscadores e leitores de tela leem o conteúdo sem ter que "jogar" o
// terminal.
export function SiteContent() {
  const lang = useLang()
  const tr = makeTr(lang)
  return (
    <div className="sr-only">
      <h1>
        {identity.name} ({identity.alias})
      </h1>
      <p>{identity.tagline[lang]}</p>

      <h2>{tr("Sobre", "About")}</h2>
      {bio[lang].map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}

      <h2>{tr("Projetos", "Projects")}</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <a href={p.href}>{p.name}</a>: {p.description[lang]} Stack:{" "}
            {p.stack.map((item) => localize(item, lang)).join(", ")}.
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      {skillGroups[lang].map((g) => (
        <p key={g.title}>
          {g.title}: {g.items.join(", ")}.
        </p>
      ))}

      <h2>{tr("Contato", "Contact")}</h2>
      <ul>
        {contactChannels.map((c) => (
          <li key={c.id}>
            <a href={c.href}>
              {c.label}: {c.display}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
