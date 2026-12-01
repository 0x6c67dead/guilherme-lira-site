import { useState } from "react"
import { ArrowDown, Mail, SquareTerminal } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons"
import { TypedText } from "./TypedText"

// TODO(guilherme): confirmar/ajustar links reais antes de publicar.
const socials = [
  { href: "https://github.com/0x6c67dead", label: "GitHub", icon: GithubIcon },
  { href: "https://linkedin.com/in/TODO", label: "LinkedIn", icon: LinkedinIcon },
  { href: "mailto:TODO@example.com", label: "Email", icon: Mail },
]

const profile: Array<{ key: string; value: string | string[] }> = [
  { key: "nome", value: "Guilherme Lira" },
  { key: "alias", value: "CrabG" },
  { key: "cargo", value: "Desenvolvedor full-stack" },
  { key: "foco", value: ["React", "Next.js", "TypeScript"] },
  { key: "seguranca", value: ["ofensiva", "defensiva"] },
  { key: "infra", value: ["Kubernetes", "provisionamento", "arquitetura de sistemas"] },
  { key: "local", value: "Pernambuco, BR" },
]

// Lettering gerado à mão num bitmap 5x5 (bloco sólido), no espírito do
// banner do brute.py — sem depender de figlet/pyfiglet.
const BEM_VINDO_ART = [
  "████  █████ █   █       █   █ █████ █   █ ████   ███   █  ███  █",
  "█   █ █     ██ ██       █   █   █   ██  █ █   █ █   █ █  █   █  █",
  "████  ███   █ █ █ █████  █ █    █   █ █ █ █   █ █   █ █  █████  █",
  "█   █ █     █   █        █ █    █   █  ██ █   █ █   █ █  █   █  █",
  "████  █████ █   █         █   █████ █   █ ████   ███   █ █   █ █",
].join("\n")

function AsciiBanner({ art, className }: { art: string; className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`overflow-x-auto font-mono text-[8px] leading-[10px] sm:text-xs sm:leading-4 md:text-sm md:leading-5 ${className ?? ""}`}
    >
      {art}
    </pre>
  )
}

function JsonString({ value }: { value: string }) {
  return <span className="text-(--color-crab)">"{value}"</span>
}

function JsonValue({ value }: { value: string | string[] }) {
  if (Array.isArray(value)) {
    return (
      <span className="text-(--color-ink-muted)">
        [
        {value.map((item, i) => (
          <span key={item}>
            <JsonString value={item} />
            {i < value.length - 1 ? ", " : ""}
          </span>
        ))}
        ]
      </span>
    )
  }
  return <JsonString value={value} />
}

function ProfileJson() {
  return (
    <pre className="mt-3 overflow-x-auto rounded-sm border border-(--color-border) bg-black/30 p-4 font-mono text-xs leading-relaxed sm:text-sm">
      <code>
        <span className="text-(--color-ink-muted)">{"{"}</span>
        {profile.map(({ key, value }, i) => (
          <div key={key} className="pl-4">
            <span className="text-(--color-violet)">"{key}"</span>
            <span className="text-(--color-ink-muted)">: </span>
            <JsonValue value={value} />
            {i < profile.length - 1 && <span className="text-(--color-ink-muted)">,</span>}
          </div>
        ))}
        <span className="text-(--color-ink-muted)">{"}"}</span>
      </code>
    </pre>
  )
}

export function Hero() {
  const [typingDone, setTypingDone] = useState(false)

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center px-6 py-28">
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-md border border-(--color-border) bg-black/40 shadow-[0_0_40px_-12px_var(--color-violet)] backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-(--color-border) px-4 py-3">
            <SquareTerminal size={16} className="text-(--color-violet)" />
            <span className="font-mono text-xs text-(--color-ink-muted)">guest@crabg:~</span>
          </div>

          <div className="px-6 py-10 sm:px-10">
            <p className="font-mono text-xs text-(--color-violet)">[ ok ] conexão segura estabelecida</p>
            <p className="mt-1 font-mono text-sm text-(--color-ink-muted)">
              guest@crabg:~$ <TypedText text="./init.sh" onDone={() => setTypingDone(true)} />
            </p>

            <div
              className={`mt-6 transition-opacity duration-700 ${
                typingDone ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span className="sr-only">Bem-vindo(a).</span>
              <AsciiBanner
                art={BEM_VINDO_ART}
                className="text-(--color-crab) [text-shadow:0_0_12px_var(--color-crab)]"
              />

              <h1
                data-text="Guilherme Lira"
                className="glitch mt-6 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Guilherme Lira
              </h1>
              <p data-text="@CrabG" className="glitch mt-1 font-mono text-sm text-(--color-crab)">
                @CrabG
              </p>
              <p className="mt-3 font-mono text-sm text-(--color-ink-muted)">
                Desenvolvedor full-stack e estudante de segurança ofensiva e defensiva
              </p>

              <p className="mt-6 font-mono text-sm text-(--color-ink-muted)">guest@crabg:~$ cat sobre.json</p>
              <ProfileJson />

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projetos"
                  className="rounded-sm bg-(--color-crab) px-5 py-2.5 text-sm font-semibold text-(--color-bg) transition-opacity hover:opacity-90"
                >
                  Ver projetos
                </a>
                <div className="flex gap-3">
                  {socials.map(({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="rounded-sm border border-(--color-border) p-2.5 text-(--color-ink-muted) transition-colors hover:border-(--color-crab) hover:text-(--color-crab)"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção sobre"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-bounce text-(--color-ink-muted) md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
