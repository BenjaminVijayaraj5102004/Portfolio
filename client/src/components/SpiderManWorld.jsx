import React, { useRef, useEffect, Suspense, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js'

// ─────────────────────────────────────────────────────────────────────────────
// SAFE PRIMITIVES — use native R3F mesh with geometry/material children only
// Avoids ALL deprecated Drei Box/Sphere/Cylinder + broken bufferAttribute issues
// ─────────────────────────────────────────────────────────────────────────────

function Box3({ pos, size, color, emissive, emissiveInt = 0 }) {
  const [w, h, d] = size
  return (
    <mesh position={pos} castShadow receiveShadow>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive ?? color}
        emissiveIntensity={emissiveInt}
        roughness={0.75}
        metalness={0.2}
      />
    </mesh>
  )
}

function Cyl({ pos, rot, args, color }) {
  return (
    <mesh position={pos} rotation={rot ?? [0, 0, 0]} castShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} />
    </mesh>
  )
}

function Sph({ pos, r, color, emissive, emissiveInt = 0 }) {
  return (
    <mesh position={pos} castShadow>
      <sphereGeometry args={[r, 14, 14]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive ?? color}
        emissiveIntensity={emissiveInt}
        roughness={0.4}
        metalness={0.3}
      />
    </mesh>
  )
}

// ─── WINDOW PANE ─────────────────────────────────────────────────────────────
function WindowPane({ position, rotation, lit }) {
  return (
    <mesh position={position} rotation={rotation ?? [0, 0, 0]}>
      <planeGeometry args={[0.38, 0.52]} />
      <meshStandardMaterial
        color={lit ? '#FFD700' : '#080812'}
        emissive={lit ? '#FF8800' : '#000'}
        emissiveIntensity={lit ? 0.6 : 0}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

// ─── APARTMENT BUILDING ───────────────────────────────────────────────────────
function ApartmentBuilding({ position, height, color }) {
  const floors = Math.floor(height / 1.5)

  const windowData = useMemo(() => {
    const wins = []
    for (let f = 0; f < floors; f++) {
      for (let c = -1; c <= 1; c++) {
        wins.push({ f, c, lit: Math.random() > 0.38, side: false })
      }
      if (f % 2 === 0) wins.push({ f, c: 0, lit: Math.random() > 0.4, side: true })
    }
    return wins
  }, [floors]) // eslint-disable-line

  const [px, py, pz] = position

  return (
    <group position={[px, py, pz]}>
      {/* Main body */}
      <Box3 pos={[0, 0, 0]} size={[2.4, height, 2.1]} color={color} />
      {/* Roof cap */}
      <Box3 pos={[0, height / 2 + 0.07, 0]} size={[2.65, 0.14, 2.3]} color="#0b0b18" />
      {/* Water tower body */}
      <Cyl pos={[0.55, height / 2 + 0.9, 0.1]} args={[0.2, 0.27, 0.95, 8]} color="#3a2416" />
      {/* Water tower cap */}
      <Cyl pos={[0.55, height / 2 + 1.42, 0.1]} args={[0.22, 0.22, 0.07, 8]} color="#241a0f" />
      {/* Building steps */}
      <Box3 pos={[0, -height / 2 - 0.14, 0]} size={[2.85, 0.28, 2.45]} color="#0e0e1c" />

      {/* Front windows */}
      {windowData.filter(w => !w.side).map(({ f, c, lit }, i) => (
        <WindowPane
          key={`fw-${i}`}
          position={[c * 0.65, -height / 2 + 0.85 + f * 1.44, 1.07]}
          lit={lit}
        />
      ))}
      {/* Side windows */}
      {windowData.filter(w => w.side).map(({ f, lit }, i) => (
        <WindowPane
          key={`sw-${i}`}
          position={[1.22, -height / 2 + 0.85 + f * 2.88, 0]}
          rotation={[0, Math.PI / 2, 0]}
          lit={lit}
        />
      ))}
    </group>
  )
}

// ─── FULL CITY ────────────────────────────────────────────────────────────────
function City() {
  const BUILDINGS = useMemo(() => [
    { pos: [-14, 0, -9],  h: 16, c: '#1a1a2e' },
    { pos: [-9,  0, -11], h: 22, c: '#16213e' },
    { pos: [-4,  0, -13], h: 14, c: '#0f1a2e' },
    { pos: [0,   0, -14], h: 26, c: '#12122a' },
    { pos: [4,   0, -12], h: 18, c: '#1a1a2e' },
    { pos: [9,   0, -10], h: 20, c: '#16213e' },
    { pos: [14,  0, -8],  h: 24, c: '#0f1a2e' },
    { pos: [-16, 0, -1],  h: 12, c: '#1e1e3e' },
    { pos: [16,  0, -1],  h: 15, c: '#1e1e3e' },
    { pos: [-11, 0,  7],  h: 10, c: '#1a1a2e' },
    { pos: [11,  0,  7],  h: 12, c: '#16213e' },
    { pos: [-5,  0,  9],  h: 8,  c: '#0f1a2e' },
    { pos: [5,   0,  9],  h: 9,  c: '#1a1a2e' },
    { pos: [-24, 0, -20], h: 30, c: '#0c0c18' },
    { pos: [-16, 0, -22], h: 38, c: '#0c0c18' },
    { pos: [0,   0, -25], h: 42, c: '#0a0a15' },
    { pos: [16,  0, -22], h: 35, c: '#0c0c18' },
    { pos: [24,  0, -20], h: 28, c: '#0c0c18' },
  ], [])

  return (
    <group>
      {BUILDINGS.map((b, i) => (
        <ApartmentBuilding
          key={i}
          position={[b.pos[0], b.h / 2 - 4, b.pos[2]]}
          height={b.h}
          color={b.c}
        />
      ))}

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#06060f" roughness={0.98} />
      </mesh>

      {/* Street lane markings */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, -3.99, 0]}>
          <planeGeometry args={[0.06, 120]} />
          <meshStandardMaterial color="#ffffff" opacity={0.07} transparent />
        </mesh>
      ))}

      {/* City ambient point lights */}
      <pointLight position={[-9, 3, 0]} color="#ff4400" intensity={0.9} distance={14} />
      <pointLight position={[9, 3, 0]} color="#0044ff" intensity={0.9} distance={14} />
      <pointLight position={[0, 3, 8]} color="#ff0055" intensity={0.7} distance={12} />
      <pointLight position={[0, 20, -10]} color="#223366" intensity={1} distance={30} />
    </group>
  )
}

// ─── PROCEDURAL SPIDER-MAN ────────────────────────────────────────────────────
function ProceduralSpidey() {
  return (
    <group scale={[0.65, 0.65, 0.65]}>
      {/* Torso */}
      <Cyl pos={[0, 0, 0]} args={[0.32, 0.27, 0.88, 12]} color="#CC0000" />
      {/* Head */}
      <Sph pos={[0, 0.7, 0]} r={0.3} color="#CC0000" />
      {/* Eyes */}
      <Sph pos={[-0.11, 0.77, 0.25]} r={0.09} color="#ffffff" emissive="#8888ff" emissiveInt={0.4} />
      <Sph pos={[0.11, 0.77, 0.25]} r={0.09} color="#ffffff" emissive="#8888ff" emissiveInt={0.4} />
      {/* Legs */}
      <Cyl pos={[-0.17, -0.77, 0]} rot={[0.15, 0, 0.12]} args={[0.12, 0.11, 0.78, 10]} color="#003DA5" />
      <Cyl pos={[0.17, -0.77, 0]} rot={[-0.15, 0, -0.12]} args={[0.12, 0.11, 0.78, 10]} color="#003DA5" />
      {/* Arms */}
      <Cyl pos={[-0.48, 0.1, 0]} rot={[0, 0, 0.75]} args={[0.09, 0.08, 0.65, 10]} color="#CC0000" />
      <Cyl pos={[0.48, 0.1, 0]} rot={[0, 0, -0.75]} args={[0.09, 0.08, 0.65, 10]} color="#CC0000" />
    </group>
  )
}

// ─── WEB THREAD ───────────────────────────────────────────────────────────────
function WebThread() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.rotation.z = Math.sin(t * 2.2) * 0.35
    ref.current.scale.y = 0.7 + Math.abs(Math.sin(t * 1.8)) * 0.5
  })
  return (
    <group ref={ref} position={[0.38, 0.1, 0]}>
      <Cyl
        pos={[1.4, 2, 0]}
        rot={[0, 0, -0.4]}
        args={[0.010, 0.003, 4, 4]}
        color="#d4c4a0"
      />
    </group>
  )
}

// ─── OBJ SPIDER-MAN (loads real model, falls back to procedural) ──────────────
function SpiderManModel({ scrollProgress }) {
  const groupRef = useRef()
  const [obj, setObj] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let cancelled = false

    const tryLoad = () => {
      const mtlLoader = new MTLLoader()
      mtlLoader.load(
        '/models/M-CoC_iOS_HERO_Peter_Parker_Spider-Man_Stark_Enhanced.mtl',
        (materials) => {
          if (cancelled) return
          try {
            materials.preload()
            const objLoader = new OBJLoader()
            objLoader.setMaterials(materials)
            objLoader.load(
              '/models/M-CoC_iOS_HERO_Peter_Parker_Spider-Man_Stark_Enhanced.obj',
              (loaded) => {
                if (cancelled) return
                const tex = new THREE.TextureLoader()
                  .load('/textures/spiderman_body_d.png')
                loaded.traverse(child => {
                  if (child.isMesh) {
                    child.material = new THREE.MeshStandardMaterial({
                      map: tex,
                      roughness: 0.5,
                      metalness: 0.2,
                    })
                    child.castShadow = true
                    // Ensure geometry is valid
                    if (child.geometry) {
                      child.geometry.computeVertexNormals()
                    }
                  }
                })
                loaded.scale.set(1.8, 1.8, 1.8)
                loaded.rotation.y = Math.PI
                setObj(loaded)
              },
              undefined,
              () => { if (!cancelled) setLoadFailed(true) }
            )
          } catch {
            if (!cancelled) setLoadFailed(true)
          }
        },
        undefined,
        () => { if (!cancelled) setLoadFailed(true) }
      )
    }

    tryLoad()
    return () => { cancelled = true }
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    const swingX = Math.sin(t * 0.7) * 5
    const swingY = 6 + Math.abs(Math.sin(t * 1.3)) * 3.5
    const pathZ = -2 + Math.cos(t * 0.4) * 2

    groupRef.current.position.set(
      swingX + (scrollProgress - 0.5) * 15,
      swingY,
      pathZ
    )
    groupRef.current.rotation.y = Math.atan2(Math.cos(t * 0.7), 1) + Math.PI / 2
    groupRef.current.rotation.z = Math.sin(t * 1.3) * 0.18
  })

  return (
    <group ref={groupRef}>
      {obj ? <primitive object={obj} /> : <ProceduralSpidey />}
      <WebThread />
      <pointLight color="#CC0000" intensity={2} distance={6} />
    </group>
  )
}

// ─── WEB PARTICLES — fixed for Three.js r160+ ────────────────────────────────
function WebParticles() {
  const COUNT = 100
  const ref = useRef()

  // Create geometry directly instead of using bufferAttribute JSX
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = (Math.random() - 0.5) * 35 + 5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 12
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  const material = useMemo(() => new THREE.PointsMaterial({
    color: '#CC0000',
    size: 0.055,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.45,
  }), [])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.008
  })

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  return <points ref={ref} geometry={geometry} material={material} />
}

// ─── 3D SECTION LABELS ────────────────────────────────────────────────────────
function SectionLabels({ activeSection }) {
  const LABELS = [
    { id: 'about',    pos: [-5,  9, -5],  text: '◉ ABOUT' },
    { id: 'skills',   pos: [5,  11, -6],  text: '◉ SKILLS' },
    { id: 'projects', pos: [-4, 13, -5],  text: '◉ PROJECTS' },
    { id: 'tools',    pos: [6,  15, -4],  text: '◉ TOOLS' },
    { id: 'contact',  pos: [-3, 17, -6],  text: '◉ CONTACT' },
  ]

  return (
    <>
      {LABELS.map(({ id, pos, text }) => (
        <Float key={id} speed={1.4} floatIntensity={0.45} rotationIntensity={0.05}>
          <Text
            position={pos}
            fontSize={0.2}
            color={activeSection === id ? '#CC0000' : '#334466'}
            anchorX="center"
            letterSpacing={0.12}
          >
            {text}
          </Text>
        </Float>
      ))}
    </>
  )
}

// ─── SCROLL-DRIVEN CAMERA ─────────────────────────────────────────────────────
function CameraRig({ scrollProgress }) {
  useFrame(({ camera }) => {
    const tx = Math.sin(scrollProgress * Math.PI * 1.8) * 3.5
    const ty = 4 + scrollProgress * 9
    const tz = 18 - scrollProgress * 5.5
    camera.position.x += (tx - camera.position.x) * 0.035
    camera.position.y += (ty - camera.position.y) * 0.035
    camera.position.z += (tz - camera.position.z) * 0.035
    camera.lookAt(0, scrollProgress * 7 - 1, -5)
  })
  return null
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export default function SpiderManWorld({ scrollProgress, activeSection }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 4, 18], fov: 65 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor('#04040a')
      }}
      dpr={[1, 1.5]}
    >
      {/* Fog */}
      <fog attach="fog" args={['#04040a', 28, 70]} />

      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[10, 22, 10]}
        intensity={1.3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#9999cc"
      />
      <pointLight position={[0, 16, 5]} color="#CC0000" intensity={2.5} distance={22} />
      <pointLight position={[-12, 8, 0]} color="#003DA5" intensity={1.8} distance={20} />

      {/* Stars */}
      <Stars radius={100} depth={50} count={2000} factor={3} saturation={0} fade speed={0.4} />

      {/* Animated camera */}
      <CameraRig scrollProgress={scrollProgress} />

      {/* Scene content */}
      <Suspense fallback={null}>
        <City />
        <SpiderManModel scrollProgress={scrollProgress} />
        <WebParticles />
        <SectionLabels activeSection={activeSection} />
      </Suspense>
    </Canvas>
  )
}
