import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

function FabricParticles() {
  const meshRef = useRef<THREE.Points>(null)
  const count = 6000

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Spread particles in a wide, fabric-like sheet
      positions[i * 3] = (Math.random() - 0.5) * 8
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3
      // Gentle wave velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.003
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.001
    }
    return { positions, velocities }
  }, [])

  const sizes = useMemo(() => {
    const s = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 2 + 0.5
    }
    return s
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const geo = meshRef.current.geometry
    const pos = geo.attributes.position.array as Float32Array
    const t = clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const ix = i * 3
      // Fabric wave motion
      pos[ix] += velocities[ix] + Math.sin(t * 0.3 + pos[ix + 1] * 0.5) * 0.001
      pos[ix + 1] += velocities[ix + 1] + Math.cos(t * 0.2 + pos[ix] * 0.3) * 0.001
      pos[ix + 2] += velocities[ix + 2] + Math.sin(t * 0.4 + pos[ix] * 0.2) * 0.0005

      // Keep within bounds - soft wrap
      if (Math.abs(pos[ix]) > 4) velocities[ix] *= -1
      if (Math.abs(pos[ix + 1]) > 3) velocities[ix + 1] *= -1
      if (Math.abs(pos[ix + 2]) > 2) velocities[ix + 2] *= -1
    }

    geo.attributes.position.needsUpdate = true
    meshRef.current.rotation.y = t * 0.02
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#c9a96e"
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function GoldenRing({ radius, speed }: { radius: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.rotation.x = t * speed * 0.3
    ref.current.rotation.z = t * speed * 0.2
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref}>
        <torusGeometry args={[radius, 0.008, 16, 100]} />
        <meshStandardMaterial
          color="#c9a96e"
          emissive="#a08545"
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.3} color="#c9a96e" />
      <pointLight position={[-5, -3, 3]} intensity={0.15} color="#d4c5a9" />

      <FabricParticles />
      <GoldenRing radius={2.5} speed={0.4} />
      <GoldenRing radius={1.8} speed={-0.3} />
      <GoldenRing radius={3.2} speed={0.2} />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          intensity={0.8}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
