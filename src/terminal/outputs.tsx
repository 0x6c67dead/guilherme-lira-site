import type { ReactNode } from "react"
import { contactChannels, GITHUB_URL } from "../data/contact"
import { identity, profileFields } from "../data/profile"
import type { Project } from "../data/projects"
import type { SkillGroup } from "../data/skills"
import { CRAB_BODY, CRAB_LEGS } from "./crab"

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

export function HomeList({ all = false }: { all?: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {all && (
        <>
          <span className="text-(--color-violet)">./</span>
          <span className="text-(--color-violet)">../</span>
          <span>.bash_history</span>
          <span className="text-(--color-crab-soft)">.flag.txt</span>
        </>
      )}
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

// ---------------------------------------------------------------------------
// Easter eggs

export function Pre({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <pre className={`overflow-x-auto whitespace-pre text-(--color-ink-muted) [font-variant-ligatures:none] ${className}`}>{children}</pre>
}

const PASSWD = [
  "root:x:0:0:root:/root:/bin/bash",
  "daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin",
  "http:x:33:33:http:/srv/http:/usr/bin/nologin",
  "crabg:x:1000:1000:Guilherme Lira:/home/crabg:/bin/zsh",
  "guest:x:1001:1001:visitante:/home/guest:/bin/bash",
  "caranguejo:x:1337:1337:anda de lado:/mangue:/usr/bin/andadelado",
]

export function PasswdFile() {
  return (
    <Pre>
      {PASSWD.map((line) => {
        const [user, ...rest] = line.split(":")
        return (
          <span key={user} className="block">
            <span className="text-(--color-crab)">{user}</span>:{rest.join(":")}
          </span>
        )
      })}
    </Pre>
  )
}

const HISTORY = [
  'git commit -m "fix"',
  'git commit -m "fix de verdade"',
  'git commit -m "agora vai"',
  "rm -rf node_modules && yarn",
  "nvim .",
  ":q",
  ":wq!",
  "sudo pacman -Syu        # sexta, 17h59",
  "kubectl get pods -A     # por que CrashLoopBackOff?",
  "nmap -sV 127.0.0.1",
  "python3 brute.py --host localhost",
  "echo 'esconde isso' > ~/.flag.txt",
  "history",
]

export function HistoryList() {
  return (
    <Pre>
      {HISTORY.map((cmd, i) => (
        <span key={cmd} className="block">
          <span className="text-(--color-violet)">{String(i + 1).padStart(4)}</span>
          {"  "}
          {cmd}
        </span>
      ))}
    </Pre>
  )
}

const CRAB_ART = [
  " (\\/)     (\\/)",
  "  \\/  ___  \\/",
  "   \\_(o o)_/",
  "   /\\_/=\\_/\\",
  "  /  /   \\  \\",
].join("\n")

const NEOFETCH_INFO: Array<[string, string]> = [
  ["OS", "Arch Linux x86_64"],
  ["Host", "mangue de Pernambuco"],
  ["WM", "Hyprland"],
  ["Terminal", "kitty"],
  ["Editor", "neovim (sim, eu sei sair)"],
  ["Shell", "zsh"],
  ["Stack", "React · Next.js · TypeScript"],
  ["Infra", "Docker · Kubernetes"],
  ["Uptime", "aprendendo desde sempre"],
]

export function Neofetch() {
  return (
    <div className="my-1 flex flex-col gap-4 sm:flex-row sm:gap-8">
      <pre className="text-(--color-crab) [font-variant-ligatures:none] [text-shadow:0_0_10px_var(--color-crab)]">{CRAB_ART}</pre>
      <div>
        <p>
          <span className="text-(--color-crab)">guest</span>@<span className="text-(--color-crab)">crabg</span>
        </p>
        <p className="text-(--color-ink-muted)">-----------</p>
        {NEOFETCH_INFO.map(([k, v]) => (
          <p key={k}>
            <span className="text-(--color-violet)">{k}</span>
            <span className="text-(--color-ink-muted)">: {v}</span>
          </p>
        ))}
        <p className="mt-2 flex gap-0">
          {["bg-(--color-bg-soft)", "bg-(--color-crab)", "bg-(--color-crab-soft)", "bg-(--color-violet)", "bg-(--color-violet-soft)", "bg-(--color-ink)"].map(
            (c) => (
              <span key={c} className={`inline-block h-4 w-6 ${c}`} />
            ),
          )}
        </p>
      </div>
    </div>
  )
}

// --- sl: o caranguejo atravessando a tela -----------------------------------

// `offset` negativo = ainda entrando pela esquerda (corta o começo das linhas).
export function CrabFrame({ offset, step }: { offset: number; step: number }) {
  const lines = [...CRAB_BODY, ...CRAB_LEGS[step % 2]].map((line) =>
    offset < 0 ? line.slice(-offset) : " ".repeat(offset) + line,
  )
  return (
    <pre className="overflow-hidden text-(--color-crab) [font-variant-ligatures:none] [text-shadow:0_0_10px_var(--color-crab)]">
      {lines.join("\n")}
    </pre>
  )
}

// --- docker ps ---------------------------------------------------------------

type Container = [id: string, image: string, command: string, created: string, status: string, ports: string, name: string]

const CONTAINERS: Container[] = [
  ["c4b9e1a7f00d", "crabg/portfolio:latest", '"yarn preview"', "2 days ago", "Up 2 days (healthy)", "0.0.0.0:443->443/tcp", "portfolio"],
  ["7e57c0ffee42", "postgres:17-alpine", '"docker-entrypoint.s…"', "2 days ago", "Up 2 days", "5432/tcp", "pautal-db"],
  ["deadbeef1337", "kalilinux/kali-rolling", '"/bin/bash"', "6 hours ago", "Up 6 hours", "", "pentest-lab"],
  ["0ddba11c0de5", "crabg/caranguejo:1337", '"./anda-de-lado"', "since 2004", "Up forever", "mangue:80->80/tcp", "caranguejo"],
]

const EXITED: Container[] = [
  ["abad1dea0000", "node:16", '"npm install"', "2 years ago", "Exited (137) 2 years ago", "", "legado-npm"],
]

const DOCKER_HEADER: Container = ["CONTAINER ID", "IMAGE", "COMMAND", "CREATED", "STATUS", "PORTS", "NAMES"]

export function DockerPs({ all }: { all: boolean }) {
  const rows = all ? [...CONTAINERS, ...EXITED] : CONTAINERS
  const widths = DOCKER_HEADER.map((_, col) => Math.max(...[DOCKER_HEADER, ...rows].map((r) => r[col].length)))
  const format = (row: Container) => row.map((cell, col) => cell.padEnd(widths[col] + 3)).join("").trimEnd()
  return (
    <Pre>
      <span className="block text-(--color-violet)">{format(DOCKER_HEADER)}</span>
      {rows.map((row) => (
        <span key={row[0]} className={`block ${row[4].startsWith("Exited") ? "text-(--color-crab-soft)" : ""}`}>
          {format(row)}
        </span>
      ))}
    </Pre>
  )
}

// --- ip a ----------------------------------------------------------------------

export function IpAddr() {
  const iface = (text: string) => <span className="text-(--color-crab)">{text}</span>
  const inet = (text: string) => <span className="text-(--color-violet)">{text}</span>
  return (
    <Pre>
      1: {iface("lo")}: &lt;LOOPBACK,UP,LOWER_UP&gt; mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000{"\n"}
      {"    "}link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00{"\n"}
      {"    "}inet {inet("127.0.0.1/8")} scope host lo{"\n"}
      2: {iface("mangue0")}: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc fq_codel state UP group default qlen 1000{"\n"}
      {"    "}link/ether c4:ab:be:ef:13:37 brd ff:ff:ff:ff:ff:ff{"\n"}
      {"    "}inet {inet("10.81.0.42/24")} brd 10.81.0.255 scope global dynamic mangue0{"\n"}
      3: {iface("docker0")}: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc noqueue state UP group default{"\n"}
      {"    "}link/ether 02:42:c0:ff:ee:00 brd ff:ff:ff:ff:ff:ff{"\n"}
      {"    "}inet {inet("172.17.0.1/16")} brd 172.17.255.255 scope global docker0{"\n"}
      4: {iface("tun0")}: &lt;POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP&gt; mtu 1500 qdisc fq_codel state UNKNOWN group default qlen 500{"\n"}
      {"    "}link/none{"\n"}
      {"    "}inet {inet("10.10.14.37/23")} scope global tun0
    </Pre>
  )
}

// --- curl crabg.dev ----------------------------------------------------------

const CURL_HEADERS = [
  "HTTP/2 200",
  "server: mangue/1.0",
  "content-type: text/html; charset=utf-8",
  "x-powered-by: caranguejo",
  "x-frame-options: DENY",
  "strict-transport-security: max-age=63072000",
]

export function CurlResponse({ headers, body }: { headers: boolean; body: boolean }) {
  const tag = (text: string) => <span className="text-(--color-violet)">{text}</span>
  return (
    <Pre>
      {headers && (
        <>
          {CURL_HEADERS.join("\n")}
          {body ? "\n\n" : ""}
        </>
      )}
      {body && (
        <>
          {tag("<!doctype html>")}{"\n"}
          {tag('<html lang="pt-BR">')}{"\n"}
          {"  "}{tag("<head>")}{tag("<title>")}Guilherme Lira · CrabG{tag("</title>")}{tag("</head>")}{"\n"}
          {"  "}{tag("<body>")}{"\n"}
          {"    "}{tag("<h1>")}Guilherme Lira{tag("</h1>")}{"\n"}
          {"    "}{tag("<p>")}Desenvolvedor full-stack · segurança ofensiva e defensiva{tag("</p>")}{"\n"}
          {"    "}<span className="text-(--color-crab)">&lt;!-- se você está lendo o código-fonte, já é dos meus. cat contato.txt --&gt;</span>{"\n"}
          {"  "}{tag("</body>")}{"\n"}
          {tag("</html>")}
        </>
      )}
    </Pre>
  )
}
