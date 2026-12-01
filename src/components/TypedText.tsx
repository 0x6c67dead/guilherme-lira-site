import { useEffect, useRef, useState } from "react"

interface TypedTextProps {
  text: string
  speed?: number
  startDelay?: number
  onDone?: () => void
  className?: string
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function TypedText({ text, speed = 70, startDelay = 300, onDone, className }: TypedTextProps) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0))
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    if (prefersReducedMotion()) {
      onDoneRef.current?.()
      return
    }

    let i = 0
    let interval: ReturnType<typeof setInterval> | undefined

    const startTimeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length) {
          clearInterval(interval)
          onDoneRef.current?.()
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(startTimeout)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return (
    <span className={className}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="terminal-cursor ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.08em] bg-(--color-crab) align-middle"
      />
    </span>
  )
}
