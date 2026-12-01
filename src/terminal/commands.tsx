import type { ReactNode } from "react"
import { bio, identity } from "../data/profile"
import { featuredProjects, projects, type Project } from "../data/projects"
import { skillGroups } from "../data/skills"
import {
  Banner,
  Blank,
  ContactList,
  ErrorLine,
  GithubMore,
  HelpList,
  HomeList,
  Info,
  Muted,
  Ok,
  Paragraph,
  ProfileJson,
  ProjectBlock,
  ProjectList,
  SkillBranch,
  Title,
} from "./outputs"
import type { Script, Step } from "./useTerminal"

const HOME = "~"
const PROJECTS_DIR = "~/projetos"

const out = (node: ReactNode, delay?: number): Step => ({ kind: "out", node, delay })
const type = (text: string): Step => ({ kind: "type", text })
const cd = (to: string): Step => ({ kind: "cd", to })

// ---------------------------------------------------------------------------
// Roteiros

function bootSteps(): Step[] {
  return [
    cd(HOME),
    out(<Ok>conexão segura estabelecida</Ok>, 250),
    out(<Ok>carregando perfil de guest</Ok>, 300),
    out(<Banner />, 350),
    out(<Title />, 250),
    out(<Muted># do mangue de Pernambuco pro mundo 🦀</Muted>, 200),
  ]
}

function whoamiSteps(): Step[] {
  return [
    out(
      <p>
        <span className="text-(--color-crab)">{identity.user}</span>
        <span className="text-(--color-ink-muted)"> — {identity.name} · {identity.tagline.toLowerCase()}</span>
      </p>,
      150,
    ),
    out(<Blank />),
    out(<ProfileJson />, 200),
    out(<Blank />),
    ...bio.map((paragraph) => out(<Paragraph>{paragraph}</Paragraph>, 180)),
  ]
}

function runProjectSteps(project: Project): Step[] {
  return [
    out(<Info>iniciando {project.slug}...</Info>, 250),
    out(<Ok>pronto</Ok>, 450),
    out(<ProjectBlock project={project} />, 120),
  ]
}

function lsProjectsSteps(): Step[] {
  return [
    out(<ProjectList projects={projects} />, 120),
    out(<Blank />),
    out(<Muted># rode ./&lt;nome&gt; pra ver qualquer um deles</Muted>),
    out(<GithubMore />),
  ]
}

// Entra em ~/projetos, roda os destaques um a um e termina com um `ls` pro
// resto ficar à vista.
function projetosSteps(): Step[] {
  return [
    cd(PROJECTS_DIR),
    ...featuredProjects.flatMap((p) => [type(`./${p.slug}`), ...runProjectSteps(p)]),
    type("ls"),
    ...lsProjectsSteps(),
  ]
}

function skillsSteps(): Step[] {
  return skillGroups.map((group, i) => out(<SkillBranch group={group} last={i === skillGroups.length - 1} />, 150))
}

function contatoSteps(): Step[] {
  return [
    out(
      <Paragraph>
        Aberto a oportunidades CLT/PJ como desenvolvedor, trocas sobre segurança ofensiva/defensiva ou só um papo
        sobre o que você está estudando.
      </Paragraph>,
      150,
    ),
    out(<Blank />),
    out(<ContactList />, 150),
  ]
}

export const bootScript: Script = { command: "./init.sh", steps: bootSteps() }

export type MenuItem = { command: string; description: string; script: Script }

export const MENU: MenuItem[] = [
  { command: "whoami", description: "quem sou eu", script: { command: "whoami", steps: whoamiSteps() } },
  {
    command: "cd ~/projetos",
    description: "o que eu construí",
    script: { command: "cd ~/projetos", steps: projetosSteps() },
  },
  {
    command: "cat ~/skills.txt",
    description: "stack e estudos",
    script: { command: "cat ~/skills.txt", steps: skillsSteps() },
  },
  {
    command: "cat ~/contato.txt",
    description: "como me achar",
    script: { command: "cat ~/contato.txt", steps: contatoSteps() },
  },
]

// ---------------------------------------------------------------------------
// Comandos digitados livremente

function normalizePath(arg: string, cwd: string): string {
  const trimmed = arg.replace(/\/+$/, "") || "/"
  if (trimmed === "~" || trimmed === "/home/guest") return HOME
  if (trimmed === "..") return HOME
  if (trimmed === ".") return cwd
  if (trimmed.startsWith("~/") || trimmed.startsWith("/home/guest/")) {
    return `~/${trimmed.replace(/^(~|\/home\/guest)\//, "")}`
  }
  return cwd === HOME ? `~/${trimmed}` : `${cwd}/${trimmed}`
}

function catSteps(arg: string, cwd: string): Step[] {
  const path = normalizePath(arg, cwd)
  switch (path) {
    case "~/skills.txt":
      return skillsSteps()
    case "~/contato.txt":
      return contatoSteps()
    case "~/sobre.md":
      return bio.map((paragraph) => out(<Paragraph>{paragraph}</Paragraph>, 150))
    case "~/perfil.json":
      return [out(<ProfileJson />)]
    case "~/projetos":
      return [out(<ErrorLine>cat: {arg}: é um diretório</ErrorLine>, 0)]
    default:
      return [out(<ErrorLine>cat: {arg}: arquivo ou diretório inexistente</ErrorLine>, 0)]
  }
}

function lsSteps(arg: string | undefined, cwd: string): Step[] {
  const path = arg ? normalizePath(arg, cwd) : cwd
  if (path === HOME) return [out(<HomeList />, 0)]
  if (path === PROJECTS_DIR) return lsProjectsSteps()
  return [out(<ErrorLine>ls: não foi possível acessar '{arg}': arquivo ou diretório inexistente</ErrorLine>, 0)]
}

function cdSteps(arg: string | undefined, cwd: string): Step[] {
  const path = arg ? normalizePath(arg, cwd) : HOME
  if (path === HOME) return [cd(HOME)]
  if (path === PROJECTS_DIR) return [cd(PROJECTS_DIR), out(<Muted># dica: ls, ou ./&lt;nome&gt; pra rodar um projeto</Muted>, 0)]
  return [out(<ErrorLine>cd: {arg}: arquivo ou diretório inexistente</ErrorLine>, 0)]
}

function executeSteps(target: string, cwd: string): Step[] {
  const path = normalizePath(target, cwd)
  if (path === "~/init.sh") return bootSteps()
  const slug = path.startsWith(`${PROJECTS_DIR}/`) ? path.slice(PROJECTS_DIR.length + 1) : null
  const project = slug ? projects.find((p) => p.slug === slug) : undefined
  if (project) return runProjectSteps(project)
  return [out(<ErrorLine>bash: ./{target}: arquivo ou diretório inexistente</ErrorLine>, 0)]
}

export function resolveCommand(raw: string, cwd: string): Script {
  const command = raw.trim().replace(/\s+/g, " ")
  const [name, ...args] = command.split(" ")
  const reply = (steps: Step[]): Script => ({ command, steps })

  if (name.startsWith("./")) return reply(executeSteps(name.slice(2), cwd))

  switch (name) {
    case "help":
    case "ajuda":
      return reply([out(<HelpList />, 0), out(<Blank />), out(<Muted># tem mais coisa escondida por aí 🦀</Muted>)])
    case "whoami":
      return reply(whoamiSteps())
    case "projetos":
      return reply(projetosSteps())
    case "skills":
      return reply(skillsSteps())
    case "contato":
      return reply(contatoSteps())
    case "cd":
      return reply(cdSteps(args[0], cwd))
    case "ls":
    case "ll":
      return reply(lsSteps(args.find((a) => !a.startsWith("-")), cwd))
    case "cat":
      return reply(args[0] ? catSteps(args[0], cwd) : [out(<ErrorLine>cat: falta o nome do arquivo</ErrorLine>, 0)])
    case "pwd":
      return reply([out(<Muted>{cwd.replace(/^~/, "/home/guest")}</Muted>, 0)])
    case "echo":
      return reply([out(<p>{args.join(" ")}</p>, 0)])
    case "clear":
      return { command, steps: [], hideCommand: true }

    // easter eggs
    case "sudo":
      return reply([
        out(<Muted>[sudo] senha para guest: </Muted>, 400),
        out(<ErrorLine>guest não está no arquivo sudoers. Este incidente será reportado. 🦀</ErrorLine>, 900),
      ])
    case "rm":
      return reply(
        args.some((a) => a.startsWith("-") && a.includes("r"))
          ? [
              out(<Info>apagando /...</Info>, 300),
              out(<ErrorLine>brincadeira. aqui só tem leitura — boa tentativa, pentester.</ErrorLine>, 900),
            ]
          : [out(<ErrorLine>rm: permissão negada</ErrorLine>, 0)],
      )
    case "exit":
    case "logout":
      return reply([out(<Muted>não tem saída do mangue. digite help 🦀</Muted>, 0)])
    case "nmap":
      return reply([
        out(<Muted>Starting Nmap 7.95 ( https://nmap.org )</Muted>, 200),
        out(<Muted>Nmap scan report for crabg.dev</Muted>, 900),
        out(<Muted>PORT    STATE SERVICE</Muted>, 200),
        out(<Muted>443/tcp open  https</Muted>, 150),
        out(<Muted>Nmap done: 1 IP address (1 host up) — o resto é mangue.</Muted>, 300),
      ])
    case "vim":
    case "vi":
    case "nvim":
      return reply([out(<Muted>você entrou. boa sorte pra sair. (dica: :q!)</Muted>, 0)])
    default:
      return reply([out(<ErrorLine>bash: {name}: comando não encontrado — tente help</ErrorLine>, 0)])
  }
}
