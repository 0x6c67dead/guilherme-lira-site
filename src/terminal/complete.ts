import { projects } from "../data/projects"

// Mapa mínimo do "sistema de arquivos" do site, só pro Tab completar.
// Diretórios terminam em "/". Arquivos com "." na frente só aparecem quando
// o visitante começa o nome com ".", como no bash.
const FS: Record<string, string[]> = {
  "/": ["etc/", "home/"],
  "/etc": ["hostname", "passwd", "shadow"],
  "~": [".bash_history", ".flag.txt", "contato.txt", "init.sh", "perfil.json", "projetos/", "skills.txt", "sobre.md"],
  "~/projetos": projects.map((p) => p.slug),
}

const EXECUTABLES: Record<string, string[]> = {
  "~": ["init.sh"],
  "~/projetos": projects.map((p) => p.slug),
}

// Easter eggs mais "secretos" ficam de fora de propósito: o Tab ajuda a
// navegar, mas não entrega tudo.
const COMMANDS = [
  "cat",
  "cd",
  "clear",
  "contato",
  "curl",
  "docker",
  "date",
  "echo",
  "help",
  "history",
  "hostname",
  "id",
  "ip",
  "ls",
  "neofetch",
  "nmap",
  "ping",
  "projetos",
  "pwd",
  "reboot",
  "skills",
  "ssh",
  "sudo",
  "uname",
  "whoami",
]

function resolveDir(dirPart: string, cwd: string): string | null {
  if (dirPart === "" || dirPart === "./") return cwd
  if (dirPart === "/") return "/"
  const dir = dirPart.replace(/\/+$/, "")
  if (dir === "~" || dir === "/home/guest" || dir === "..") return "~"
  if (dir === "/etc") return "/etc"
  if (dir === "~/projetos" || dir === "/home/guest/projetos" || (cwd === "~" && dir === "projetos")) {
    return "~/projetos"
  }
  return null
}

function commonPrefix(words: string[]): string {
  let prefix = words[0]
  for (const w of words) {
    while (!w.startsWith(prefix)) prefix = prefix.slice(0, -1)
  }
  return prefix
}

export type Completion = { value: string; options: string[] }

// Como no bash: um candidato completa (com espaço no fim, ou "/" se for
// diretório); vários completam até o prefixo comum; se não deu pra avançar,
// devolve as opções pra mostrar.
export function complete(value: string, cwd: string): Completion {
  const lastSpace = value.lastIndexOf(" ")
  const head = value.slice(0, lastSpace + 1)
  const word = value.slice(lastSpace + 1)
  const isFirstWord = lastSpace === -1

  let base = ""
  let partial = word
  let candidates: string[]

  if (isFirstWord && !word.includes("/")) {
    candidates = COMMANDS
  } else {
    const slash = word.lastIndexOf("/")
    base = word.slice(0, slash + 1)
    partial = word.slice(slash + 1)
    const dir = resolveDir(base, cwd)
    if (!dir) return { value, options: [] }
    candidates = isFirstWord ? (EXECUTABLES[dir] ?? []) : (FS[dir] ?? [])
    if (head.trim() === "cd") candidates = candidates.filter((c) => c.endsWith("/"))
    if (!partial.startsWith(".")) candidates = candidates.filter((c) => !c.startsWith("."))
  }

  const matches = candidates.filter((c) => c.startsWith(partial))
  if (matches.length === 0) return { value, options: [] }
  if (matches.length === 1) {
    const match = matches[0]
    return { value: `${head}${base}${match}${match.endsWith("/") ? "" : " "}`, options: [] }
  }
  const common = commonPrefix(matches)
  return {
    value: `${head}${base}${common}`,
    options: common.length > partial.length ? [] : matches,
  }
}
