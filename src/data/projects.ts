import type { Localized } from "../i18n"

export type Project = {
  slug: string
  name: string
  description: Localized
  stack: Array<string | Localized>
  href?: string
  repoHref?: string
  featured?: boolean
}

// TODO(guilherme): revisar descrições/links antes de publicar — stack e textos
// foram extraídos dos READMEs reais de cada repo em Projetos-pessoais/.
// Cada descrição tem versão pt e en — atualizar as duas juntas.
export const projects: Project[] = [
  {
    slug: "pautal",
    name: "Pautal",
    description: {
      pt: "Plataforma para quem trabalha em vários projetos ao mesmo tempo — equipes, contextos, prazos e pendências distintas — pensada para chegar em reuniões de status sabendo exatamente o estado de cada projeto e quem é responsável por quê.",
      en: "A platform for people who work on several projects at once — different teams, contexts, deadlines and open items — built so you walk into status meetings knowing exactly where each project stands and who owns what.",
    },
    stack: ["Next.js", "TypeScript", "React"],
    href: "https://github.com/0x6c67dead/Pautal",
    featured: true,
  },
  {
    slug: "dancando-por-dentro",
    name: "Dançando por Dentro",
    description: {
      pt: "Landing page institucional para uma escola e grupo de dança (jazz musical): seções de eventos, repertório e aulas, formulário de contato e painel administrativo para gerenciar o conteúdo dinamicamente.",
      en: "Institutional landing page for a dance school and company (musical jazz): events, repertoire and classes sections, a contact form and an admin panel to manage the content dynamically.",
    },
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Supabase", "Resend", "Framer Motion"],
    href: "https://dancandopordentro.com.br",
    repoHref: "https://github.com/0x6c67dead/dpd_landingpage",
    featured: true,
  },
  {
    slug: "brute-force",
    name: "Brute Force",
    description: {
      pt: "Estudo prático de como funcionam sockets TCP, o handshake TLS e a anatomia de uma requisição HTTP — tudo implementado na mão com os módulos socket e ssl do Python, sem bibliotecas de alto nível.",
      en: "A hands-on study of how TCP sockets, the TLS handshake and the anatomy of an HTTP request work — all implemented by hand with Python's socket and ssl modules, no high-level libraries.",
    },
    stack: ["Python", "sockets", "TLS/SSL"],
    href: "https://github.com/0x6c67dead/brute-force",
    featured: true,
  },
  {
    slug: "arch-provision",
    name: "arch-provision",
    description: {
      pt: "Provisionamento versionado da minha máquina pessoal em Arch Linux: Hyprland, kitty, waybar e configuração do Neovim, para reconstruir o ambiente inteiro do zero a partir de um snapshot de referência.",
      en: "Versioned provisioning of my personal Arch Linux machine: Hyprland, kitty, waybar and Neovim config, to rebuild the whole environment from scratch from a reference snapshot.",
    },
    stack: ["Arch Linux", "Hyprland", "Shell"],
    href: "https://github.com/0x6c67dead/arch-provision",
  },
  {
    slug: "pentest-lab",
    name: "Pentest Lab",
    description: {
      pt: "Laboratório pessoal de estudos de segurança ofensiva — ambiente controlado para testar técnicas de pentest em aplicações que eu mesmo construo e controlo.",
      en: "Personal offensive security study lab — a controlled environment to test pentest techniques against applications I build and control myself.",
    },
    stack: ["Next.js", { pt: "Segurança ofensiva", en: "Offensive security" }],
    href: "https://github.com/0x6c67dead/pentest-lab",
  },
 // {
 //   slug: "cifra-de-cesar",
 //   name: "Cifra de César",
 //   description: {
 //     pt: "Implementação da cifra de César do zero, estudando fundamentos de criptografia clássica como base para tópicos mais avançados de segurança.",
 //     en: "A from-scratch implementation of the Caesar cipher, studying classical cryptography fundamentals as groundwork for more advanced security topics.",
 //   },
 //   stack: [{ pt: "Criptografia", en: "Cryptography" }],
 //   href: "https://github.com/0x6c67dead/Cifra-de-cesar",
 // },
  {
    slug: "skills",
    name: "Skills",
    description: {
      pt: "Coleção pessoal de skills de agente para IA de código (Claude Code) — RFC, ADRs, entrevista de arquitetura (grill-me) e aprendizado guiado — com instalação por symlink e disciplina de design incremental.",
      en: "Personal collection of agent skills for AI coding tools (Claude Code) — RFCs, ADRs, architecture interviews (grill-me) and guided learning — installed via symlinks with an incremental design discipline.",
    },
    stack: ["Claude Code", "Agent Skills", "Shell"],
    href: "https://github.com/0x6c67dead/skills",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
