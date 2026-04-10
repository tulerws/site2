import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// Shader-based fabric mesh — looks like actual woven cloth
function FabricMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const mouseRef = useRef(new THREE.Vector2(0, 0))
  const { viewport } = useThree()

  useMemo(() => {
    if (typeof window !== 'undefined') {
      const handler = (e: MouseEvent) => {
        mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
        mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
      }
      window.addEventListener('mousemove', handler)
      return () => window.removeEventListener('mousemove', handler)
    }
  }, [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const mat = meshRef.current.material as THREE.ShaderMaterial
    mat.uniforms.uTime.value = clock.getElapsedTime()
    mat.uniforms.uMouse.value.set(
      mouseRef.current.x * viewport.width * 0.5,
      mouseRef.current.y * viewport.height * 0.5
    )
  })

  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    varying vec2 vUv;
    varying float vElevation;
    varying vec3 vNormal;
    varying vec3 vPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      return mix(
        mix(hash(i), hash(i + vec2(1,0)), f.x),
        mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0, amp = 0.5;
      mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
      for (int i = 0; i < 5; i++) {
        v += noise(p) * amp;
        p = rot * p * 2.0;
        amp *= 0.5;
      }
      return v;
    }

    float getHeight(vec2 p, float t) {
      // === MAJOR WRINKLES — large visible folds like a real shirt ===
      // Gravity drape — shirt hanging/laying creates broad undulations
      float drape = sin(p.x * 0.35) * 0.7 + sin(p.y * 0.28 + 1.0) * 0.5;

      // Large organic fold — the big wrinkle you see across a polo chest
      float bigFold = fbm(p * 0.35 + t * 0.008) * 1.4;

      // Diagonal tension creases — like fabric pulled from shoulders
      float diag1 = sin((p.x + p.y) * 0.6 + fbm(p * 0.2) * 3.0) * 0.35;
      float diag2 = sin((p.x * 0.8 - p.y * 1.2) * 0.5 + fbm(p * 0.25 + 5.0) * 2.5) * 0.25;

      // Secondary wrinkles — smaller rumples in the cotton
      float rumple = fbm(p * 0.8 + t * 0.005 + 2.0) * 0.5;

      // Pressed fold lines — as if folded in packaging
      float press1 = exp(-pow((p.x + 1.0) * 0.8, 2.0)) * 0.4;
      float press2 = exp(-pow((p.y - 0.5) * 0.7, 2.0)) * 0.3;

      // Fine cotton texture
      float fine = fbm(p * 2.0 + t * 0.003) * 0.1;

      return drape + bigFold + diag1 + diag2 + rumple + press1 + press2 + fine - 1.0;
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      float t = uTime;

      float z = getHeight(pos.xy, t);

      // Mouse indent
      vec2 diff = pos.xy - uMouse;
      float dist = length(diff);
      z += exp(-dist * dist * 0.4) * -0.8;

      pos.z = z;
      vElevation = z;

      // Central-difference normals (4-tap)
      float e = 0.03;
      vec2 px = pos.xy;
      float zL = getHeight(px + vec2(-e, 0), t);
      float zR = getHeight(px + vec2( e, 0), t);
      float zD = getHeight(px + vec2(0,-e), t);
      float zU = getHeight(px + vec2(0, e), t);

      // Mouse indent on neighbors
      zL += exp(-dot(px + vec2(-e,0) - uMouse, px + vec2(-e,0) - uMouse) * 0.4) * -0.8;
      zR += exp(-dot(px + vec2( e,0) - uMouse, px + vec2( e,0) - uMouse) * 0.4) * -0.8;
      zD += exp(-dot(px + vec2(0,-e) - uMouse, px + vec2(0,-e) - uMouse) * 0.4) * -0.8;
      zU += exp(-dot(px + vec2(0, e) - uMouse, px + vec2(0, e) - uMouse) * 0.4) * -0.8;

      vNormal = normalize(vec3((zL - zR) / (2.0 * e), (zD - zU) / (2.0 * e), 1.0));
      vPos = pos;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `

  const fragmentShader = `
    varying vec2 vUv;
    varying float vElevation;
    varying vec3 vNormal;
    varying vec3 vPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1,0)), f.x),
        mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
        f.y
      );
    }

    void main() {
      // Dark premium polo colors
      vec3 fabricDark  = vec3(0.06, 0.055, 0.05);   // deep shadow
      vec3 fabricMid   = vec3(0.12, 0.10, 0.09);    // base fabric
      vec3 fabricLight = vec3(0.22, 0.18, 0.15);    // lit ridges
      vec3 goldTint    = vec3(0.35, 0.28, 0.18);    // warm accent

      vec3 N = normalize(vNormal);

      // === PIQUÉ KNIT TEXTURE — dense, realistic polo stitch ===
      // Real polo piqué has ~16-20 stitches per inch — dense diamond grid
      float knitScale = 160.0;
      vec2 knitP = vUv * knitScale;
      float knitRow = floor(knitP.y);
      float knitOff = mod(knitRow, 2.0) * 0.5;
      vec2 knitCell = fract(vec2(knitP.x + knitOff, knitP.y)) - 0.5;

      // Diamond stitch bump — each knit loop creates a small raised diamond
      float diamond = max(0.0, 1.0 - (abs(knitCell.x) + abs(knitCell.y)) * 2.8);
      diamond = diamond * diamond; // sharper bump profile

      // === VISIBLE STITCH LINES — the key to looking like real knit ===
      // Horizontal course lines — the rows between each knit row
      float courseY = fract(knitP.y);
      float courseLine = 1.0 - smoothstep(0.0, 0.08, abs(courseY - 0.5));
      courseLine += 1.0 - smoothstep(0.0, 0.08, courseY); // top edge
      courseLine += 1.0 - smoothstep(0.0, 0.08, 1.0 - courseY); // bottom edge
      courseLine = min(courseLine, 1.0);

      // Vertical wale lines — the columns of V-shaped loops
      float waleX = fract(knitP.x + knitOff);
      float waleLine = 1.0 - smoothstep(0.0, 0.06, abs(waleX - 0.5));
      waleLine += 1.0 - smoothstep(0.0, 0.06, waleX);
      waleLine += 1.0 - smoothstep(0.0, 0.06, 1.0 - waleX);
      waleLine = min(waleLine, 1.0);

      // Combined stitch grid — courses are more visible than wales (like real piqué)
      float stitchGrid = courseLine * 0.7 + waleLine * 0.3;

      // Second layer — finer detail at 2x scale for depth
      vec2 fineP = vUv * knitScale * 2.0;
      float fineRow = floor(fineP.y);
      float fineOff = mod(fineRow, 2.0) * 0.5;
      vec2 fineCell = fract(vec2(fineP.x + fineOff, fineP.y)) - 0.5;
      float fineBump = max(0.0, 1.0 - (abs(fineCell.x) + abs(fineCell.y)) * 3.0);

      // Perturb normal with BOTH scales for rich texture
      vec3 knitNormal = N;
      // Main piqué bumps
      knitNormal.x += knitCell.x * diamond * 1.2;
      knitNormal.y += knitCell.y * diamond * 1.2;
      // Fine detail layer (subtle)
      knitNormal.x += fineCell.x * fineBump * 0.3;
      knitNormal.y += fineCell.y * fineBump * 0.3;
      knitNormal = normalize(knitNormal);

      // === LIGHTING — dramatic to reveal the 3D cloth ===
      // Key light — strong directional from top-left
      vec3 L1 = normalize(vec3(0.4, 0.7, 0.9));
      float diff1 = max(dot(knitNormal, L1), 0.0);
      // Cotton half-lambert (wraps slightly into shadow for softer falloff)
      float halfLambert1 = diff1 * 0.7 + 0.3;

      // Edge/rim light — catches the ridges of wrinkles from the side
      vec3 L2 = normalize(vec3(-0.8, 0.0, 0.5));
      float diff2 = max(dot(knitNormal, L2), 0.0);

      // Back light — subtle glow from behind on fold edges
      float facing = dot(N, vec3(0.0, 0.0, 1.0));
      float rim = pow(max(1.0 - facing, 0.0), 2.5) * 0.3;

      // Very slight cotton sheen — only on direct reflection
      float spec = pow(max(dot(reflect(-L1, knitNormal), vec3(0, 0, 1)), 0.0), 16.0) * 0.08;

      // === COLOR COMPOSITION ===
      // Base: blend between shadow and lit based on main diffuse
      vec3 color = mix(fabricDark, fabricMid, halfLambert1);
      // Add side light
      color += fabricLight * diff2 * 0.4;

      // === STITCH TEXTURE on color ===
      // Stitch lines are slightly darker — the grooves between yarn loops
      color *= 1.0 - stitchGrid * 0.12;
      // Diamond bumps on ridges catch more light
      color += fabricLight * diamond * diff1 * 0.3;
      // Fine knit detail adds subtle variation
      color += fabricLight * fineBump * diff1 * 0.06;

      // Cotton sheen with gold tint
      color += goldTint * spec;
      // Rim glow
      color += goldTint * rim * 0.5;

      // === AMBIENT OCCLUSION from wrinkle depth ===
      // Deep valleys are much darker — this sells the 3D
      float ao = smoothstep(-1.5, 0.5, vElevation);
      color *= 0.5 + ao * 0.5;
      // Peaks get a subtle highlight
      color += fabricLight * smoothstep(0.3, 1.2, vElevation) * 0.12;

      // === COTTON FIBER micro-noise — breaks CG smoothness ===
      float fiber = noise(vUv * 200.0);
      color *= 0.97 + fiber * 0.06;

      // Edge fade
      float edge = smoothstep(0.0, 0.20, vUv.x) * smoothstep(1.0, 0.80, vUv.x)
                 * smoothstep(0.0, 0.20, vUv.y) * smoothstep(1.0, 0.80, vUv.y);

      gl_FragColor = vec4(color, edge * 0.55);
    }
  `

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[20, 13, 300, 200]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

// Elegant flowing ribbons — intentional curves suggesting draped fabric
function ElegantRibbons() {
  const groupRef = useRef<THREE.Group>(null)

  const ribbonData = useMemo(() => [
    {
      // Grand arch — main compositional ribbon
      points: [
        new THREE.Vector3(-8, -1.5, -1.5),
        new THREE.Vector3(-4, 2, -0.5),
        new THREE.Vector3(0, 3.2, 0),
        new THREE.Vector3(3, 1.5, -0.3),
        new THREE.Vector3(7, -2, -1),
      ],
      radius: 0.035,
      opacity: 0.1,
      speed: 0.1,
      phase: 0,
    },
    {
      // S-curve — counterpoint
      points: [
        new THREE.Vector3(-6, 3.5, -0.8),
        new THREE.Vector3(-2.5, 0.5, 0.5),
        new THREE.Vector3(1, -2, 0),
        new THREE.Vector3(5, 1, -0.4),
      ],
      radius: 0.025,
      opacity: 0.07,
      speed: 0.07,
      phase: 1.5,
    },
    {
      // Draped swag — suggestive of fabric
      points: [
        new THREE.Vector3(-5, -3.2, -0.5),
        new THREE.Vector3(-1.5, -1.8, 0.3),
        new THREE.Vector3(2, -3.8, -0.2),
        new THREE.Vector3(5, -2.5, 0.1),
        new THREE.Vector3(6.5, -3.2, -0.5),
      ],
      radius: 0.02,
      opacity: 0.06,
      speed: 0.12,
      phase: 3.0,
    },
  ], [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((child, i) => {
      const r = ribbonData[i]
      child.position.y = Math.sin(t * r.speed + r.phase) * 0.25
      child.rotation.z = Math.sin(t * r.speed * 0.6 + r.phase) * 0.012
    })
  })

  return (
    <group ref={groupRef}>
      {ribbonData.map((r, i) => {
        const curve = new THREE.CatmullRomCurve3(r.points)
        const tube = new THREE.TubeGeometry(curve, 80, r.radius, 8, false)
        return (
          <mesh key={i} geometry={tube}>
            <meshBasicMaterial
              color="#c9a96e"
              transparent
              opacity={r.opacity}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <FabricMesh />
      <ElegantRibbons />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.25}
          luminanceSmoothing={0.9}
          intensity={0.5}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
