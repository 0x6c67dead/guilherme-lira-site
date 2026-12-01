import type { Lang } from "../i18n"

// Lettering gerado à mão num bitmap 5x5 (bloco sólido), no espírito do
// banner do brute.py — sem depender de figlet/pyfiglet.
const BEM_VINDO = [
  "████  █████ █   █       █   █ █████ █   █ ████   ███   █  ███  █",
  "█   █ █     ██ ██       █   █   █   ██  █ █   █ █   █ █  █   █  █",
  "████  ███   █ █ █ █████  █ █    █   █ █ █ █   █ █   █ █  █████  █",
  "█   █ █     █   █        █ █    █   █  ██ █   █ █   █ █  █   █  █",
  "████  █████ █   █         █   █████ █   █ ████   ███   █ █   █ █",
].join("\n")

// Mesmo alfabeto 5x5, pras letras do "WELCOME".
const GLYPHS: Record<string, string[]> = {
  W: ["█   █", "█   █", "█ █ █", "██ ██", "█   █"],
  E: ["█████", "█    ", "███  ", "█    ", "█████"],
  L: ["█    ", "█    ", "█    ", "█    ", "█████"],
  C: [" ████", "█    ", "█    ", "█    ", " ████"],
  O: [" ███ ", "█   █", "█   █", "█   █", " ███ "],
  M: ["█   █", "██ ██", "█ █ █", "█   █", "█   █"],
}

function renderBanner(text: string): string {
  return [0, 1, 2, 3, 4].map((row) => [...text].map((ch) => GLYPHS[ch][row]).join(" ")).join("\n")
}

export const BANNERS: Record<Lang, { art: string; label: string }> = {
  pt: { art: BEM_VINDO, label: "Bem-vindo(a)" },
  en: { art: renderBanner("WELCOME"), label: "Welcome" },
}
