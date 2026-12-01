import { createContext, useContext } from "react"

export type Lang = "pt" | "en"
export type Localized = Record<Lang, string>

export const LANGS: Lang[] = ["pt", "en"]

export function isLang(value: unknown): value is Lang {
  return value === "pt" || value === "en"
}

export function localize(value: string | Localized, lang: Lang): string {
  return typeof value === "string" ? value : value[lang]
}

// `tr("texto", "text")`: as duas versões ficam lado a lado no código, o que
// facilita manter as traduções em sincronia.
export type Tr = <T>(pt: T, en: T) => T
export const makeTr =
  (lang: Lang): Tr =>
  (pt, en) =>
    lang === "pt" ? pt : en

export const LangContext = createContext<Lang>("pt")

export function useLang(): Lang {
  return useContext(LangContext)
}

export function useTr(): Tr {
  return makeTr(useLang())
}

const STORAGE_KEY = "crabg:lang"

// Prioridade: ?lang= na URL (link direto pra recrutador gringo) → escolha
// salva da última visita → idioma do navegador (pt-* = português, resto =
// inglês).
export function getInitialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang")
    if (isLang(fromUrl)) return fromUrl
  } catch {
    // URL inacessível: segue pro próximo critério
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // storage bloqueado (aba anônima etc.)
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  const first = preferred.find((l) => /^(pt|en)/i.test(l ?? ""))
  return first?.toLowerCase().startsWith("pt") ? "pt" : "en"
}

export function persistLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // sem storage, a escolha vale só pra essa visita
  }
  try {
    const url = new URL(window.location.href)
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang)
      window.history.replaceState(null, "", url)
    }
  } catch {
    // ignora
  }
}
