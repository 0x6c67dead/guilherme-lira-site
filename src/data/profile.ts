import type { Lang, Localized } from "../i18n"

export const identity: { name: string; alias: string; user: string; tagline: Localized } = {
  name: "Guilherme Lira",
  alias: "CrabG",
  user: "crabg",
  tagline: {
    pt: "Desenvolvedor full-stack e estudante de segurança ofensiva e defensiva",
    en: "Full-stack developer and offensive & defensive security student",
  },
}

type ProfileField = { key: string; value: string | string[] }

export const profileFields: Record<Lang, ProfileField[]> = {
  pt: [
    { key: "nome", value: identity.name },
    { key: "alias", value: identity.alias },
    { key: "cargo", value: "Desenvolvedor full-stack" },
    { key: "foco", value: ["React", "Next.js", "TypeScript"] },
    { key: "seguranca", value: ["ofensiva", "defensiva"] },
    { key: "infra", value: ["Kubernetes", "provisionamento", "arquitetura de sistemas"] },
    { key: "local", value: "Pernambuco, BR" },
  ],
  en: [
    { key: "name", value: identity.name },
    { key: "alias", value: identity.alias },
    { key: "role", value: "Full-stack developer" },
    { key: "focus", value: ["React", "Next.js", "TypeScript"] },
    { key: "security", value: ["offensive", "defensive"] },
    { key: "infra", value: ["Kubernetes", "provisioning", "systems architecture"] },
    { key: "location", value: "Pernambuco, Brazil" },
  ],
}

// TODO(guilherme): escrever a bio real — trajetória, FH Data, o que te trouxe
// pra dev/segurança, e o toque pessoal (Pernambuco, mangue, etc). Texto
// abaixo é um rascunho de estrutura, não publicar como está. Lembrar de
// atualizar as duas versões (pt e en).
export const bio: Record<Lang, string[]> = {
  pt: [
    "Sou desenvolvedor full-stack e hoje também atuo na coordenação de projetos e na arquitetura das soluções — do desenho do sistema ao deploy, passando por frontend, backend e banco de dados. Gosto de entender como as coisas funcionam por baixo do capô, e é esse instinto que me levou a estudar segurança ofensiva e defensiva por conta própria: reimplementar protocolos na mão, pensar como um atacante antes de desenhar a defesa.",
    "Na infraestrutura, me divido entre provisionamento de ambientes e orquestração de containers com Kubernetes — do meu próprio setup em Arch Linux a clusters usados em projetos reais. Pra mim, arquitetura, segurança e infra entram desde o primeiro desenho do sistema, não como etapa separada depois que o código já está pronto.",
    "O apelido CrabG vem do mangue de Pernambuco, onde cresci — o caranguejo é teimoso, anda de lado quando precisa, mas sempre chega no destino. É assim que encaro aprender algo novo.",
    "O plano daqui pra frente é simples: continuar construindo, documentar o que estudo e, com o tempo, levar isso pra fora — comunidade, blog, talvez uma palestra.",
  ],
  en: [
    "I'm a full-stack developer, and these days I also coordinate projects and design the architecture of the solutions — from system design to deploy, across frontend, backend and databases. I like understanding how things work under the hood, and that instinct is what led me to study offensive and defensive security on my own: reimplementing protocols by hand, thinking like an attacker before designing the defense.",
    "On the infrastructure side, I split my time between provisioning environments and orchestrating containers with Kubernetes — from my own Arch Linux setup to clusters used in real projects. To me, architecture, security and infra belong in the very first sketch of a system, not as a separate step after the code is done.",
    "The nickname CrabG comes from the mangroves of Pernambuco, where I grew up — the crab is stubborn, walks sideways when it has to, but always gets where it's going. That's how I approach learning something new.",
    "The plan from here is simple: keep building, document what I study and, over time, take it outside — community, a blog, maybe a talk.",
  ],
}

export const contactBlurb: Localized = {
  pt: "Aberto a oportunidades CLT/PJ como desenvolvedor, trocas sobre segurança ofensiva/defensiva ou só um papo sobre o que você está estudando.",
  en: "Open to full-time or contract opportunities as a developer, conversations about offensive/defensive security, or just a chat about what you're studying.",
}
