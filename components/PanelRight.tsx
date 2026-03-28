"use client"
import { useEffect, useRef, useState } from "react"

// ── Radar circle ──────────────────────────────────────────────────
function Radar() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const angleRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const size = canvas.width
    const cx = size / 2
    const cy = size / 2
    const r = size / 2 - 4

    let animId: number

    const draw = () => {
      ctx.clearRect(0, 0, size, size)

      // Outer ring
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = "#0e2535"
      ctx.lineWidth = 1
      ctx.stroke()

      // Inner rings
      ;[0.66, 0.33].forEach((scale) => {
        ctx.beginPath()
        ctx.arc(cx, cy, r * scale, 0, Math.PI * 2)
        ctx.strokeStyle = "#0e2535"
        ctx.lineWidth = 1
        ctx.stroke()
      })

      // Cross hairs
      ctx.strokeStyle = "#0e2535"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(cx - r, cy)
      ctx.lineTo(cx + r, cy)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx, cy - r)
      ctx.lineTo(cx, cy + r)
      ctx.stroke()

      // Rotating sweep line
      const sweepAngle = angleRef.current
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(sweepAngle)

      // Sweep arc (fading trail)
      const gradient = ctx.createLinearGradient(0, 0, r, 0)
      gradient.addColorStop(0, "rgba(0,200,212,0.4)")
      gradient.addColorStop(1, "rgba(0,200,212,0)")
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, r, -0.4, 0)
      ctx.fillStyle = gradient
      ctx.fill()

      // Sweep line
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(r, 0)
      ctx.strokeStyle = "#00c8d4"
      ctx.lineWidth = 1.5
      ctx.stroke()

      ctx.restore()

      // Blip dot — fixed position
      const blipX = cx + r * 0.3
      const blipY = cy - r * 0.2
      ctx.beginPath()
      ctx.arc(blipX, blipY, 2.5, 0, Math.PI * 2)
      ctx.fillStyle = "#00c8d4"
      ctx.fill()

      // Blip glow
      ctx.beginPath()
      ctx.arc(blipX, blipY, 5, 0, Math.PI * 2)
      ctx.fillStyle = "rgba(0,200,212,0.2)"
      ctx.fill()

      angleRef.current += 0.02
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return <canvas ref={canvasRef} width={120} height={120} className="block" />
}

// ── Stat box ──────────────────────────────────────────────────────
function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-stark-border p-3 flex-1">
      <div className="font-mono text-xs text-stark-textdim tracking-widest mb-2">
        {label}
      </div>
      <div className="font-orbitron text-2xl font-bold text-stark-cyan">
        {value}
      </div>
    </div>
  )
}

// ── Pill tag ──────────────────────────────────────────────────────
function PillTag({ label }: { label: string }) {
  return (
    <div className="border border-stark-cyan/40 px-2 py-0.5 font-mono text-xs text-stark-cyan tracking-widest">
      [ {label} ]
    </div>
  )
}

// ── Weapon bar ────────────────────────────────────────────────────
function WeaponBar({
  label,
  value,
  dim = false,
}: {
  label: string
  value: number
  dim?: boolean
}) {
  return (
    <div className="mb-3">
      <div className="h-[2px] bg-stark-border w-full mb-1">
        <div
          className="h-full"
          style={{
            width: `${value}%`,
            backgroundColor: dim ? "#7a5218" : "#f5a623",
          }}
        />
      </div>
      <div className="flex justify-end">
        <span
          className="font-mono text-xs tracking-widest"
          style={{ color: dim ? "#7a5218" : "#f5a623" }}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────
export default function PanelRight({ mobile = false }: { mobile?: boolean }) {
  const [heading, setHeading] = useState(42)

  // Slowly drift the heading value
  useEffect(() => {
    const id = setInterval(() => {
      setHeading((h) => {
        const next = h + (Math.random() - 0.48)
        return Math.round(next * 10) / 10
      })
    }, 800)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className={
        mobile
          ? "w-full flex flex-col"
          : "absolute right-0 top-0 h-full w-80 border-l border-stark-border flex flex-col"
      }
    >
      {/* ── Active link + coordinates ── */}
      <div className="border-b border-stark-border p-4">
        <div className="flex justify-end mb-1">
          <span className="font-mono text-xs text-stark-textdim tracking-widest">
            ACTIVE_LINK:{" "}
            <span className="text-stark-cyan">ALPHA_ZERO_SEVEN</span>
          </span>
        </div>
        <div className="flex justify-end gap-4">
          <span className="font-mono text-xs text-stark-textdim">
            LAT: 34.0259° N
          </span>
          <span className="font-mono text-xs text-stark-textdim">
            LONG: 118.7798° W
          </span>
        </div>
      </div>

      {/* ── Tactical readout title ── */}
      <div className="border-b border-stark-border p-4">
        <div className="font-mono text-xs text-stark-textdim tracking-widest mb-3 flex items-center gap-2">
          <span className="text-stark-cyan">◎</span>
          <span>TACTICAL_READOUT</span>
        </div>

        {/* Radar + heading data side by side */}
        <div className="flex items-center gap-4">
          <Radar />
          <div className="font-mono text-xs space-y-2">
            <div>
              <span className="text-stark-textdim">HDG: </span>
              <span className="text-stark-cyan">{heading}°</span>
            </div>
            <div>
              <span className="text-stark-textdim">SPD: </span>
              <span className="text-stark-cyan">MACH 1.2</span>
            </div>
            <div>
              <span className="text-stark-textdim">ALT: </span>
              <span className="text-stark-cyan">3,400 M</span>
            </div>
            <div>
              <span className="text-stark-textdim">SIG: </span>
              <span className="text-stark-cyan">STRONG</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Armor integrity + Power output ── */}
      <div className="border-b border-stark-border p-4 flex gap-3">
        <StatBox label="ARMOR_INTEGRITY" value="98%" />
        <StatBox label="POWER_OUTPUT" value="1.21 GW" />
      </div>

      {/* ── Active subroutines ── */}
      <div className="border-b border-stark-border p-4">
        <div className="font-mono text-xs text-stark-textdim tracking-widest mb-3">
          ACTIVE_SUBROUTINES
        </div>
        <div className="flex flex-wrap gap-2">
          <PillTag label="HUD_LOCK" />
          <PillTag label="FLIGHT_STABILIZE" />
          <PillTag label="WEAPONS_PRIMED" />
          <PillTag label="THERMAL_SYNC" />
        </div>
      </div>

      {/* ── Weapon systems ── */}
      <div className="p-4 flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs text-stark-textdim tracking-widest">
            WEAPON_SYSTEMS
          </span>
          {/* Amber square icon — matches screenshot */}
          <div className="w-3 h-3 bg-stark-amber opacity-80" />
        </div>
        <WeaponBar label="REPLY_P_01" value={88} />
        <WeaponBar label="REPLY_P_02" value={75} />
        <WeaponBar label="MSTR_L_04" value={30} dim />
      </div>
    </div>
  )
}
