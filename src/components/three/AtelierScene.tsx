import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function DressForm() {
  const groupRef = useRef<THREE.Group>(null)

  // Classic dressmaker's mannequin profile
  const formGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -2.2),
      new THREE.Vector2(0.18, -2.2),
      new THREE.Vector2(0.18, -1.6),
      new THREE.Vector2(0.6, -1.45),
      new THREE.Vector2(0.55, -0.8),
      new THREE.Vector2(0.38, -0.3),
      new THREE.Vector2(0.55, 0.2),
      new THREE.Vector2(0.55, 0.5),
      new THREE.Vector2(0.42, 0.9),
      new THREE.Vector2(0.28, 1.2),
      new THREE.Vector2(0.18, 1.45),
      new THREE.Vector2(0.1, 1.6),
      new THREE.Vector2(0, 1.7),
    ]
    return new THREE.LatheGeometry(pts, 64)
  }, [])

  // Measuring tape — golden spiral around the form
  const tapeGeo = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < 200; i++) {
      const t = i / 200
      const angle = t * Math.PI * 6
      const y = -1.5 + t * 3.2
      // Approximate form radius at height y
      let r: number
      if (y < -0.3) r = 0.4 + Math.min(0.15, (y + 1.5) * 0.12)
      else if (y < 0.5) r = 0.55
      else r = 0.55 - (y - 0.5) * 0.3
      r = Math.max(r, 0.12) + 0.06
      pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r))
    }
    const curve = new THREE.CatmullRomCurve3(pts)
    return new THREE.TubeGeometry(curve, 200, 0.007, 4, false)
  }, [])

  // Base plate
  const baseGeo = useMemo(() => new THREE.CylinderGeometry(0.7, 0.8, 0.1, 48), [])

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.2
  })

  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Mannequin body — semi-transparent */}
        <mesh geometry={formGeo}>
          <meshStandardMaterial
            color="#1c1b18"
            roughness={0.6}
            metalness={0.3}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Gold wireframe overlay */}
        <mesh geometry={formGeo}>
          <meshBasicMaterial color="#c9a96e" wireframe transparent opacity={0.06} />
        </mesh>

        {/* Measuring tape spiral */}
        <mesh geometry={tapeGeo}>
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.22} />
        </mesh>

        {/* Neck pin — golden sphere */}
        <mesh position={[0, 1.75, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.4} />
        </mesh>

        {/* Base */}
        <mesh geometry={baseGeo} position={[0, -2.25, 0]}>
          <meshStandardMaterial color="#141412" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Gold ring on base */}
        <mesh position={[0, -2.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.75, 0.01, 8, 64]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.25} />
        </mesh>

        {/* Needle accent — thin line through body */}
        <mesh position={[0.4, 0.3, 0.3]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.004, 0.004, 1.5, 4]} />
          <meshBasicMaterial color="#c9a96e" transparent opacity={0.15} />
        </mesh>
      </group>
    </Float>
  )
}

export default function AtelierScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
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
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 2, 4]} intensity={0.5} color="#c9a96e" />
      <pointLight position={[-3, -1, 3]} intensity={0.25} color="#d4c5a9" />
      <spotLight position={[0, 5, 3]} intensity={0.4} angle={0.5} penumbra={0.8} color="#f0ece6" />
      <DressForm />
    </Canvas>
  )
}
