export const identity = {
  name: "Guilherme Lira",
  alias: "CrabG",
  user: "crabg",
  tagline: "Desenvolvedor full-stack e estudante de segurança ofensiva e defensiva",
}

export const profileFields: Array<{ key: string; value: string | string[] }> = [
  { key: "nome", value: identity.name },
  { key: "alias", value: identity.alias },
  { key: "cargo", value: "Desenvolvedor full-stack" },
  { key: "foco", value: ["React", "Next.js", "TypeScript"] },
  { key: "seguranca", value: ["ofensiva", "defensiva"] },
  { key: "infra", value: ["Kubernetes", "provisionamento", "arquitetura de sistemas"] },
  { key: "local", value: "Pernambuco, BR" },
]

// TODO(guilherme): escrever a bio real — trajetória, FH Data, o que te trouxe
// pra dev/segurança, e o toque pessoal (Pernambuco, mangue, etc). Texto
// abaixo é um rascunho de estrutura, não publicar como está.
export const bio: string[] = [
  "Sou desenvolvedor full-stack e hoje também atuo na coordenação de projetos e na arquitetura das soluções — do desenho do sistema ao deploy, passando por frontend, backend e banco de dados. Gosto de entender como as coisas funcionam por baixo do capô, e é esse instinto que me levou a estudar segurança ofensiva e defensiva por conta própria: reimplementar protocolos na mão, pensar como um atacante antes de desenhar a defesa.",
  "Na infraestrutura, me divido entre provisionamento de ambientes e orquestração de containers com Kubernetes — do meu próprio setup em Arch Linux a clusters usados em projetos reais. Pra mim, arquitetura, segurança e infra entram desde o primeiro desenho do sistema, não como etapa separada depois que o código já está pronto.",
  "O apelido CrabG vem do mangue de Pernambuco, onde cresci — o caranguejo é teimoso, anda de lado quando precisa, mas sempre chega no destino. É assim que encaro aprender algo novo.",
  "O plano daqui pra frente é simples: continuar construindo, documentar o que estudo e, com o tempo, levar isso pra fora — comunidade, blog, talvez uma palestra.",
]
