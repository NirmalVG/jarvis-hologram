"use client"
import { useEffect, useState } from "react"

// ── Reusable progress bar ─────────────────────────────────────────
function StatBar({
  label,
  value,
  display,
}: {
  label: string
  value: number
  display: string
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline mb-1">
        <span className="font-mono text-xs text-stark-text tracking-widest">
          {label}
        </span>
        <span className="font-mono text-xs text-stark-cyan">{display}</span>
      </div>
      {/* Track */}
      <div className="h-[2px] bg-stark-border w-full">
        {/* Fill */}
        <div className="h-full bg-stark-cyan" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

// ── Log line ──────────────────────────────────────────────────────
function LogLine({
  time,
  text,
  warning = false,
}: {
  time: string
  text: string
  warning?: boolean
}) {
  return (
    <div className="font-mono text-xs leading-5">
      <span className="text-stark-textdim">[{time}]</span>{" "}
      <span className={warning ? "text-stark-amber" : "text-stark-text"}>
        {text}
      </span>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────
export default function PanelLeft({ mobile = false }: { mobile?: boolean }) {
  const [cursorVisible, setCursorVisible] = useState(true)
  const [time, setTime] = useState("00:00:00")

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setCursorVisible((v) => !v), 500)
    return () => clearInterval(id)
  }, [])

  // Live clock for log timestamps
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const hh = String(now.getHours()).padStart(2, "0")
      const mm = String(now.getMinutes()).padStart(2, "0")
      const ss = String(now.getSeconds()).padStart(2, "0")
      setTime(`${hh}:${mm}:${ss}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const logs = [
    { time, text: "ENCRYPTING_CHANNEL_7...", warning: false },
    { time, text: "BIOMETRIC_SYNC_COMPLETE", warning: false },
    { time, text: "WARNING: ATMOS_PRESSURE_DROP", warning: true },
    { time, text: "INITIATING_COLD_REBOOT...", warning: false },
    { time, text: "STARK_INDUSTRIES_LINK_STABLE", warning: false },
  ]

  return (
    <div
      className={
        mobile
          ? "w-full flex flex-col border-b border-stark-border"
          : "absolute left-0 top-0 h-full w-72 border-r border-stark-border flex flex-col"
      }
    >
      {/* ── STRATEGIC_HUD header ── */}
      <div className="border-b border-stark-border p-4 flex items-start justify-between">
        <div>
          <div className="font-orbitron text-sm font-bold text-stark-cyan tracking-widest">
            STRATEGIC_HUD
          </div>
          <div className="font-mono text-xs text-stark-textdim tracking-widest mt-0.5">
            MARK_85_OS
          </div>
        </div>
        {/* Snowflake / asterisk icon */}
        <div className="text-stark-cyan text-xl leading-none animate-breathe">
          ✳
        </div>
      </div>

      {/* ── Neural processor + Quantum memory ── */}
      <div className="border-b border-stark-border p-4">
        <StatBar label="NEURAL_PROCESSOR" value={42.8} display="42.8%" />
        <StatBar label="QUANTUM_MEMORY" value={62} display="12.4 TB" />
      </div>

      {/* ── Subroutine logs ── */}
      <div className="border-b border-stark-border p-4 flex-1">
        <div className="font-mono text-xs text-stark-textdim tracking-widest mb-3">
          SUBROUTINE_LOGS
        </div>
        <div className="space-y-0.5">
          {logs.map((log, i) => (
            <LogLine key={i} {...log} />
          ))}
        </div>
      </div>

      {/* ── Location sub-panel ── */}
      <div className="border-b border-stark-border p-4">
        <div className="font-mono text-xs text-stark-textdim tracking-widest mb-2">
          LOCATION_ID
        </div>
        <div className="font-orbitron text-sm text-stark-cyan tracking-widest">
          MALIBU_COAST
        </div>

        {/* Empty map placeholder — matches screenshot */}
        <div className="mt-3 h-32 border border-stark-border relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xs text-stark-textdim">
              MAP_FEED_OFFLINE
            </span>
          </div>
          {/* Corner ticks */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-stark-cyan" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-stark-cyan" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-stark-cyan" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-stark-cyan" />
        </div>
      </div>

      {/* ── Terminal input ── */}
      <div className="p-4">
        {/* Terminal icon */}
        <div className="font-mono text-xs text-stark-textdim mb-2 flex items-center gap-2">
          <span className="text-stark-cyan">▶</span>
          <span>TERMINAL_INPUT</span>
        </div>
        <div className="font-mono text-xs text-stark-textdim leading-5 space-y-0.5">
          <div>WAITING_INPUT...</div>
          <div>READY_FOR_ENGAGEMENT_PROTOCOLS.</div>
          <div className="flex items-center gap-1">
            <span>KERNEL_HANDSHAKE</span>
            <span
              className="inline-block w-2 h-3 bg-stark-cyan"
              style={{ opacity: cursorVisible ? 1 : 0 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
