import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── Nocturne: cascading silk gown silhouette ─────────────────────
function NocturneDisplay() {
  const groupRef = useRef<THREE.Group>(null)

  const gownGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -2.0),
      new THREE.Vector2(1.3, -1.9),
      new THREE.Vector2(1.0, -1.0),
      new THREE.Vector2(0.45, -0.1),
      new THREE.Vector2(0.55, 0.4),
      new THREE.Vector2(0.4, 0.8),
      new THREE.Vector2(0.18, 1.1),
      new THREE.Vector2(0, 1.2),
    ]
    return new THREE.LatheGeometry(pts, 48)
  }, [])

  // Draped accent ribbons around the gown
  const ribbonGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(0, 1.0, 0.5),
      new THREE.Vector3(-0.3, 0.3, 0.55),
      new THREE.Vector3(0.3, -0.5, 0.5),
      new THREE.Vector3(-0.2, -1.2, 0.6),
      new THREE.Vector3(0.1, -1.8, 0.9),
    ]
    const curve = new THREE.CatmullRomCurve3(pts)
    return new THREE.TubeGeometry(curve, 40, 0.015, 6, false)
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.25
  })

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        <mesh geometry={gownGeo}>
          <meshStandardMaterial color="#151413" roughness={0.7} metalness={0.3} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={gownGeo}>
          <meshBasicMaterial color="#c9a96e" wireframe transparent opacity={0.06} />
        </mesh>
        <mesh geometry={ribbonGeo}>
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.2} />
        </mesh>
        {/* Pedestal */}
        <mesh position={[0, -2.15, 0]}>
          <cylinderGeometry args={[0.6, 0.7, 0.12, 32]} />
          <meshStandardMaterial color="#1a1917" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[0, -2.0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.25, 8]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

// ─── Lumière: faceted crystal catching light ───────────────────────
function LumiereDisplay() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.2
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.05
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Main crystal */}
        <mesh rotation={[0.3, 0, 0.15]}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.05} metalness={0.9} transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
        {/* Smaller orbiting crystal */}
        <mesh rotation={[0.6, 0.8, 0]} position={[0.5, 0.6, 0.3]}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color="#c9a96e" roughness={0.1} metalness={0.7} transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner glow */}
        <mesh>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.12} />
        </mesh>
        {/* Wireframe shell — faceted */}
        <mesh rotation={[0.2, 0.3, 0.1]}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshBasicMaterial color="#c9a96e" wireframe transparent opacity={0.035} />
        </mesh>
        {/* Pedestal */}
        <mesh position={[0, -1.6, 0]}>
          <cylinderGeometry args={[0.5, 0.6, 0.1, 32]} />
          <meshStandardMaterial color="#1a1917" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

// ─── Terra: organic earth form with golden veins ──────────────────
function TerraDisplay() {
  const groupRef = useRef<THREE.Group>(null)

  const terrainGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.1, 48, 48)
    const pos = geo.attributes.position.array as Float32Array
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2]
      const len = Math.sqrt(x * x + y * y + z * z)
      const noise = Math.sin(x * 3.5) * Math.cos(y * 4) * Math.sin(z * 2.5) * 0.12
                   + Math.sin(x * 7) * Math.cos(z * 5) * 0.04
      pos[i] += (x / len) * noise
      pos[i + 1] += (y / len) * noise
      pos[i + 2] += (z / len) * noise
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.15
  })

  return (
    <Float speed={1} rotationIntensity={0.08} floatIntensity={0.2}>
      <group ref={groupRef}>
        <mesh geometry={terrainGeo}>
          <meshStandardMaterial color="#2a2520" roughness={0.85} metalness={0.15} transparent opacity={0.6} />
        </mesh>
        <mesh geometry={terrainGeo} scale={1.01}>
          <meshBasicMaterial color="#c9a96e" wireframe transparent opacity={0.04} />
        </mesh>
        {/* Gold vein ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.008, 8, 64]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.5, 0]}>
          <torusGeometry args={[1.12, 0.006, 8, 64]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.12} />
        </mesh>
        {/* Pedestal */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.5, 0.6, 0.1, 32]} />
          <meshStandardMaterial color="#1a1917" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

// ─── Silhouette: minimal geometric dress form ─────────────────────
function SilhouetteDisplay() {
  const groupRef = useRef<THREE.Group>(null)

  const formGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -1.3),
      new THREE.Vector2(0.55, -1.2),
      new THREE.Vector2(0.45, -0.5),
      new THREE.Vector2(0.3, 0.0),
      new THREE.Vector2(0.42, 0.4),
      new THREE.Vector2(0.32, 0.8),
      new THREE.Vector2(0.14, 1.1),
      new THREE.Vector2(0, 1.2),
    ]
    return new THREE.LatheGeometry(pts, 32)
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.2
  })

  return (
    <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
      <group ref={groupRef}>
        {/* Wireframe only — architectural minimalism */}
        <mesh geometry={formGeo}>
          <meshBasicMaterial color="#c9a96e" wireframe transparent opacity={0.1} />
        </mesh>
        {/* Intersecting planes for sculptural feel */}
        <mesh position={[0, 0, 0.35]}>
          <planeGeometry args={[0.6, 2.4]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.025} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.35, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.6, 2.4]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.025} side={THREE.DoubleSide} />
        </mesh>
        {/* Pedestal */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 0.1, 32]} />
          <meshStandardMaterial color="#1a1917" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

const displays = [NocturneDisplay, LumiereDisplay, TerraDisplay, SilhouetteDisplay]

export default function CollectionScene({ index }: { index: number }) {
  const Display = displays[index % displays.length]

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      dpr={[1, 1.5]}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 2, 4]} intensity={0.6} color="#c9a96e" />
      <pointLight position={[-2, -1, 3]} intensity={0.25} color="#d4c5a9" />
      <Display />
    </Canvas>
  )
}
