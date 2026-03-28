"use client"
import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import type { HandData } from "@/components/HandTracker"

// ✅ Dynamic import stays outside the component
const HologramScene = dynamic(() => import("@/components/HologramScene"), {
  ssr: false,
})

// ── Corner bracket ────────────────────────────────────────────────
function Corner({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const borders = {
    tl: "border-t-2 border-l-2 top-4 left-4",
    tr: "border-t-2 border-r-2 top-4 right-4",
    bl: "border-b-2 border-l-2 bottom-4 left-4",
    br: "border-b-2 border-r-2 bottom-4 right-4",
  }
  return (
    <div
      className={`absolute w-6 h-6 border-stark-cyan/50 ${borders[position]}`}
    />
  )
}

// ── Main component ────────────────────────────────────────────────
export default function CentreStage() {
  // ✅ Hooks are moved INSIDE the component body
  const [handData, setHandData] = useState<HandData>({
    landmarks: null,
    isPinching: false,
    pinchDistance: 1,
  })

  const [tick, setTick] = useState(0)

  // Pulse the ring slowly
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 50)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative flex-1 flex items-center justify-center overflow-hidden">
      {/* Corner brackets */}
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />

      {/* Outer dashed ring */}
      <div
        className="absolute rounded-full border border-dashed border-stark-cyan/20"
        style={{ width: 320, height: 320 }}
      />

      {/* Inner dashed ring */}
      <div
        className="absolute rounded-full border border-dashed border-stark-cyan/10"
        style={{ width: 220, height: 220 }}
      />

      {/* Rotating ring — gives life to the scene */}
      <div
        className="absolute rounded-full border border-stark-cyan/15"
        style={{
          width: 280,
          height: 280,
          borderTopColor: "#00c8d4",
          borderTopWidth: 1,
          transform: `rotate(${tick * 1.5}deg)`,
        }}
      />

      {/* Centre content */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        {/* Main logo */}
        <div className="font-orbitron text-4xl sm:text-5xl font-black text-stark-cyan tracking-widest animate-breathe">
          STARK_OS
        </div>

        {/* Divider line */}
        <div className="w-48 h-[1px] bg-stark-cyan/30" />

        {/* Subtitle */}
        <div className="font-mono text-xs text-stark-textdim tracking-[0.3em]">
          VERIFIED_USER
        </div>

        <div className="mt-2 w-56 h-72 sm:w-72 sm:h-96">
          <HologramScene
            landmarks={handData.landmarks}
            isPinching={handData.isPinching}
          />
        </div>
      </div>

      {/* Scanline that moves across the circle */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 320,
          height: 320,
          borderRadius: "50%",
          overflow: "hidden",
        }}
      >
        <div
          className="absolute left-0 right-0 h-[1px] bg-stark-cyan/20"
          style={{
            top: `${50 + Math.sin(tick * 0.03) * 40}%`,
            transition: "top 0.05s linear",
          }}
        />
      </div>
    </div>
  )
}
