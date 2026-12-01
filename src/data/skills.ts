import type { Lang } from "../i18n"

export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: Record<Lang, SkillGroup[]> = {
  pt: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Backend & dados",
      items: ["Node.js", "Postgres", "Server Actions", "Resend", "Python", "C", "Java", "Django"],
    },
    {
      title: "Segurança ofensiva & defensiva",
      items: ["Fundamentos de pentest", "Hardening & blue team", "Sockets & TLS na mão", "Criptografia clássica", "Python", "Observabilidade", "Sonar", "Trivy"],
    },
    {
      title: "Infra & provisionamento",
      items: ["Linux", "Docker", "Kubernetes", "Provisionamento (IaC)", "Hyprland/Wayland", "Shell scripting", "Git", "Github", "CI/CD"],
    },
    {
      title: "Gestão & arquitetura",
      items: ["Coordenação de projetos", "Arquitetura de sistemas", "Desenho de API", "Code review"],
    },
  ],
  en: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Backend & data",
      items: ["Node.js", "Postgres", "Server Actions", "Resend", "Python", "C", "Java", "Django"],
    },
    {
      title: "Offensive & defensive security",
      items: ["Pentest fundamentals", "Hardening & blue team", "Hand-rolled sockets & TLS", "Classical cryptography", "Python", "Observability", "Sonar", "Trivy"],
    },
    {
      title: "Infra & provisioning",
      items: ["Linux", "Docker", "Kubernetes", "Provisioning (IaC)", "Hyprland/Wayland", "Shell scripting", "Git", "Github", "CI/CD"],
    },
    {
      title: "Management & architecture",
      items: ["Project coordination", "Systems architecture", "API design", "Code review"],
    },
  ],
}
