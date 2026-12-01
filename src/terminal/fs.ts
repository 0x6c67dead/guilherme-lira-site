import type { Lang } from "../i18n"

// Nomes dos arquivos/diretórios do "sistema de arquivos" do site em cada
// idioma. Os comandos aceitam os nomes dos dois idiomas, mas o que aparece
// (ls, menu, prompt) segue o idioma atual.
export const FILES = {
  pt: { projects: "projetos", contact: "contato.txt", profile: "perfil.json", about: "sobre.md", skills: "skills.txt" },
  en: { projects: "projects", contact: "contact.txt", profile: "profile.json", about: "about.md", skills: "skills.txt" },
} satisfies Record<Lang, Record<string, string>>

export type FileKey = keyof (typeof FILES)["pt"]

export const HOME = "~"

export function projectsDir(lang: Lang): string {
  return `${HOME}/${FILES[lang].projects}`
}

// Qual arquivo/diretório da home o caminho normalizado (ex.: "~/contato.txt")
// representa, em qualquer um dos idiomas.
export function homeEntry(path: string): FileKey | null {
  for (const names of Object.values(FILES)) {
    for (const [key, name] of Object.entries(names)) {
      if (path === `${HOME}/${name}`) return key as FileKey
    }
  }
  return null
}

export function isProjectsDir(path: string): boolean {
  return homeEntry(path) === "projects"
}

// "~/projects/pautal" ou "~/projetos/pautal" → "pautal"
export function projectSlugFromPath(path: string): string | null {
  const match = path.match(/^~\/([^/]+)\/([^/]+)$/)
  if (!match || !isProjectsDir(`${HOME}/${match[1]}`)) return null
  return match[2]
}
