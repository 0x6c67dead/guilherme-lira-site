import type { ReactNode } from "react"
import { bio, contactBlurb, identity } from "../data/profile"
import { featuredProjects, projects, type Project } from "../data/projects"
import { skillGroups } from "../data/skills"
import { isLang, makeTr, type Lang, type Tr } from "../i18n"
import { CRAB_WIDTH } from "./crab"
import { FILES, HOME, homeEntry, isProjectsDir, projectsDir, projectSlugFromPath } from "./fs"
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
  Info,
  IpAddr,
  Muted,
  Neofetch,
  Ok,
  Paragraph,
  PasswdFile,
  ProfileJson,
  ProjectBlock,
  ProjectList,
  SkillBranch,
  Title,
} from "./outputs"
import type { Script, Step } from "./useTerminal"

const out = (node: ReactNode, delay?: number): Step => ({ kind: "out", node, delay })
const type = (text: string): Step => ({ kind: "type", text })
const cd = (to: string): Step => ({ kind: "cd", to })

const denied = (msg: ReactNode, quip: ReactNode): Step[] => [
  out(<ErrorLine>{msg}</ErrorLine>, 0),
  out(<Muted>{quip}</Muted>, 500),
]

// ---------------------------------------------------------------------------
// Roteiros

function bootSteps(tr: Tr): Step[] {
  return [
    cd(HOME),
    out(<Ok>{tr("conexão segura estabelecida", "secure connection established")}</Ok>, 250),
    out(<Ok>{tr("carregando perfil de guest", "loading guest profile")}</Ok>, 300),
    out(<Banner />, 350),
    out(<Title />, 250),
    out(<Muted>{tr("# do mangue de Pernambuco pro mundo 🦀", "# from the mangroves of Pernambuco to the world 🦀")}</Muted>, 200),
  ]
}

// Desliga (mensagens no estilo systemd), fica um tempo com a tela preta só
// com o cursor e liga de novo digitando o ./init.sh.
function rebootSteps(tr: Tr): Step[] {
  return [
    out(
      <Muted>
        Broadcast message from guest@crabg: {tr("o sistema vai reiniciar AGORA!", "the system is going down for reboot NOW!")}
      </Muted>,
      200,
    ),
    out(<Ok>{tr("Parando os serviços do portfólio", "Stopping portfolio services")}</Ok>, 500),
    out(<Ok>{tr("Salvando o estado do caranguejo", "Saving crab state")}</Ok>, 400),
    out(<Ok>{tr("Desmontando /mangue", "Unmounting /mangrove")}</Ok>, 400),
    out(<Muted>reboot: Restarting system</Muted>, 600),
    { kind: "wait", ms: 500 },
    { kind: "clear" },
    { kind: "wait", ms: 1800 },
    cd(HOME),
    type("./init.sh"),
    ...bootSteps(tr),
  ]
}

function aboutSteps(lang: Lang, delay: number): Step[] {
  return bio[lang].map((paragraph) => out(<Paragraph>{paragraph}</Paragraph>, delay))
}

function whoamiSteps(lang: Lang): Step[] {
  return [
    out(
      <p>
        <span className="text-(--color-crab)">{identity.user}</span>
        <span className="text-(--color-ink-muted)">
          {" "}
          — {identity.name} · {identity.tagline[lang].toLowerCase()}
        </span>
      </p>,
      150,
    ),
    out(<Blank />),
    out(<ProfileJson />, 200),
    out(<Blank />),
    ...aboutSteps(lang, 180),
  ]
}

function runProjectSteps(project: Project, tr: Tr): Step[] {
  return [
    out(
      <Info>
        {tr("iniciando", "starting")} {project.slug}...
      </Info>,
      250,
    ),
    out(<Ok>{tr("pronto", "ready")}</Ok>, 450),
    out(<ProjectBlock project={project} />, 120),
  ]
}

function lsProjectsSteps(tr: Tr): Step[] {
  return [
    out(<ProjectList projects={projects} />, 120),
    out(<Blank />),
    out(<Muted>{tr("# rode ./<nome> pra ver qualquer um deles", "# run ./<name> to see any of them")}</Muted>),
    out(<GithubMore />),
  ]
}

// Entra em ~/projetos, roda os destaques um a um e termina com um `ls` pro
// resto ficar à vista.
function projectsSteps(lang: Lang, tr: Tr): Step[] {
  return [
    cd(projectsDir(lang)),
    ...featuredProjects.flatMap((p) => [type(`./${p.slug}`), ...runProjectSteps(p, tr)]),
    type("ls"),
    ...lsProjectsSteps(tr),
  ]
}

function skillsSteps(lang: Lang): Step[] {
  const groups = skillGroups[lang]
  return groups.map((group, i) => out(<SkillBranch group={group} last={i === groups.length - 1} />, 150))
}

function contactSteps(lang: Lang): Step[] {
  return [out(<Paragraph>{contactBlurb[lang]}</Paragraph>, 150), out(<Blank />), out(<ContactList />, 150)]
}

export function bootScript(lang: Lang): Script {
  return { command: "./init.sh", steps: bootSteps(makeTr(lang)) }
}

export type MenuItem = { command: string; description: string; script: Script }

export function getMenu(lang: Lang): MenuItem[] {
  const tr = makeTr(lang)
  const files = FILES[lang]
  const item = (command: string, description: string, steps: Step[]): MenuItem => ({
    command,
    description,
    script: { command, steps },
  })
  return [
    item("whoami", tr("quem sou eu", "who am I"), whoamiSteps(lang)),
    item(`cd ${projectsDir(lang)}`, tr("o que eu construí", "what I've built"), projectsSteps(lang, tr)),
    item(`cat ~/${files.skills}`, tr("stack e estudos", "stack & studies"), skillsSteps(lang)),
    item(`cat ~/${files.contact}`, tr("como me achar", "how to reach me"), contactSteps(lang)),
  ]
}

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
// conteúdo vem em base64 pra quem souber decodificar. Cada idioma tem a
// sua flag.
const FLAGS: Record<Lang, string> = {
  pt: "CrabG{v0c3_4ch0u_0_c4r4ngu3j0} -- manda um print no contato",
  en: "CrabG{y0u_f0und_th3_cr4b} -- send me a screenshot via contact",
}

function decodeBase64(value: string): string | null {
  try {
    return atob(value.trim())
  } catch {
    return null
  }
}

function catSteps(arg: string, cwd: string, lang: Lang, tr: Tr): Step[] {
  const path = normalizePath(arg, cwd)
  switch (path) {
    case "/etc/passwd":
      return [
        out(<PasswdFile />, 0),
        out(<Blank />),
        out(<Muted>{tr("# sem hashes aqui — elas moram no /etc/shadow", "# no hashes here — they live in /etc/shadow")}</Muted>, 300),
      ]
    case "/etc/shadow":
      return denied(
        tr("cat: /etc/shadow: permissão negada", "cat: /etc/shadow: Permission denied"),
        tr("# você não é root. ainda. 🦀", "# you're not root. yet. 🦀"),
      )
    case "/etc/hostname":
      return [out(<p>crabg</p>, 0)]
    case "~/.bash_history":
      return [out(<HistoryList />, 0)]
    case "~/.flag.txt":
      return [out(<p className="break-all text-(--color-crab-soft)">{btoa(FLAGS[lang])}</p>, 0)]
  }
  switch (homeEntry(path)) {
    case "skills":
      return skillsSteps(lang)
    case "contact":
      return contactSteps(lang)
    case "about":
      return aboutSteps(lang, 150)
    case "profile":
      return [out(<ProfileJson />)]
    case "projects":
      return [out(<ErrorLine>cat: {arg}: {tr("é um diretório", "Is a directory")}</ErrorLine>, 0)]
  }
  return [out(<ErrorLine>cat: {arg}: {tr("arquivo ou diretório inexistente", "No such file or directory")}</ErrorLine>, 0)]
}

function lsSteps(arg: string | undefined, cwd: string, all: boolean, tr: Tr): Step[] {
  const path = arg ? normalizePath(arg, cwd) : cwd
  if (path === HOME) return [out(<HomeList all={all} />, 0)]
  if (isProjectsDir(path)) return lsProjectsSteps(tr)
  return [
    out(
      <ErrorLine>
        {tr(
          `ls: não foi possível acessar '${arg}': arquivo ou diretório inexistente`,
          `ls: cannot access '${arg}': No such file or directory`,
        )}
      </ErrorLine>,
      0,
    ),
  ]
}

function cdSteps(arg: string | undefined, cwd: string, lang: Lang, tr: Tr): Step[] {
  const path = arg ? normalizePath(arg, cwd) : HOME
  if (path === HOME) return [cd(HOME)]
  if (isProjectsDir(path)) {
    return [
      cd(projectsDir(lang)),
      out(<Muted>{tr("# dica: ls, ou ./<nome> pra rodar um projeto", "# tip: ls, or ./<name> to run a project")}</Muted>, 0),
    ]
  }
  return [out(<ErrorLine>cd: {arg}: {tr("arquivo ou diretório inexistente", "No such file or directory")}</ErrorLine>, 0)]
}

function executeSteps(target: string, cwd: string, tr: Tr): Step[] {
  const path = normalizePath(target, cwd)
  if (path === "~/init.sh") return bootSteps(tr)
  const slug = projectSlugFromPath(path)
  const project = slug ? projects.find((p) => p.slug === slug) : undefined
  if (project) return runProjectSteps(project, tr)
  return [out(<ErrorLine>bash: ./{target}: {tr("arquivo ou diretório inexistente", "No such file or directory")}</ErrorLine>, 0)]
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

// Comandos que precisam olhar a linha inteira (pipes, fork bomb, reverse
// shell) antes de quebrar em nome + argumentos.
function resolveRawLine(command: string, lang: Lang, tr: Tr): Step[] | null {
  if (command.includes(":(){")) {
    return denied(
      tr("-bash: fork: recurso temporariamente indisponível", "-bash: fork: Resource temporarily unavailable"),
      tr("# ulimit configurado. boa tentativa 🦀", "# ulimit is set. nice try 🦀"),
    )
  }
  if (/\/dev\/tcp|\b(nc|ncat|netcat)\b.*\s-(e|c|l)|bash -i/.test(command)) {
    return denied(
      tr("conexão recusada", "connection refused"),
      tr(
        `# gostei do estilo. se quer um shell comigo: cat ${FILES[lang].contact}`,
        `# love the style. if you want a shell with me: cat ${FILES[lang].contact}`,
      ),
    )
  }
  if (!command.includes("|")) return null

  const [left, right] = command.split("|").map((part) => part.trim())
  if (right === "base64 -d" || right === "base64 --decode") {
    const echoed = left.match(/^echo\s+['"]?([^'"]*)['"]?$/)
    const source = /^cat\s+(~\/)?\.flag\.txt$/.test(left) ? btoa(FLAGS[lang]) : echoed?.[1]
    const decoded = source !== undefined ? decodeBase64(source) : null
    if (decoded === null) return [out(<ErrorLine>{tr("base64: entrada inválida", "base64: invalid input")}</ErrorLine>, 0)]
    if (Object.values(FLAGS).includes(decoded)) {
      return [
        out(<p className="text-(--color-crab) [text-shadow:0_0_10px_var(--color-crab)]">{decoded}</p>, 300),
        out(<Blank />),
        out(<Ok>{tr("flag capturada. você tem o espírito 🦀", "flag captured. you've got the spirit 🦀")}</Ok>, 400),
      ]
    }
    return [out(<p className="break-all">{decoded}</p>, 0)]
  }
  return [
    out(
      <ErrorLine>
        {tr(
          "bash: pipes ainda não chegaram no mangue — o caranguejo é simples 🦀",
          "bash: pipes haven't reached the mangroves yet — the crab keeps it simple 🦀",
        )}
      </ErrorLine>,
      0,
    ),
  ]
}

// sl: o trem do `sl` original (que passa quando você erra o `ls`) virou um
// caranguejo atravessando o terminal de lado.
const SL_FRAME_MS = 45
const SL_COLUMN_STEP = 2

function slSteps(tr: Tr): Step[] {
  // Largura aproximada em colunas da área do terminal (Fira Code ≈ 0.6em).
  const columns = Math.max(30, Math.floor((window.innerWidth - 64) / 8.4))
  const frames = []
  for (let offset = -CRAB_WIDTH, i = 0; offset <= columns; offset += SL_COLUMN_STEP, i++) {
    frames.push(<CrabFrame offset={offset} step={i} />)
  }
  frames.push(null)
  return [
    { kind: "frames", frames, interval: SL_FRAME_MS },
    out(
      <Muted>
        {tr(
          "# o caranguejo passou. ele anda de lado, mas sempre chega no destino 🦀",
          "# the crab passed by. it walks sideways, but always gets where it's going 🦀",
        )}
      </Muted>,
      200,
    ),
    out(<Muted>{tr("# (você quis dizer ls?)", "# (did you mean ls?)")}</Muted>, 300),
  ]
}

const LOCAL_HOSTS = /^(https?:\/\/)?(www\.)?(crabg(\.dev)?|localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/

function curlSteps(args: string[], tr: Tr): Step[] {
  const url = args.find((a) => !a.startsWith("-"))
  if (!url) return [out(<ErrorLine>curl: try 'curl --help' for more information</ErrorLine>, 0)]
  if (!LOCAL_HOSTS.test(url)) {
    const host = url.replace(/^https?:\/\//, "").split("/")[0]
    return denied(
      `curl: (6) Could not resolve host: ${host}`,
      tr("# daqui de dentro do mangue só dá pra ver o crabg.dev", "# from inside the mangroves you can only see crabg.dev"),
    )
  }
  const headOnly = args.includes("-I") || args.includes("--head")
  const withHeaders = headOnly || args.includes("-i") || args.includes("--include")
  return [out(<CurlResponse headers={withHeaders} body={!headOnly} />, 400)]
}

function dockerSteps(args: string[], tr: Tr): Step[] {
  const [sub, ...rest] = args
  if (!sub) return [out(<Muted>Usage: docker [OPTIONS] COMMAND — {tr("tente docker ps", "try docker ps")}</Muted>, 0)]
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
    out(
      <Muted>
        {tr(
          "# guest não está no grupo docker — e ainda bem: grupo docker = root na máquina 🦀",
          "# guest isn't in the docker group — and thank god: docker group = root on the host 🦀",
        )}
      </Muted>,
      500,
    ),
  ]
}

function ipSteps(args: string[], tr: Tr): Step[] {
  const sub = args[0]
  if (sub && ["a", "addr", "address"].includes(sub)) return [out(<IpAddr />, 150)]
  return [
    out(
      <Muted>
        Usage: ip [ OPTIONS ] OBJECT {"{ COMMAND | help }"} — {tr("tente ip a", "try ip a")}
      </Muted>,
      0,
    ),
  ]
}

function langSteps(arg: string | undefined, lang: Lang, tr: Tr): Script | Step[] {
  if (isLang(arg)) return { command: `lang ${arg}`, steps: [], switchLang: arg }
  return [
    out(
      <Muted>
        {tr("uso", "usage")}: lang pt | en — {tr("idioma atual", "current language")}: {lang}
      </Muted>,
      0,
    ),
  ]
}

export function resolveCommand(raw: string, cwd: string, lang: Lang): Script {
  const tr = makeTr(lang)
  const command = raw.trim().replace(/\s+/g, " ")
  const [name, ...args] = command.split(" ")
  const reply = (steps: Step[]): Script => ({ command, steps })

  const rawSteps = resolveRawLine(command, lang, tr)
  if (rawSteps) return reply(rawSteps)

  if (name.startsWith("./")) return reply(executeSteps(name.slice(2), cwd, tr))

  switch (name) {
    case "help":
    case "ajuda":
      return reply([
        out(<HelpList />, 0),
        out(<Blank />),
        out(<Muted>{tr("# tem mais coisa escondida por aí 🦀", "# there's more hidden around here 🦀")}</Muted>),
      ])
    case "lang":
    case "language":
    case "idioma": {
      const result = langSteps(args[0], lang, tr)
      return Array.isArray(result) ? reply(result) : result
    }
    case "whoami":
      return reply(whoamiSteps(lang))
    case "projetos":
    case "projects":
      return reply(projectsSteps(lang, tr))
    case "skills":
      return reply(skillsSteps(lang))
    case "contato":
    case "contact":
      return reply(contactSteps(lang))
    case "cd":
      return reply(cdSteps(args[0], cwd, lang, tr))
    case "ls":
    case "ll":
    case "la": {
      const all = name !== "ls" || args.some((a) => /^-\w*a/.test(a))
      return reply(lsSteps(args.find((a) => !a.startsWith("-")), cwd, all, tr))
    }
    case "cat":
      return reply(
        args[0]
          ? catSteps(args[0], cwd, lang, tr)
          : [out(<ErrorLine>{tr("cat: falta o nome do arquivo", "cat: missing file operand")}</ErrorLine>, 0)],
      )
    case "pwd":
      return reply([out(<Muted>{cwd.replace(/^~/, "/home/guest")}</Muted>, 0)])
    case "echo":
      return reply([out(<p>{expandVars(args.join(" "), cwd).replace(/^['"]|['"]$/g, "")}</p>, 0)])
    case "clear":
      return { command, steps: [], hideCommand: true }
    case "history":
      return reply([out(<HistoryList />, 0)])
    case "date":
      return reply([
        out(
          <p>{new Date().toLocaleString(tr("pt-BR", "en-US"), { dateStyle: "full", timeStyle: "medium" })}</p>,
          0,
        ),
      ])
    case "id":
      return reply([
        out(
          <p>
            {tr(
              "uid=1001(guest) gid=1001(guest) grupos=1001(guest),1337(mangue)",
              "uid=1001(guest) gid=1001(guest) groups=1001(guest),1337(mangrove)",
            )}
          </p>,
          0,
        ),
      ])
    case "hostname":
      return reply([out(<p>crabg</p>, 0)])
    case "uname":
      return reply([
        out(<p>{args.includes("-a") ? "Linux crabg 6.17.3-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux" : "Linux"}</p>, 0),
      ])
    case "sl":
      return reply(slSteps(tr))
    case "curl":
      return reply(curlSteps(args, tr))
    case "docker":
      return reply(dockerSteps(args, tr))
    case "ip":
      return reply(ipSteps(args, tr))
    case "ifconfig":
      return reply(
        denied(
          tr("bash: ifconfig: comando não encontrado", "bash: ifconfig: command not found"),
          tr("# isso é Arch, o net-tools nem vem instalado. use ip a", "# this is Arch, net-tools doesn't even ship by default. use ip a"),
        ),
      )
    case "neofetch":
    case "fastfetch":
      return reply([out(<Neofetch />, 200)])

    // easter eggs
    case "sudo":
      if (args[0] === "reboot") return reply(rebootSteps(tr))
      return reply([
        out(<Muted>{tr("[sudo] senha para guest: ", "[sudo] password for guest: ")}</Muted>, 400),
        out(
          <ErrorLine>
            {tr(
              "guest não está no arquivo sudoers. Este incidente será reportado. 🦀",
              "guest is not in the sudoers file. This incident will be reported. 🦀",
            )}
          </ErrorLine>,
          900,
        ),
      ])
    case "su":
      return reply([
        out(<Muted>{tr("Senha: ", "Password: ")}</Muted>, 400),
        out(<ErrorLine>{tr("su: Falha de autenticação", "su: Authentication failure")}</ErrorLine>, 1200),
        out(<Muted>{tr("# root aqui só o caranguejo-rei", "# only the crab king gets root here")}</Muted>, 300),
      ])
    case "rm":
      return reply(
        args.some((a) => a.startsWith("-") && a.includes("r"))
          ? [
              out(<Info>{tr("apagando /...", "deleting /...")}</Info>, 300),
              out(
                <ErrorLine>
                  {tr(
                    "brincadeira. aqui só tem leitura — boa tentativa, pentester.",
                    "just kidding. this is read-only — nice try, pentester.",
                  )}
                </ErrorLine>,
                900,
              ),
            ]
          : [out(<ErrorLine>{tr("rm: permissão negada", "rm: Permission denied")}</ErrorLine>, 0)],
      )
    case "chmod":
    case "chown":
      return reply(
        denied(
          tr(`${name}: operação não permitida`, `${name}: Operation not permitted`),
          tr("# guest só olha, não mexe", "# guest can look, but not touch"),
        ),
      )
    case "exit":
    case "logout":
      return reply([out(<Muted>{tr("não tem saída do mangue. digite help 🦀", "there's no way out of the mangroves. type help 🦀")}</Muted>, 0)])
    case "reboot":
      return reply(rebootSteps(tr))
    case "shutdown":
    case "poweroff":
      return reply(
        denied(
          tr(`${name}: acesso negado`, `${name}: Access denied`),
          tr("# e eu preciso desse site no ar", "# and I need this site up"),
        ),
      )
    case "ssh": {
      const host = args.find((a) => !a.startsWith("-"))?.split("@").pop() ?? "crabg.dev"
      return reply([
        out(
          <Muted>
            {tr("conectando em", "connecting to")} {host}:22...
          </Muted>,
          200,
        ),
        out(<ErrorLine>ssh: connect to host {host} port 22: Connection refused</ErrorLine>, 1400),
        out(
          <Muted>
            {tr(
              `# o único acesso remoto liberado é o contato → cat ${FILES[lang].contact}`,
              `# the only remote access allowed is contact → cat ${FILES[lang].contact}`,
            )}
          </Muted>,
          400,
        ),
      ])
    }
    case "ping": {
      const host = args.find((a) => !a.startsWith("-")) ?? "crabg.dev"
      const times = Array.from({ length: 4 }, () => (0.3 + Math.random() * 0.4).toFixed(3))
      const from = tr("mangue", "mangrove")
      return reply([
        out(<Muted>PING {host} (127.0.1.337) 56(84) {tr("bytes de dados.", "bytes of data.")}</Muted>, 0),
        ...times.map((t, i) =>
          out(
            <p>
              64 bytes {tr("de", "from")} {from} ({host}): icmp_seq={i + 1} ttl=64 {tr("tempo", "time")}={t} ms
            </p>,
            1000,
          ),
        ),
        out(<Blank />, 300),
        out(<Muted>{tr(`--- estatísticas de ${host} ---`, `--- ${host} ping statistics ---`)}</Muted>),
        out(
          <Muted>
            {tr(
              "4 pacotes transmitidos, 4 recebidos, 0% de perda — o caranguejo tá vivo",
              "4 packets transmitted, 4 received, 0% packet loss — the crab is alive",
            )}
          </Muted>,
        ),
      ])
    }
    case "nmap":
      return reply([
        out(<Muted>Starting Nmap 7.95 ( https://nmap.org )</Muted>, 200),
        out(<Muted>Nmap scan report for crabg.dev</Muted>, 900),
        out(<Muted>PORT    STATE SERVICE</Muted>, 200),
        out(<Muted>443/tcp open  https</Muted>, 150),
        out(<Muted>Nmap done: 1 IP address (1 host up) — {tr("o resto é mangue.", "the rest is just mangroves.")}</Muted>, 300),
      ])
    case "john":
    case "hashcat":
    case "hydra":
      return reply([
        out(<Info>{tr("carregando rockyou.txt (14.344.391 senhas)...", "loading rockyou.txt (14,344,391 passwords)...")}</Info>, 300),
        out(<Info>{tr("testando... 12% · 47% · 89%", "cracking... 12% · 47% · 89%")}</Info>, 1200),
        out(<Ok>{tr("senha encontrada: hunter2", "password found: hunter2")}</Ok>, 900),
        out(<Muted>{tr("# (não é a sua. relaxa.)", "# (not yours. relax.)")}</Muted>, 400),
      ])
    case "hack":
    case "hackear":
      return reply([
        out(<Info>{tr("invadindo o mainframe...", "hacking into the mainframe...")}</Info>, 300),
        out(<Info>{tr("bypass no firewall... 42%", "bypassing the firewall... 42%")}</Info>, 700),
        out(<Info>{tr("baixando a internet... 99%", "downloading the internet... 99%")}</Info>, 700),
        out(<Ok>{tr("acesso concedido", "access granted")}</Ok>, 900),
        out(
          <Muted>
            {tr(
              "# brincadeira. hacking de verdade é ler documentação por 6 horas 🦀",
              "# just kidding. real hacking is reading documentation for 6 hours 🦀",
            )}
          </Muted>,
          500,
        ),
      ])
    case "make":
      return reply(
        ["coffee", "cafe", "café"].includes(args[0] ?? "")
          ? denied(
              tr(
                `make: *** Nenhuma regra para processar o alvo '${args[0]}'. Pare.`,
                `make: *** No rule to make target '${args[0]}'. Stop.`,
              ),
              tr("# HTTP 418 — eu sou um bule de chá", "# HTTP 418 — I'm a teapot"),
            )
          : [
              out(
                <ErrorLine>
                  {tr(
                    "make: *** Nenhum alvo indicado e nenhum makefile encontrado. Pare.",
                    "make: *** No targets specified and no makefile found. Stop.",
                  )}
                </ErrorLine>,
                0,
              ),
            ],
      )
    case "vim":
    case "vi":
    case "nvim":
      return reply([out(<Muted>{tr("você entrou. boa sorte pra sair. (dica: :q!)", "you're in. good luck getting out. (hint: :q!)")}</Muted>, 0)])
    case ":q":
    case ":q!":
    case ":wq":
      return reply([out(<Muted>{tr("você não está no vim. mas o reflexo é bonito.", "you're not in vim. but nice reflexes.")}</Muted>, 0)])
    default:
      return reply([
        out(
          <ErrorLine>
            bash: {name}: {tr("comando não encontrado — tente help", "command not found — try help")}
          </ErrorLine>,
          0,
        ),
      ])
  }
}
