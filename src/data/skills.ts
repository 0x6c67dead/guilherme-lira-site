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
    items: ["Node.js", "Supabase (Postgres)", "Server Actions", "Resend"],
  },
  {
    title: "Segurança ofensiva",
    items: ["Fundamentos de pentest", "Sockets & TLS na mão", "Criptografia clássica", "Python"],
  },
  {
    title: "Infra & sistema",
    items: ["Linux (Arch)", "Hyprland/Wayland", "Neovim", "Shell scripting", "Git"],
  },
]
