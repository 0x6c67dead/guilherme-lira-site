import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { SquareTerminal } from "lucide-react"
import { contactChannels } from "../data/contact"
import { bootScript, MENU, resolveCommand } from "../terminal/commands"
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

function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="terminal-cursor ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-(--color-crab)"
    />
  )
}

function hasFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
}

export function Terminal() {
  const { lines, cwd, typing, busy, run, skip, cancel } = useTerminal()
  const [selected, setSelected] = useState(0)
  const [input, setInput] = useState("")
  // No celular, focar o input sozinho abriria o teclado sem o visitante pedir.
  const [autoFocus] = useState(hasFinePointer)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    void run(bootScript, { animateCommand: true })
    return cancel
  }, [run, cancel])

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
    void run(MENU[index].script, { animateCommand: true })
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const value = input.trim()
    if (!value) return runMenu(selected)
    setInput("")
    void run(resolveCommand(value, cwd), { animateCommand: false })
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const delta = e.key === "ArrowDown" ? 1 : -1
      setSelected((s) => (s + delta + MENU.length) % MENU.length)
    } else if (input === "" && /^[1-9]$/.test(e.key) && Number(e.key) <= MENU.length) {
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
    <div className="flex h-full max-h-[820px] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-(--color-border) bg-black/85 shadow-[0_0_40px_-12px_var(--color-violet)]">
      <div className="flex items-center gap-2 border-b border-(--color-border) px-4 py-2.5">
        <SquareTerminal size={16} className="shrink-0 text-(--color-violet)" />
        <span className="truncate font-mono text-xs text-(--color-ink-muted)">guest@crabg: {cwd}</span>
        <div className="ml-auto flex items-center gap-1">
          {busy && (
            <button
              type="button"
              onClick={skip}
              className="mr-2 rounded-sm border border-(--color-border) px-2 py-0.5 font-mono text-xs text-(--color-ink-muted) transition-colors hover:border-(--color-crab) hover:text-(--color-crab)"
            >
              pular <span className="hidden sm:inline">[esc]</span>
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

        {!busy && (
          <div className="mt-4">
            <p className="text-(--color-ink-muted)"># escolha um comando ou digite help</p>
            <ul className="mt-2 space-y-0.5">
              {MENU.map((item, i) => (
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
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus={autoFocus}
                aria-label="Digite um comando"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
                className="min-w-0 flex-1 bg-transparent text-(--color-ink) caret-(--color-crab) outline-none"
              />
            </form>
          </div>
        )}
      </div>

      <div className="hidden border-t border-(--color-border) px-4 py-1.5 font-mono text-[11px] text-(--color-ink-muted) sm:block">
        ↑↓ navegar · enter executar · 1–{MENU.length} atalho · esc pular animação
      </div>
    </div>
  )
}
