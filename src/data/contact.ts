import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "../components/icons/BrandIcons"

// TODO(guilherme): confirmar/ajustar links reais antes de publicar.
export const contactChannels = [
  {
    id: "email",
    label: "Email",
    href: "mailto:guilherme.liratsouza@gmail.com",
    display: "guilherme.liratsouza@gmail.com",
    icon: Mail,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/0x6c67dead",
    display: "github.com/0x6c67dead",
    icon: GithubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/TODO",
    display: "linkedin.com/in/TODO",
    icon: LinkedinIcon,
  },
]

export const GITHUB_URL = "https://github.com/0x6c67dead"
