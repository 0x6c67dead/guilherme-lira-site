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
]
