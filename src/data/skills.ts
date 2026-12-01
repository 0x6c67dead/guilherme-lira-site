export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & dados",
    items: ["Node.js", "Postgres", "SQL", "Server Actions", "Resend"],
  },
  {
    title: "Segurança ofensiva & defensiva",
    items: ["Fundamentos de pentest", "Hardening & blue team", "Sockets & TLS na mão", "Criptografia clássica", "Python"],
  },
  {
    title: "Infra & provisionamento",
    items: ["Linux (Arch)", "Docker", "Kubernetes", "Provisionamento (IaC)", "Hyprland/Wayland", "Shell scripting", "Git"],
  },
  {
    title: "Gestão & arquitetura",
    items: ["Coordenação de projetos", "Arquitetura de sistemas", "Desenho de API", "Code review"],
  },
]
