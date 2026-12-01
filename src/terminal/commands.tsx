import type { ReactNode } from "react"
import { bio, identity } from "../data/profile"
import { featuredProjects, projects, type Project } from "../data/projects"
import { skillGroups } from "../data/skills"
import {
  Banner,
  Blank,
  ContactList,
  CrabFrame,
  CurlResponse,
  DockerPs,
  ErrorLine,
  GithubMore,
  HelpList,
  HistoryList,
  HomeList,
  IpAddr,
  Neofetch,
  PasswdFile,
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
import { CRAB_WIDTH } from "./crab"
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

// Desliga (mensagens no estilo systemd), fica um tempo com a tela preta só
// com o cursor piscando e liga de novo digitando o ./init.sh.
function rebootSteps(): Step[] {
  return [
    out(<Muted>Broadcast message from guest@crabg: o sistema vai reiniciar AGORA!</Muted>, 200),
    out(<Ok>Parando os serviços do portfólio</Ok>, 500),
    out(<Ok>Salvando o estado do caranguejo</Ok>, 400),
    out(<Ok>Desmontando /mangue</Ok>, 400),
    out(<Muted>reboot: Restarting system</Muted>, 600),
    { kind: "wait", ms: 500 },
    { kind: "clear" },
    { kind: "wait", ms: 1800 },
    cd(HOME),
    type("./init.sh"),
    ...bootSteps(),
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
  if (trimmed.startsWith("/")) return trimmed
  return cwd === HOME ? `~/${trimmed}` : `${cwd}/${trimmed}`
}

// CTF de bolso: `ls -a` revela o arquivo, o `history` dá a dica, e o
// conteúdo vem em base64 pra quem souber decodificar.
const FLAG = "CrabG{v0c3_4ch0u_0_c4r4ngu3j0} -- manda um print no contato"
const FLAG_B64 = btoa(FLAG)

function decodeBase64(value: string): string | null {
  try {
    return atob(value.trim())
  } catch {
    return null
  }
}

function catSteps(arg: string, cwd: string): Step[] {
  const path = normalizePath(arg, cwd)
  switch (path) {
    case "/etc/passwd":
      return [out(<PasswdFile />, 0), out(<Blank />), out(<Muted># sem hashes aqui — elas moram no /etc/shadow</Muted>, 300)]
    case "/etc/shadow":
      return [
        out(<ErrorLine>cat: /etc/shadow: permissão negada</ErrorLine>, 0),
        out(<Muted># você não é root. ainda. 🦀</Muted>, 500),
      ]
    case "/etc/hostname":
      return [out(<p>crabg</p>, 0)]
    case "~/.bash_history":
      return [out(<HistoryList />, 0)]
    case "~/.flag.txt":
      return [out(<p className="break-all text-(--color-crab-soft)">{FLAG_B64}</p>, 0)]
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

function lsSteps(arg: string | undefined, cwd: string, all: boolean): Step[] {
  const path = arg ? normalizePath(arg, cwd) : cwd
  if (path === HOME) return [out(<HomeList all={all} />, 0)]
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

const ENV: Record<string, string> = {
  USER: "guest",
  HOME: "/home/guest",
  SHELL: "/bin/bash",
  HOSTNAME: "crabg",
}

function expandVars(text: string, cwd: string): string {
  return text.replace(/\$\{?(\w+)\}?/g, (_, name: string) =>
    name === "PWD" ? cwd.replace(/^~/, "/home/guest") : (ENV[name] ?? ""),
  )
}

const denied = (msg: ReactNode, quip: ReactNode): Step[] => [
  out(<ErrorLine>{msg}</ErrorLine>, 0),
  out(<Muted>{quip}</Muted>, 500),
]

// Comandos que precisam olhar a linha inteira (pipes, fork bomb, reverse
// shell) antes de quebrar em nome + argumentos.
function resolveRawLine(command: string): Step[] | null {
  if (command.includes(":(){")) {
    return denied("-bash: fork: recurso temporariamente indisponível", "# ulimit configurado. boa tentativa 🦀")
  }
  if (/\/dev\/tcp|\b(nc|ncat|netcat)\b.*\s-(e|c|l)|bash -i/.test(command)) {
    return denied(
      "conexão recusada",
      <># gostei do estilo. se quer um shell comigo: cat contato.txt</>,
    )
  }
  if (!command.includes("|")) return null

  const [left, right] = command.split("|").map((part) => part.trim())
  if (right === "base64 -d" || right === "base64 --decode") {
    const echoed = left.match(/^echo\s+['"]?([^'"]*)['"]?$/)
    const source = /^cat\s+(~\/)?\.flag\.txt$/.test(left) ? FLAG_B64 : echoed?.[1]
    const decoded = source !== undefined ? decodeBase64(source) : null
    if (decoded === null) return [out(<ErrorLine>base64: entrada inválida</ErrorLine>, 0)]
    if (decoded === FLAG) {
      return [
        out(<p className="text-(--color-crab) [text-shadow:0_0_10px_var(--color-crab)]">{decoded}</p>, 300),
        out(<Blank />),
        out(<Ok>flag capturada. você tem o espírito 🦀</Ok>, 400),
      ]
    }
    return [out(<p className="break-all">{decoded}</p>, 0)]
  }
  return [out(<ErrorLine>bash: pipes ainda não chegaram no mangue — o caranguejo é simples 🦀</ErrorLine>, 0)]
}

// sl: o trem do `sl` original (que passa quando você erra o `ls`) virou um
// caranguejo atravessando o terminal de lado.
const SL_FRAME_MS = 45
const SL_COLUMN_STEP = 2

function slSteps(): Step[] {
  // Largura aproximada em colunas da área do terminal (Fira Code ≈ 0.6em).
  const columns = Math.max(30, Math.floor((window.innerWidth - 64) / 8.4))
  const frames = []
  for (let offset = -CRAB_WIDTH, i = 0; offset <= columns; offset += SL_COLUMN_STEP, i++) {
    frames.push(<CrabFrame offset={offset} step={i} />)
  }
  frames.push(null)
  return [
    { kind: "frames", frames, interval: SL_FRAME_MS },
    out(<Muted># o caranguejo passou. ele anda de lado, mas sempre chega no destino 🦀</Muted>, 200),
    out(<Muted># (você quis dizer ls?)</Muted>, 300),
  ]
}

const LOCAL_HOSTS = /^(https?:\/\/)?(www\.)?(crabg(\.dev)?|localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/

function curlSteps(args: string[]): Step[] {
  const url = args.find((a) => !a.startsWith("-"))
  if (!url) return [out(<ErrorLine>curl: try 'curl --help' for more information</ErrorLine>, 0)]
  if (!LOCAL_HOSTS.test(url)) {
    const host = url.replace(/^https?:\/\//, "").split("/")[0]
    return denied(`curl: (6) Could not resolve host: ${host}`, "# daqui de dentro do mangue só dá pra ver o crabg.dev")
  }
  const headOnly = args.includes("-I") || args.includes("--head")
  const withHeaders = headOnly || args.includes("-i") || args.includes("--include")
  return [out(<CurlResponse headers={withHeaders} body={!headOnly} />, 400)]
}

function dockerSteps(args: string[]): Step[] {
  const [sub, ...rest] = args
  if (!sub) return [out(<Muted>Usage: docker [OPTIONS] COMMAND — tente docker ps</Muted>, 0)]
  if (sub === "ps" || (sub === "container" && rest[0] === "ls")) {
    const all = rest.includes("-a") || rest.includes("--all")
    return [out(<DockerPs all={all} />, 300)]
  }
  // Qualquer outra coisa (run, exec, rm, stop...) mexeria no daemon.
  return [
    out(
      <ErrorLine>
        permission denied while trying to connect to the Docker daemon socket at unix:///var/run/docker.sock
      </ErrorLine>,
      300,
    ),
    out(<Muted># guest não está no grupo docker — e ainda bem: grupo docker = root na máquina 🦀</Muted>, 500),
  ]
}

function ipSteps(args: string[]): Step[] {
  const sub = args[0]
  if (sub && ["a", "addr", "address"].includes(sub)) return [out(<IpAddr />, 150)]
  return [out(<Muted>Usage: ip [ OPTIONS ] OBJECT {"{ COMMAND | help }"} — tente ip a</Muted>, 0)]
}

export function resolveCommand(raw: string, cwd: string): Script {
  const command = raw.trim().replace(/\s+/g, " ")
  const [name, ...args] = command.split(" ")
  const reply = (steps: Step[]): Script => ({ command, steps })

  const rawSteps = resolveRawLine(command)
  if (rawSteps) return reply(rawSteps)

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
    case "la": {
      const all = name !== "ls" || args.some((a) => /^-\w*a/.test(a))
      return reply(lsSteps(args.find((a) => !a.startsWith("-")), cwd, all))
    }
    case "cat":
      return reply(args[0] ? catSteps(args[0], cwd) : [out(<ErrorLine>cat: falta o nome do arquivo</ErrorLine>, 0)])
    case "pwd":
      return reply([out(<Muted>{cwd.replace(/^~/, "/home/guest")}</Muted>, 0)])
    case "echo":
      return reply([out(<p>{expandVars(args.join(" "), cwd).replace(/^['"]|['"]$/g, "")}</p>, 0)])
    case "clear":
      return { command, steps: [], hideCommand: true }
    case "history":
      return reply([out(<HistoryList />, 0)])
    case "date":
      return reply([out(<p>{new Date().toLocaleString("pt-BR", { dateStyle: "full", timeStyle: "medium" })}</p>, 0)])
    case "id":
      return reply([out(<p>uid=1001(guest) gid=1001(guest) grupos=1001(guest),1337(mangue)</p>, 0)])
    case "hostname":
      return reply([out(<p>crabg</p>, 0)])
    case "uname":
      return reply([
        out(<p>{args.includes("-a") ? "Linux crabg 6.17.3-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux" : "Linux"}</p>, 0),
      ])
    case "sl":
      return reply(slSteps())
    case "curl":
      return reply(curlSteps(args))
    case "docker":
      return reply(dockerSteps(args))
    case "ip":
      return reply(ipSteps(args))
    case "ifconfig":
      return reply(denied("bash: ifconfig: comando não encontrado", "# isso é Arch, o net-tools nem vem instalado. use ip a"))
    case "neofetch":
    case "fastfetch":
      return reply([out(<Neofetch />, 200)])

    // easter eggs
    case "sudo":
      if (args[0] === "reboot") return reply(rebootSteps())
      return reply([
        out(<Muted>[sudo] senha para guest: </Muted>, 400),
        out(<ErrorLine>guest não está no arquivo sudoers. Este incidente será reportado. 🦀</ErrorLine>, 900),
      ])
    case "su":
      return reply([
        out(<Muted>Senha: </Muted>, 400),
        out(<ErrorLine>su: Falha de autenticação</ErrorLine>, 1200),
        out(<Muted># root aqui só o caranguejo-rei</Muted>, 300),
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
    case "chmod":
    case "chown":
      return reply(denied(`${name}: operação não permitida`, "# guest só olha, não mexe"))
    case "exit":
    case "logout":
      return reply([out(<Muted>não tem saída do mangue. digite help 🦀</Muted>, 0)])
    case "reboot":
      return reply(rebootSteps())
    case "shutdown":
    case "poweroff":
      return reply(denied(`${name}: acesso negado`, "# e eu preciso desse site no ar"))
    case "ssh": {
      const host = args.find((a) => !a.startsWith("-"))?.split("@").pop() ?? "crabg.dev"
      return reply([
        out(<Muted>conectando em {host}:22...</Muted>, 200),
        out(<ErrorLine>ssh: connect to host {host} port 22: Connection refused</ErrorLine>, 1400),
        out(<Muted># o único acesso remoto liberado é o contato → cat contato.txt</Muted>, 400),
      ])
    }
    case "ping": {
      const host = args.find((a) => !a.startsWith("-")) ?? "crabg.dev"
      const times = Array.from({ length: 4 }, () => (0.3 + Math.random() * 0.4).toFixed(3))
      return reply([
        out(<Muted>PING {host} (127.0.1.337) 56(84) bytes de dados.</Muted>, 0),
        ...times.map((t, i) =>
          out(<p>64 bytes de mangue ({host}): icmp_seq={i + 1} ttl=64 tempo={t} ms</p>, 1000),
        ),
        out(<Blank />, 300),
        out(<Muted>--- estatísticas de {host} ---</Muted>),
        out(<Muted>4 pacotes transmitidos, 4 recebidos, 0% de perda — o caranguejo tá vivo</Muted>),
      ])
    }
    case "nmap":
      return reply([
        out(<Muted>Starting Nmap 7.95 ( https://nmap.org )</Muted>, 200),
        out(<Muted>Nmap scan report for crabg.dev</Muted>, 900),
        out(<Muted>PORT    STATE SERVICE</Muted>, 200),
        out(<Muted>443/tcp open  https</Muted>, 150),
        out(<Muted>Nmap done: 1 IP address (1 host up) — o resto é mangue.</Muted>, 300),
      ])
    case "john":
    case "hashcat":
    case "hydra":
      return reply([
        out(<Info>carregando rockyou.txt (14.344.391 senhas)...</Info>, 300),
        out(<Info>testando... 12% · 47% · 89%</Info>, 1200),
        out(<Ok>senha encontrada: hunter2</Ok>, 900),
        out(<Muted># (não é a sua. relaxa.)</Muted>, 400),
      ])
    case "hack":
    case "hackear":
      return reply([
        out(<Info>invadindo o mainframe...</Info>, 300),
        out(<Info>bypass no firewall... 42%</Info>, 700),
        out(<Info>baixando a internet... 99%</Info>, 700),
        out(<Ok>acesso concedido</Ok>, 900),
        out(<Muted># brincadeira. hacking de verdade é ler documentação por 6 horas 🦀</Muted>, 500),
      ])
    case "make":
      return reply(
        ["coffee", "cafe", "café"].includes(args[0] ?? "")
          ? denied(
              `make: *** Nenhuma regra para processar o alvo '${args[0]}'. Pare.`,
              "# HTTP 418 — eu sou um bule de chá",
            )
          : [out(<ErrorLine>make: *** Nenhum alvo indicado e nenhum makefile encontrado. Pare.</ErrorLine>, 0)],
      )
    case "vim":
    case "vi":
    case "nvim":
      return reply([out(<Muted>você entrou. boa sorte pra sair. (dica: :q!)</Muted>, 0)])
    case ":q":
    case ":q!":
    case ":wq":
      return reply([out(<Muted>você não está no vim. mas o reflexo é bonito.</Muted>, 0)])
    default:
      return reply([out(<ErrorLine>bash: {name}: comando não encontrado — tente help</ErrorLine>, 0)])
  }
}
