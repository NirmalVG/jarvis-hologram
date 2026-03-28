"use client"
import { useEffect, useRef, useState } from "react"

export interface HandData {
  landmarks: any[] | null
  isPinching: boolean
  pinchDistance: number
}

interface Props {
  onUpdate: (data: HandData) => void
}

export default function HandTracker({ onUpdate }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<"init" | "active" | "error">("init")

  useEffect(() => {
    if (!videoRef.current) return

    let camera: any = null
    let cancelled = false

    const init = async () => {
      try {
        // Dynamically import — avoids SSR issues
        const { Hands } = await import("@mediapipe/hands")
        const { Camera } = await import("@mediapipe/camera_utils")

        if (cancelled) return

        const hands = new Hands({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4/${file}`,
        })

        hands.setOptions({
          maxNumHands: 1, // One hand is enough for now
          modelComplexity: 1, // 0 = faster, 1 = more accurate
          minDetectionConfidence: 0.7,
          minTrackingConfidence: 0.5,
        })

        hands.onResults((results: any) => {
          // No hand detected
          if (
            !results.multiHandLandmarks ||
            results.multiHandLandmarks.length === 0
          ) {
            onUpdate({
              landmarks: null,
              isPinching: false,
              pinchDistance: 1,
            })
            return
          }

          const landmarks = results.multiHandLandmarks[0]

          // Pinch = distance between thumb tip (4) and index tip (8)
          const thumb = landmarks[4]
          const index = landmarks[8]
          const pinchDistance = Math.hypot(thumb.x - index.x, thumb.y - index.y)

          onUpdate({
            landmarks,
            isPinching: pinchDistance < 0.06,
            pinchDistance,
          })
        })

        camera = new Camera(videoRef.current!, {
          onFrame: async () => {
            if (videoRef.current && !cancelled) {
              await hands.send({ image: videoRef.current })
            }
          },
          width: 640,
          height: 480,
        })

        await camera.start()
        if (!cancelled) setStatus("active")
      } catch (err) {
        console.error("HandTracker init failed:", err)
        if (!cancelled) setStatus("error")
      }
    }

    init()

    return () => {
      cancelled = true
      camera?.stop()
    }
  }, [onUpdate])

  const statusDisplay = {
    init: { color: "text-stark-amber", dot: "◌", label: "HAND_TRACK: INIT" },
    active: { color: "text-stark-cyan", dot: "●", label: "HAND_TRACK: ACTIVE" },
    error: { color: "text-red-500", dot: "✕", label: "HAND_TRACK: ERROR" },
  }[status]

  return (
    <>
      {/* Hidden video — MediaPipe reads frames from here */}
      <video
        ref={videoRef}
        className="absolute pointer-events-none"
        style={{ top: -9999, left: -9999, width: 640, height: 480 }}
        autoPlay
        muted
        playsInline
      />

      {/* Status badge */}
      <div
        className={`font-mono text-xs tracking-widest ${statusDisplay.color} ${status === "init" ? "animate-pulse" : ""}`}
      >
        {statusDisplay.dot} {statusDisplay.label}
      </div>
    </>
  )
}
