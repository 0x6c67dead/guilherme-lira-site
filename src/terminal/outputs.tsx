import type { ReactNode } from "react"
import { contactChannels, GITHUB_URL } from "../data/contact"
import { identity, profileFields } from "../data/profile"
import type { Project } from "../data/projects"
import type { SkillGroup } from "../data/skills"

// Lettering gerado à mão num bitmap 5x5 (bloco sólido), no espírito do
// banner do brute.py — sem depender de figlet/pyfiglet.
const BEM_VINDO_ART = [
  "████  █████ █   █       █   █ █████ █   █ ████   ███   █  ███  █",
  "█   █ █     ██ ██       █   █   █   ██  █ █   █ █   █ █  █   █  █",
  "████  ███   █ █ █ █████  █ █    █   █ █ █ █   █ █   █ █  █████  █",
  "█   █ █     █   █        █ █    █   █  ██ █   █ █   █ █  █   █  █",
  "████  █████ █   █         █   █████ █   █ ████   ███   █ █   █ █",
].join("\n")

export function Banner() {
  return (
    <pre
      aria-label="Bem-vindo(a)"
      className="my-3 overflow-x-auto text-[7px] leading-[9px] text-(--color-crab) [text-shadow:0_0_12px_var(--color-crab)] sm:text-xs sm:leading-4"
    >
      {BEM_VINDO_ART}
    </pre>
  )
}

export function Title() {
  return (
    <div className="my-2">
      <p data-text={identity.name} className="glitch text-2xl font-bold tracking-tight text-(--color-ink) sm:text-3xl">
        {identity.name}
      </p>
      <p className="text-(--color-crab)">@{identity.alias}</p>
      <p className="mt-1 text-(--color-ink-muted)">{identity.tagline}</p>
    </div>
  )
}

export function Ok({ children }: { children: ReactNode }) {
  return (
    <p>
      <span className="text-(--color-violet)">[ ok ]</span> <span className="text-(--color-ink-muted)">{children}</span>
    </p>
  )
}

export function Info({ children }: { children: ReactNode }) {
  return (
    <p>
      <span className="text-(--color-crab)">[ * ]</span> <span className="text-(--color-ink-muted)">{children}</span>
    </p>
  )
}

export function Muted({ children }: { children: ReactNode }) {
  return <p className="text-(--color-ink-muted)">{children}</p>
}

export function ErrorLine({ children }: { children: ReactNode }) {
  return <p className="text-(--color-crab-soft)">{children}</p>
}

export function Blank() {
  return <p aria-hidden="true">&nbsp;</p>
}

export function TermLink({ href, children }: { href: string; children: ReactNode }) {
  const external = !href.startsWith("mailto:")
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="text-(--color-crab) underline-offset-4 hover:underline"
    >
      {children}
    </a>
  )
}

function JsonValue({ value }: { value: string | string[] }) {
  const str = (s: string) => <span className="text-(--color-crab)">"{s}"</span>
  if (!Array.isArray(value)) return str(value)
  return (
    <span className="text-(--color-ink-muted)">
      [
      {value.map((item, i) => (
        <span key={item}>
          {str(item)}
          {i < value.length - 1 ? ", " : ""}
        </span>
      ))}
      ]
    </span>
  )
}

export function ProfileJson() {
  return (
    <div className="my-1 overflow-x-auto">
      <span className="text-(--color-ink-muted)">{"{"}</span>
      {profileFields.map(({ key, value }, i) => (
        <div key={key} className="whitespace-nowrap pl-4">
          <span className="text-(--color-violet)">"{key}"</span>
          <span className="text-(--color-ink-muted)">: </span>
          <JsonValue value={value} />
          {i < profileFields.length - 1 && <span className="text-(--color-ink-muted)">,</span>}
        </div>
      ))}
      <span className="text-(--color-ink-muted)">{"}"}</span>
    </div>
  )
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p className="my-1 max-w-3xl text-(--color-ink-muted)">{children}</p>
}

export function ProjectBlock({ project }: { project: Project }) {
  const hrefLabel = project.href?.includes("github.com") ? "repositório" : "plataforma"
  return (
    <div className="my-2 border-l-2 border-(--color-crab) pl-4">
      <p className="font-semibold text-(--color-ink)">{project.name}</p>
      <p className="mt-1 max-w-3xl text-(--color-ink-muted)">{project.description}</p>
      <p className="mt-1 text-xs text-(--color-violet)">stack: {project.stack.join(" · ")}</p>
      <p className="mt-1 flex flex-wrap gap-x-5">
        {project.href && <TermLink href={project.href}>{hrefLabel} ↗</TermLink>}
        {project.repoHref && <TermLink href={project.repoHref}>código ↗</TermLink>}
      </p>
    </div>
  )
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {projects.map((p) =>
        p.featured ? (
          <span key={p.slug} className="text-(--color-crab)">
            {p.slug}*
          </span>
        ) : (
          <a
            key={p.slug}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="text-(--color-violet) underline-offset-4 hover:underline"
          >
            {p.slug}/
          </a>
        ),
      )}
    </div>
  )
}

export function HomeList() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      <span className="text-(--color-violet)">projetos/</span>
      <span className="text-(--color-crab)">init.sh*</span>
      <span>contato.txt</span>
      <span>perfil.json</span>
      <span>skills.txt</span>
      <span>sobre.md</span>
    </div>
  )
}

export function SkillBranch({ group, last }: { group: SkillGroup; last: boolean }) {
  return (
    <div>
      <p>
        <span className="text-(--color-ink-muted)">{last ? "└── " : "├── "}</span>
        <span className="text-(--color-crab)">{group.title}</span>
      </p>
      <div className="flex">
        <span className="w-[4ch] shrink-0 text-(--color-ink-muted)">{last ? "" : "│"}</span>
        <span className="text-(--color-ink-muted)">{group.items.join(" · ")}</span>
      </div>
    </div>
  )
}

export function ContactList() {
  return (
    <div className="my-1 space-y-1">
      {contactChannels.map(({ id, label, href, display }) => (
        <p key={id} className="flex gap-3">
          <span className="w-[9ch] shrink-0 text-(--color-violet)">{label.toLowerCase()}</span>
          <span className="text-(--color-ink-muted)">→</span>
          <TermLink href={href}>{display}</TermLink>
        </p>
      ))}
    </div>
  )
}

export function GithubMore() {
  return (
    <Muted>
      # mais em <TermLink href={GITHUB_URL}>github.com/0x6c67dead</TermLink>
    </Muted>
  )
}

const HELP_ENTRIES: Array<[string, string]> = [
  ["whoami", "quem é o crabg"],
  ["cd ~/projetos", "entra nos projetos e roda os destaques"],
  ["ls", "lista o diretório atual"],
  ["./<projeto>", "roda um projeto (dentro de ~/projetos)"],
  ["cat skills.txt", "stack e áreas de estudo"],
  ["cat contato.txt", "como falar comigo"],
  ["./init.sh", "volta pra tela inicial"],
  ["clear", "limpa a tela"],
]

export function HelpList() {
  return (
    <div className="my-1 space-y-0.5">
      {HELP_ENTRIES.map(([cmd, desc]) => (
        <p key={cmd} className="flex gap-3">
          <span className="w-[16ch] shrink-0 text-(--color-crab)">{cmd}</span>
          <span className="text-(--color-ink-muted)">{desc}</span>
        </p>
      ))}
    </div>
  )
}
