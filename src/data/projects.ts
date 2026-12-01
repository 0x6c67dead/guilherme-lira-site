export type Project = {
  slug: string
  name: string
  description: string
  stack: string[]
  href?: string
  repoHref?: string
  featured?: boolean
}

// TODO(guilherme): revisar descrições/links antes de publicar — stack e textos
// foram extraídos dos READMEs reais de cada repo em Projetos-pessoais/.
export const projects: Project[] = [
  {
    slug: "pautal",
    name: "Pautal",
    description:
      "Plataforma para quem trabalha em vários projetos ao mesmo tempo — equipes, contextos, prazos e pendências distintas — pensada para chegar em reuniões de status sabendo exatamente o estado de cada projeto e quem é responsável por quê.",
    stack: ["Next.js", "TypeScript", "React"],
    href: "https://github.com/0x6c67dead/Pautal",
    featured: true,
  },
  {
    slug: "dancando-por-dentro",
    name: "Dançando por Dentro",
    description:
      "Landing page institucional para uma escola e grupo de dança (jazz musical): seções de eventos, repertório e aulas, formulário de contato e painel administrativo para gerenciar o conteúdo dinamicamente.",
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Supabase", "Resend", "Framer Motion"],
    href: "https://dancandopordentro.com.br",
    repoHref: "https://github.com/0x6c67dead/dpd_landingpage",
    featured: true,
  },
  {
    slug: "brute-force",
    name: "Brute Force",
    description:
      "Estudo prático de como funcionam sockets TCP, o handshake TLS e a anatomia de uma requisição HTTP — tudo implementado na mão com os módulos socket e ssl do Python, sem bibliotecas de alto nível.",
    stack: ["Python", "sockets", "TLS/SSL"],
    href: "https://github.com/0x6c67dead/brute-force",
    featured: true,
  },
  {
    slug: "arch-provision",
    name: "arch-provision",
    description:
      "Provisionamento versionado da minha máquina pessoal em Arch Linux: Hyprland, kitty, waybar e configuração do Neovim, para reconstruir o ambiente inteiro do zero a partir de um snapshot de referência.",
    stack: ["Arch Linux", "Hyprland", "Shell"],
    href: "https://github.com/0x6c67dead/arch-provision",
  },
  {
    slug: "pentest-lab",
    name: "Pentest Lab",
    description:
      "Laboratório pessoal de estudos de segurança ofensiva — ambiente controlado para testar técnicas de pentest em aplicações que eu mesmo construo e controlo.",
    stack: ["Next.js", "Segurança ofensiva"],
    href: "https://github.com/0x6c67dead/pentest-lab",
  },
 // {
 //   slug: "cifra-de-cesar",
 //   name: "Cifra de César",
 //   description:
 //     "Implementação da cifra de César do zero, estudando fundamentos de criptografia clássica como base para tópicos mais avançados de segurança.",
 //   stack: ["Criptografia"],
 //   href: "https://github.com/0x6c67dead/Cifra-de-cesar",
 // },
  {
    slug: "skills",
    name: "Skills",
    description:
      "Coleção pessoal de skills de agente para IA de código (Claude Code) — RFC, ADRs, entrevista de arquitetura (grill-me) e aprendizado guiado — com instalação por symlink e disciplina de design incremental.",
    stack: ["Claude Code", "Agent Skills", "Shell"],
    href: "https://github.com/0x6c67dead/skills",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
