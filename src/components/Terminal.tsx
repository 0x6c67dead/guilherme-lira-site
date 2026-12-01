import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from "react"
import { SquareTerminal } from "lucide-react"
import { contactChannels } from "../data/contact"
import { LANGS, makeTr, type Lang } from "../i18n"
import { bootScript, getMenu, resolveCommand } from "../terminal/commands"
import { complete } from "../terminal/complete"
import { useTerminal } from "../terminal/useTerminal"

function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className="mr-[1ch] shrink-0">
      <span className="text-(--color-crab)">guest@crabg</span>
      <span className="text-(--color-ink-muted)">:</span>
      <span className="text-(--color-violet)">{cwd}</span>
      <span className="text-(--color-ink-muted)">$</span>
    </span>
  )
}

// Cursor em bloco, sempre sólido.
function Cursor({ char = " " }: { char?: string }) {
  return (
    <span aria-hidden="true" className="whitespace-pre bg-(--color-crab) text-(--color-bg)">
      {char}
    </span>
  )
}

// Input real (invisível) por cima de um espelho do texto com cursor em bloco
// desenhado à mão — o caret nativo do navegador é sempre uma barrinha.
function BlockInput({
  value,
  onChange,
  onKeyDown,
  inputRef,
  autoFocus,
  label,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
  inputRef: RefObject<HTMLInputElement | null>
  autoFocus: boolean
}) {
  const [caret, setCaret] = useState(value.length)
  const pos = Math.min(caret, value.length)
  const syncCaret = (el: HTMLInputElement) => setCaret(el.selectionStart ?? el.value.length)

  // Quando o valor muda por fora (Tab completando), o navegador joga o
  // caret pro fim — o espelho acompanha.
  useEffect(() => {
    const el = inputRef.current
    setCaret(el && document.activeElement === el ? (el.selectionStart ?? value.length) : value.length)
  }, [value, inputRef])

  return (
    <span className="relative min-w-0 flex-1">
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          syncCaret(e.target)
        }}
        onSelect={(e) => syncCaret(e.currentTarget)}
        onKeyDown={onKeyDown}
        autoFocus={autoFocus}
        aria-label={label}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        // text-base evita o zoom automático do iOS ao focar inputs < 16px.
        className="absolute inset-0 h-full w-full text-base opacity-0"
      />
      <span aria-hidden="true" className="pointer-events-none break-all whitespace-pre-wrap text-(--color-ink)">
        {value.slice(0, pos)}
        <Cursor char={value[pos] ?? " "} />
        {value.slice(pos + 1)}
      </span>
    </span>
  )
}

function hasFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
}

function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  return (
    <div role="group" aria-label="Idioma / Language" className="mr-2 flex items-center font-mono text-xs">
      {LANGS.map((option, i) => (
        <span key={option} className="flex items-center">
          {i > 0 && <span className="px-1 text-(--color-border)">·</span>}
          <button
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={option === lang}
            lang={option === "pt" ? "pt-BR" : "en"}
            aria-label={option === "pt" ? "Português" : "English"}
            className={`rounded-sm px-1 transition-colors ${
              option === lang ? "text-(--color-crab)" : "text-(--color-ink-muted) hover:text-(--color-ink)"
            }`}
          >
            {option.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Terminal({ lang, onLangChange }: { lang: Lang; onLangChange: (lang: Lang) => void }) {
  const { lines, cwd, typing, busy, run, skip, cancel } = useTerminal()
  const tr = makeTr(lang)
  const menu = useMemo(() => getMenu(lang), [lang])
  const [selected, setSelected] = useState(0)
  const [input, setInput] = useState("")
  const [completions, setCompletions] = useState<string[]>([])
  // No celular, focar o input sozinho abriria o teclado sem o visitante pedir.
  const [autoFocus] = useState(hasFinePointer)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Roda o boot na montagem e de novo a cada troca de idioma.
  useEffect(() => {
    void run(bootScript(lang), { animateCommand: true })
    return cancel
  }, [lang, run, cancel])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, typing, busy])

  useEffect(() => {
    if (!busy) return
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") skip()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [busy, skip])

  function runMenu(index: number) {
    if (busy) return
    setSelected(index)
    setInput("")
    setCompletions([])
    void run(menu[index].script, { animateCommand: true })
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const value = input.trim()
    if (!value) return runMenu(selected)
    setInput("")
    setCompletions([])
    const script = resolveCommand(value, cwd, lang)
    if (script.switchLang) {
      if (script.switchLang !== lang) onLangChange(script.switchLang)
      return
    }
    void run(script, { animateCommand: false })
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    // Shift+Tab continua saindo do campo, pra quem navega por teclado.
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault()
      const result = complete(input, cwd, lang)
      setInput(result.value)
      setCompletions(result.options)
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const delta = e.key === "ArrowDown" ? 1 : -1
      setSelected((s) => (s + delta + menu.length) % menu.length)
    } else if (input === "" && /^[1-9]$/.test(e.key) && Number(e.key) <= menu.length) {
      e.preventDefault()
      runMenu(Number(e.key) - 1)
    }
  }

  function focusInput() {
    // Não rouba o foco de quem está selecionando texto pra copiar.
    if (window.getSelection()?.toString()) return
    inputRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-md border border-(--color-border) bg-black">
      <div className="flex items-center gap-2 border-b border-(--color-border) px-4 py-2.5">
        <SquareTerminal size={16} className="shrink-0 text-(--color-violet)" />
        <span className="truncate font-mono text-xs text-(--color-ink-muted)">guest@crabg: {cwd}</span>
        <div className="ml-auto flex items-center gap-1">
          <LangSwitch lang={lang} onChange={onLangChange} />
          {busy && (
            <button
              type="button"
              onClick={skip}
              className="mr-2 rounded-sm border border-(--color-border) px-2 py-0.5 font-mono text-xs text-(--color-ink-muted) transition-colors hover:border-(--color-crab) hover:text-(--color-crab)"
            >
              {tr("pular", "skip")} <span className="hidden sm:inline">[esc]</span>
            </button>
          )}
          {contactChannels.map(({ id, href, label, icon: Icon }) => (
            <a
              key={id}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="rounded-sm p-1.5 text-(--color-ink-muted) transition-colors hover:text-(--color-crab)"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        onClick={focusInput}
        className="flex-1 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-6 sm:text-sm"
      >
        {lines.map((line) =>
          line.kind === "cmd" ? (
            <p key={line.id} className="flex flex-wrap">
              <Prompt cwd={line.cwd} />
              <span className="break-all">{line.text}</span>
            </p>
          ) : (
            <div key={line.id}>{line.node}</div>
          ),
        )}

        {typing !== null && (
          <p className="flex flex-wrap">
            <Prompt cwd={cwd} />
            <span className="break-all">{typing}</span>
            <Cursor />
          </p>
        )}

        {/* Enquanto a saída roda, o cursor espera na linha de baixo. */}
        {busy && typing === null && (
          <p>
            <Cursor />
          </p>
        )}

        {!busy && (
          <div className="mt-4">
            <p className="text-(--color-ink-muted)">{tr("# escolha um comando ou digite help", "# pick a command or type help")}</p>
            <ul className="mt-2 space-y-0.5">
              {menu.map((item, i) => (
                <li key={item.command}>
                  <button
                    type="button"
                    onClick={() => runMenu(i)}
                    onMouseEnter={() => setSelected(i)}
                    className={`flex w-full items-baseline gap-3 rounded-sm px-1 text-left transition-colors ${
                      i === selected ? "bg-(--color-violet)/10 text-(--color-ink)" : "text-(--color-ink-muted)"
                    }`}
                  >
                    <span aria-hidden="true" className="w-[1ch] text-(--color-crab)">
                      {i === selected ? "›" : ""}
                    </span>
                    <span className="text-(--color-violet)">[{i + 1}]</span>
                    <span className="sm:w-[20ch]">{item.command}</span>
                    <span className="hidden text-(--color-ink-muted) sm:inline"># {item.description}</span>
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="mt-4 flex items-baseline">
              <Prompt cwd={cwd} />
              <BlockInput
                label={tr("Digite um comando", "Type a command")}
                inputRef={inputRef}
                value={input}
                onChange={(value) => {
                  setInput(value)
                  setCompletions([])
                }}
                onKeyDown={handleKeyDown}
                autoFocus={autoFocus}
              />
            </form>
            {completions.length > 0 && (
              <p className="flex flex-wrap gap-x-6 text-(--color-ink-muted)">
                {completions.map((option) => (
                  <span key={option} className={option.endsWith("/") ? "text-(--color-violet)" : undefined}>
                    {option}
                  </span>
                ))}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="hidden border-t border-(--color-border) px-4 py-1.5 font-mono text-[11px] text-(--color-ink-muted) sm:block">
        {tr(
          `↑↓ navegar · enter executar · 1–${menu.length} atalho · tab completar · esc pular animação`,
          `↑↓ navigate · enter run · 1–${menu.length} shortcut · tab complete · esc skip animation`,
        )}
      </div>
    </div>
  )
}
