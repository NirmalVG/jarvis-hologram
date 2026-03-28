"use client"
import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import * as THREE from "three"

// ─────────────────────────────────────────────────────────────────
// HAND TRACKING CONSTANTS + HELPERS
// ─────────────────────────────────────────────────────────────────

const CONNECTIONS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4], // Thumb
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8], // Index
  [0, 9],
  [9, 10],
  [10, 11],
  [11, 12], // Middle
  [0, 13],
  [13, 14],
  [14, 15],
  [15, 16], // Ring
  [0, 17],
  [17, 18],
  [18, 19],
  [19, 20], // Pinky
  [5, 9],
  [9, 13],
  [13, 17], // Palm
]

function landmarkToVec3(lm: {
  x: number
  y: number
  z: number
}): THREE.Vector3 {
  return new THREE.Vector3(
    (lm.x - 0.5) * -5, // Mirror X — webcam is horizontally flipped
    (lm.y - 0.5) * -4, // Invert Y — screen Y goes down, 3D Y goes up
    -lm.z * 3, // Z depth from MediaPipe
  )
}

// ─────────────────────────────────────────────────────────────────
// HAND SKELETON COMPONENTS
// ─────────────────────────────────────────────────────────────────

function Joint({ position }: { position: THREE.Vector3 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#ff00ff" />
    </mesh>
  )
}

function Bone({ start, end }: { start: THREE.Vector3; end: THREE.Vector3 }) {
  const mid = useMemo(
    () => start.clone().add(end).multiplyScalar(0.5),
    [start, end],
  )

  const length = useMemo(() => start.distanceTo(end), [start, end])

  const quaternion = useMemo(() => {
    const dir = end.clone().sub(start).normalize()
    const q = new THREE.Quaternion()
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    return q
  }, [start, end])

  return (
    <mesh position={mid} quaternion={quaternion}>
      <cylinderGeometry args={[0.012, 0.012, length, 6]} />
      <meshBasicMaterial color="#cc00cc" transparent opacity={0.8} />
    </mesh>
  )
}

function HandSkeleton({ landmarks }: { landmarks: any[] }) {
  const positions = useMemo(() => landmarks.map(landmarkToVec3), [landmarks])

  return (
    <group position={[0, 0, 1.5]}>
      {/* 21 joint spheres */}
      {positions.map((pos, i) => (
        <Joint key={`j-${i}`} position={pos} />
      ))}

      {/* Bones connecting joints */}
      {CONNECTIONS.map(([a, b], i) => (
        <Bone key={`b-${i}`} start={positions[a]} end={positions[b]} />
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────
// IRON MAN SUIT
// ─────────────────────────────────────────────────────────────────

function IronManSuit({ isPinching }: { isPinching: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  // ✅ Created inside the component, memoised so not recreated every frame
  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00c8d4",
        wireframe: true,
        transparent: true,
        opacity: 0.85,
      }),
    [],
  )

  const glowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00c8d4",
      }),
    [],
  )

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += isPinching ? 0.02 : 0.004
    groupRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.05
  })

  return (
    <group ref={groupRef}>
      {/* ── Head ── */}
      <mesh position={[0, 1.35, 0]} material={wireMat}>
        <boxGeometry args={[0.42, 0.48, 0.42]} />
      </mesh>

      {/* ── Neck ── */}
      <mesh position={[0, 1.05, 0]} material={wireMat}>
        <cylinderGeometry args={[0.1, 0.14, 0.2, 8]} />
      </mesh>

      {/* ── Torso ── */}
      <mesh position={[0, 0.35, 0]} material={wireMat}>
        <boxGeometry args={[0.78, 0.8, 0.42]} />
      </mesh>

      {/* ── Waist ── */}
      <mesh position={[0, -0.12, 0]} material={wireMat}>
        <boxGeometry args={[0.62, 0.22, 0.38]} />
      </mesh>

      {/* ── Left shoulder ── */}
      <mesh position={[0.55, 0.72, 0]} material={wireMat}>
        <sphereGeometry args={[0.18, 8, 8]} />
      </mesh>

      {/* ── Right shoulder ── */}
      <mesh position={[-0.55, 0.72, 0]} material={wireMat}>
        <sphereGeometry args={[0.18, 8, 8]} />
      </mesh>

      {/* ── Left upper arm ── */}
      <mesh position={[0.68, 0.38, 0]} material={wireMat}>
        <capsuleGeometry args={[0.1, 0.3, 4, 8]} />
      </mesh>

      {/* ── Right upper arm ── */}
      <mesh position={[-0.68, 0.38, 0]} material={wireMat}>
        <capsuleGeometry args={[0.1, 0.3, 4, 8]} />
      </mesh>

      {/* ── Left forearm ── */}
      <mesh position={[0.72, 0.0, 0]} material={wireMat}>
        <capsuleGeometry args={[0.08, 0.28, 4, 8]} />
      </mesh>

      {/* ── Right forearm ── */}
      <mesh position={[-0.72, 0.0, 0]} material={wireMat}>
        <capsuleGeometry args={[0.08, 0.28, 4, 8]} />
      </mesh>

      {/* ── Left hand ── */}
      <mesh position={[0.74, -0.22, 0]} material={wireMat}>
        <boxGeometry args={[0.16, 0.18, 0.1]} />
      </mesh>

      {/* ── Right hand ── */}
      <mesh position={[-0.74, -0.22, 0]} material={wireMat}>
        <boxGeometry args={[0.16, 0.18, 0.1]} />
      </mesh>

      {/* ── Left thigh ── */}
      <mesh position={[0.2, -0.55, 0]} material={wireMat}>
        <capsuleGeometry args={[0.14, 0.3, 4, 8]} />
      </mesh>

      {/* ── Right thigh ── */}
      <mesh position={[-0.2, -0.55, 0]} material={wireMat}>
        <capsuleGeometry args={[0.14, 0.3, 4, 8]} />
      </mesh>

      {/* ── Left shin ── */}
      <mesh position={[0.2, -0.98, 0]} material={wireMat}>
        <capsuleGeometry args={[0.11, 0.3, 4, 8]} />
      </mesh>

      {/* ── Right shin ── */}
      <mesh position={[-0.2, -0.98, 0]} material={wireMat}>
        <capsuleGeometry args={[0.11, 0.3, 4, 8]} />
      </mesh>

      {/* ── Left boot ── */}
      <mesh position={[0.2, -1.3, 0.04]} material={wireMat}>
        <boxGeometry args={[0.2, 0.18, 0.36]} />
      </mesh>

      {/* ── Right boot ── */}
      <mesh position={[-0.2, -1.3, 0.04]} material={wireMat}>
        <boxGeometry args={[0.2, 0.18, 0.36]} />
      </mesh>

      {/* ── Arc reactor — solid glow ── */}
      <mesh position={[0, 0.42, 0.22]} material={glowMat}>
        <circleGeometry args={[0.07, 32]} />
      </mesh>

      {/* ── Arc reactor outer ring ── */}
      <mesh position={[0, 0.42, 0.21]} material={glowMat}>
        <torusGeometry args={[0.09, 0.012, 8, 32]} />
      </mesh>

      {/* ── Left repulsor ── */}
      <mesh position={[0.74, -0.22, 0.06]} material={glowMat}>
        <circleGeometry args={[0.045, 16]} />
      </mesh>

      {/* ── Right repulsor ── */}
      <mesh position={[-0.74, -0.22, 0.06]} material={glowMat}>
        <circleGeometry args={[0.045, 16]} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────
// TECH GRID FLOOR
// ─────────────────────────────────────────────────────────────────

function TechGrid() {
  const ref = useRef<THREE.GridHelper>(null)

  useFrame(() => {
    if (ref.current) {
      // Slowly drift the grid — gives a sense of movement
      ref.current.position.z = (ref.current.position.z + 0.005) % 1
    }
  })

  return (
    <gridHelper
      ref={ref}
      args={[20, 40, "#0e2535", "#0e2535"]}
      position={[0, -1.6, 0]}
    />
  )
}

// ─────────────────────────────────────────────────────────────────
// MAIN EXPORTED COMPONENT
// ─────────────────────────────────────────────────────────────────

interface Props {
  landmarks: any[] | null
  isPinching: boolean
}

export default function HologramScene({ landmarks, isPinching }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[4, 4, 4]} intensity={1.2} color="#00c8d4" />
      <pointLight position={[-4, -2, 3]} intensity={0.6} color="#004a9f" />

      {/* Grid floor */}
      <TechGrid />

      {/* Iron Man suit */}
      <IronManSuit isPinching={isPinching} />

      {/* Hand skeleton — only when hand detected */}
      {landmarks && <HandSkeleton landmarks={landmarks} />}

      {/* Bloom glow */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.05}
          luminanceSmoothing={0.9}
          intensity={1.2}
          radius={0.6}
        />
      </EffectComposer>

      {/* Mouse drag to rotate, scroll to zoom */}
      <OrbitControls
        enablePan={false}
        minDistance={2.5}
        maxDistance={8}
        makeDefault
      />
    </Canvas>
  )
}
