import { useEffect, useRef } from "react"

const COLUMN_WIDTH = 22
const LANE_GAP_COLUMNS = 8
const LINE_HEIGHT = 20
const MIN_TRAIL_LENGTH = 8
const MAX_TRAIL_LENGTH = 20
const MIN_SPEED_PX_PER_SEC = 300
const MAX_SPEED_PX_PER_SEC = 550
const FADE_ZONE_PX = 120
const HEAD_ALPHA = 0.38
const TRAIL_FALLOFF = 0.82
// Pausa curtíssima entre uma passada e a próxima — só pra não ficar
// perfeitamente mecânico, sem criar buraco perceptível no fluxo.
const MIN_RESET_GAP_MS = 0
const MAX_RESET_GAP_MS = 250
// A chuva é decorativa: 30fps basta e corta pela metade o custo por segundo.
const FRAME_INTERVAL_MS = 1000 / 30

type Lane = {
  x: number
  headY: number
  length: number
  speed: number
  chars: Array<"0" | "1">
  color: string
  waiting: boolean
  nextActionAt: number
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function randomChar(): "0" | "1" {
  return Math.random() < 0.5 ? "0" : "1"
}

function randomChars(length: number): Array<"0" | "1"> {
  return Array.from({ length }, randomChar)
}

function randomColor(): string {
  return Math.random() < 0.7 ? "168, 85, 247" : "255, 107, 74"
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function spawnLane(x: number, headY: number): Lane {
  const length = Math.round(randomBetween(MIN_TRAIL_LENGTH, MAX_TRAIL_LENGTH))
  return {
    x,
    headY,
    length,
    speed: randomBetween(MIN_SPEED_PX_PER_SEC, MAX_SPEED_PX_PER_SEC),
    chars: randomChars(length),
    color: randomColor(),
    waiting: false,
    nextActionAt: 0,
  }
}

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const canvasEl = canvasRef.current
    const context = canvasEl?.getContext("2d")
    if (!canvasEl || !context) return

    const canvas: HTMLCanvasElement = canvasEl
    const ctx: CanvasRenderingContext2D = context

    let lanes: Lane[] = []
    let rafId = 0
    let lastTime = performance.now()
    let laidOutWidth = 0

    function resizeCanvas() {
      const { innerWidth, innerHeight } = window
      const dpr = window.devicePixelRatio || 1
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      canvas.style.width = `${innerWidth}px`
      canvas.style.height = `${innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Redimensionar o canvas reseta o estado do contexto, então a fonte é
      // definida aqui, e não a cada frame.
      ctx.font = "14px 'Fira Code', monospace"
      ctx.textAlign = "center"
    }

    function layoutLanes() {
      const { innerWidth, innerHeight } = window
      laidOutWidth = innerWidth
      const totalColumns = Math.max(1, Math.floor(innerWidth / COLUMN_WIDTH))
      const laneCount = Math.max(1, Math.floor(totalColumns / LANE_GAP_COLUMNS))

      lanes = Array.from({ length: laneCount }, (_, i) => {
        const slotWidth = innerWidth / laneCount
        const jitter = (Math.random() - 0.5) * slotWidth * 0.5
        // Começa com a trilha já em algum ponto aleatório da queda, pra tela
        // não começar vazia e ir "enchendo" de forma visível e mecânica.
        const headY = randomBetween(-MAX_TRAIL_LENGTH * LINE_HEIGHT, innerHeight)
        return spawnLane((i + 0.5) * slotWidth + jitter, headY)
      })
    }

    function draw(now: number) {
      rafId = requestAnimationFrame(draw)
      const elapsed = now - lastTime
      if (elapsed < FRAME_INTERVAL_MS) return
      // Limita o dt pra que, ao voltar de uma aba em segundo plano, as faixas
      // não pulem de uma vez pro fim da tela.
      const dt = Math.min(elapsed, 100)
      lastTime = now
      const { innerWidth, innerHeight } = window

      ctx.clearRect(0, 0, innerWidth, innerHeight)

      for (const lane of lanes) {
        if (lane.waiting) {
          if (now >= lane.nextActionAt) {
            lane.waiting = false
          }
          continue
        }

        lane.headY += (lane.speed * dt) / 1000

        for (let i = 0; i < lane.length; i++) {
          const y = lane.headY - i * LINE_HEIGHT
          if (y < -LINE_HEIGHT || y > innerHeight + LINE_HEIGHT) continue

          let alpha = HEAD_ALPHA * Math.pow(TRAIL_FALLOFF, i)
          if (y < FADE_ZONE_PX) {
            alpha *= Math.max(0, y / FADE_ZONE_PX)
          }
          const distanceToBottom = innerHeight - y
          if (distanceToBottom < FADE_ZONE_PX) {
            alpha *= Math.max(0, distanceToBottom / FADE_ZONE_PX)
          }
          if (alpha <= 0.01) continue

          ctx.fillStyle = `rgba(${lane.color}, ${alpha})`
          ctx.fillText(lane.chars[i], lane.x, y)
        }

        const tailY = lane.headY - (lane.length - 1) * LINE_HEIGHT
        if (tailY > innerHeight + LINE_HEIGHT) {
          const respawned = spawnLane(lane.x, -Math.random() * LINE_HEIGHT * 2)
          respawned.waiting = MAX_RESET_GAP_MS > 0
          respawned.nextActionAt = now + randomBetween(MIN_RESET_GAP_MS, MAX_RESET_GAP_MS)
          Object.assign(lane, respawned)
        }
      }
    }

    resizeCanvas()
    layoutLanes()
    rafId = requestAnimationFrame(draw)

    // No celular, a barra de endereço aparecendo/sumindo dispara resize só de
    // altura — aí basta redimensionar o canvas, sem reiniciar a chuva.
    function handleResize() {
      resizeCanvas()
      if (window.innerWidth !== laidOutWidth) layoutLanes()
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
