import { useCallback, useRef, useState, type ReactNode } from "react"
import type { Lang } from "../i18n"

// Um comando é um roteiro: a linha digitada no prompt + passos que se
// desenrolam no tempo (saídas aparecendo, novos comandos sendo digitados,
// mudanças de diretório).
export type Step =
  | { kind: "type"; text: string }
  | { kind: "out"; node: ReactNode; delay?: number }
  | { kind: "cd"; to: string }
  | { kind: "wait"; ms: number }
  | { kind: "clear" }
  // Animação quadro a quadro: uma linha só, com o conteúdo trocado a cada
  // `interval` ms. Ao pular, vai direto pro último quadro.
  | { kind: "frames"; frames: ReactNode[]; interval: number }

export type Script = {
  command: string
  steps: Step[]
  // `clear` não imprime a si mesmo — só limpa e devolve o prompt.
  hideCommand?: boolean
  // `lang en`: em vez de rodar, o Terminal troca o idioma (o que reinicia o
  // terminal com o boot no idioma novo).
  switchLang?: Lang
}

export type Line =
  | { id: number; kind: "cmd"; cwd: string; text: string }
  | { id: number; kind: "out"; node: ReactNode }

const DEFAULT_OUT_DELAY_MS = 70
const MIN_KEY_DELAY_MS = 45
const MAX_KEY_DELAY_MS = 115
const BEFORE_TYPING_MS = 250
const BEFORE_ENTER_MS = 220

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function useTerminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [cwd, setCwd] = useState("~")
  const [typing, setTyping] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const cwdRef = useRef("~")
  const runIdRef = useRef(0)
  const nextLineIdRef = useRef(0)
  // Em modo "pular", toda espera resolve na hora e o roteiro corre até o fim.
  const skippingRef = useRef(false)
  const wakeRef = useRef<(() => void) | null>(null)

  const sleep = useCallback((ms: number) => {
    if (skippingRef.current || ms <= 0) return Promise.resolve()
    return new Promise<void>((resolve) => {
      const timer = setTimeout(wake, ms)
      function wake() {
        clearTimeout(timer)
        wakeRef.current = null
        resolve()
      }
      wakeRef.current = wake
    })
  }, [])

  const skip = useCallback(() => {
    skippingRef.current = true
    wakeRef.current?.()
  }, [])

  const cancel = useCallback(() => {
    runIdRef.current += 1
    wakeRef.current?.()
  }, [])

  const run = useCallback(
    async (script: Script, { animateCommand }: { animateCommand: boolean }) => {
      const runId = ++runIdRef.current
      const alive = () => runIdRef.current === runId

      skippingRef.current = prefersReducedMotion()
      setBusy(true)
      setTyping(null)
      setLines([])

      const pushCmd = (text: string) =>
        setLines((prev) => [...prev, { id: nextLineIdRef.current++, kind: "cmd", cwd: cwdRef.current, text }])
      const pushOut = (node: ReactNode) =>
        setLines((prev) => [...prev, { id: nextLineIdRef.current++, kind: "out", node }])

      async function typeCommand(text: string) {
        if (!skippingRef.current) {
          await sleep(BEFORE_TYPING_MS)
          for (let i = 1; i <= text.length; i++) {
            if (!alive() || skippingRef.current) break
            setTyping(text.slice(0, i))
            await sleep(MIN_KEY_DELAY_MS + Math.random() * (MAX_KEY_DELAY_MS - MIN_KEY_DELAY_MS))
          }
          await sleep(BEFORE_ENTER_MS)
        }
        if (!alive()) return
        setTyping(null)
        pushCmd(text)
      }

      if (!script.hideCommand) {
        if (animateCommand) await typeCommand(script.command)
        else pushCmd(script.command)
      }

      for (const step of script.steps) {
        if (!alive()) return
        switch (step.kind) {
          case "type":
            await typeCommand(step.text)
            break
          case "out":
            await sleep(step.delay ?? DEFAULT_OUT_DELAY_MS)
            if (alive()) pushOut(step.node)
            break
          case "cd":
            cwdRef.current = step.to
            setCwd(step.to)
            break
          case "wait":
            await sleep(step.ms)
            break
          case "clear":
            setLines([])
            break
          case "frames": {
            const { frames, interval } = step
            const id = nextLineIdRef.current++
            setLines((prev) => [...prev, { id, kind: "out", node: frames[0] }])
            for (let i = 1; i < frames.length; i++) {
              await sleep(interval)
              if (!alive()) return
              const node = skippingRef.current ? frames[frames.length - 1] : frames[i]
              setLines((prev) => prev.map((line) => (line.id === id ? { ...line, node } : line)))
              if (skippingRef.current) break
            }
            break
          }
        }
      }

      if (alive()) setBusy(false)
    },
    [sleep],
  )

  return { lines, cwd, typing, busy, run, skip, cancel }
}
