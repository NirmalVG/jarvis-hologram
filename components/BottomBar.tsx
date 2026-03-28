"use client"
import { useEffect, useRef, useState } from "react"

// ── Circular arc gauge ────────────────────────────────────────────
function CoreGauge({ value }: { value: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const size = canvas.width
    const cx = size / 2
    const cy = size / 2
    const r = size / 2 - 4
    const start = -Math.PI * 0.75 // Start at 7 o'clock
    const end = Math.PI * 0.75 // End at 5 o'clock
    const fill = start + (end - start) * (value / 100)

    ctx.clearRect(0, 0, size, size)

    // Track arc (dim)
    ctx.beginPath()
    ctx.arc(cx, cy, r, start, end)
    ctx.strokeStyle = "#0e2535"
    ctx.lineWidth = 3
    ctx.lineCap = "round"
    ctx.stroke()

    // Fill arc (cyan)
    ctx.beginPath()
    ctx.arc(cx, cy, r, start, fill)
    ctx.strokeStyle = "#00c8d4"
    ctx.lineWidth = 3
    ctx.lineCap = "round"
    ctx.stroke()

    // Centre text
    ctx.fillStyle = "#00c8d4"
    ctx.font = `bold 11px "Share Tech Mono", monospace`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(`${value}%`, cx, cy)
  }, [value])

  return <canvas ref={canvasRef} width={64} height={64} />
}

// ── Signal bars ───────────────────────────────────────────────────
function SignalBars() {
  const heights = [4, 7, 10, 13, 16]
  return (
    <div className="flex items-end gap-[3px]">
      {heights.map((h, i) => (
        <div key={i} className="w-[3px] bg-stark-cyan" style={{ height: h }} />
      ))}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────
export default function BottomBar({ mobile = false }: { mobile?: boolean }) {
  const [power, setPower] = useState(98.7)

  // Gently animate the power value
  useEffect(() => {
    const id = setInterval(() => {
      setPower((p) => {
        const next = p + (Math.random() - 0.5) * 0.2
        return Math.round(Math.min(99.9, Math.max(97, next)) * 10) / 10
      })
    }, 1200)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className={`
      border-t border-stark-border bg-stark-bg/90
      flex items-center justify-between px-4 sm:px-6
      ${mobile ? "h-14" : "absolute bottom-0 left-0 right-0 h-14"}
    `}
    >
      {/* ── Left — network stability ── */}
      <div className="flex items-center gap-3">
        <SignalBars />
        <div>
          <div className="font-mono text-xs text-stark-textdim tracking-widest">
            NETWORK_STABILITY
          </div>
          <div className="font-mono text-xs text-stark-cyan">100%</div>
        </div>
      </div>

      {/* ── Centre — core power gauge ── */}
      <div className="flex flex-col items-center">
        <CoreGauge value={Math.round(power)} />
        <div className="font-mono text-xs text-stark-textdim tracking-widest -mt-1">
          CORE_POWER
        </div>
      </div>

      {/* ── Right — system log + threat level ── */}
      <div className="text-right space-y-1 hidden sm:block">
        <div className="font-mono text-xs text-stark-textdim tracking-widest">
          ≡ SYSTEM_LOG_ACCESS
        </div>
        <div className="flex items-center justify-end gap-2">
          <span className="text-stark-amber text-xs">⚠</span>
          <span className="font-mono text-xs text-stark-textdim tracking-widest">
            THREAT_LVL: <span className="text-stark-cyan">NULL</span>
          </span>
        </div>
        <div className="font-mono text-xs text-stark-textdim tracking-widest">
          SCANNER_INTEGRITY: <span className="text-stark-cyan">1</span>
        </div>
      </div>

      {/* ── Right mobile — condensed ── */}
      <div className="text-right sm:hidden">
        <div className="font-mono text-xs text-stark-textdim tracking-widest">
          THREAT: <span className="text-stark-cyan">NULL</span>
        </div>
      </div>
    </div>
  )
}
