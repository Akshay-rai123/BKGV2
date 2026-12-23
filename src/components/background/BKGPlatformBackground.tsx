'use client';

import { useRef, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/lib/theme/ThemeProvider';

// ─────────────────────────────────────────────────────────────
// 1. SOFT CIRCULAR PARTICLE TEXTURE GENERATOR
// ─────────────────────────────────────────────────────────────
function createCircleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.25, 'rgba(246, 217, 147, 0.9)');
    gradient.addColorStop(0.6, 'rgba(201, 163, 90, 0.4)');
    gradient.addColorStop(1, 'rgba(201, 163, 90, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// ─────────────────────────────────────────────────────────────
// 2. 3D SOVEREIGN GOLD CRYSTAL & ORBITAL RECOVERY NODE
// ─────────────────────────────────────────────────────────────
function GoldCrystalGeode({ mobile = false }: { mobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const coreLightRef = useRef<THREE.PointLight>(null!);

  // Geometries for multi-faceted gold crystals
  const octaGeom = useMemo(() => new THREE.OctahedronGeometry(1, 0), []);
  const dodecaGeom = useMemo(() => new THREE.DodecahedronGeometry(0.85, 0), []);
  const icosaGeom = useMemo(() => new THREE.IcosahedronGeometry(0.65, 0), []);
  const ringGeom = useMemo(() => new THREE.TorusGeometry(2.1, 0.016, 16, 100), []);
  const outerRingGeom = useMemo(() => new THREE.TorusGeometry(2.9, 0.01, 16, 100), []);

  // Radiant Champagne Gold PBR Materials with high specular reflection
  const goldMaterialPolished = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xf7df9c),
        metalness: 0.96,
        roughness: 0.12,
        emissive: new THREE.Color(0x6a4812),
        emissiveIntensity: 0.38,
        flatShading: true,
      }),
    []
  );

  const goldMaterialWarm = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xdfbe7d),
        metalness: 0.94,
        roughness: 0.18,
        emissive: new THREE.Color(0x4a320c),
        emissiveIntensity: 0.3,
        flatShading: true,
      }),
    []
  );

  const goldRingMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(0xdfbe7d),
        transparent: true,
        opacity: 0.4,
      }),
    []
  );

  const { viewport } = useThree();

  // Position 3D Gold Geode prominently in the CENTER between left and right columns
  const basePos = useMemo<[number, number, number]>(() => {
    if (mobile || viewport.width < 9.0) {
      return [0, -0.3, -2.2];
    }
    return [0, 0.05, -0.6];
  }, [mobile, viewport.width]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Cinematic entrance scale-in
    const entranceProgress = Math.min(t / 1.8, 1);
    const responsiveScale = mobile ? 0.75 : 1.15;
    const entranceScale = (0.65 + 0.35 * (1 - Math.pow(1 - entranceProgress, 3))) * responsiveScale;
    groupRef.current.scale.setScalar(entranceScale);

    // Organic levitation & multi-axis rotation
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.rotation.x = Math.sin(t * 0.14) * 0.12 + 0.08;
    groupRef.current.position.y = basePos[1] + Math.sin(t * 0.45) * 0.12;

    // Counter-rotating orbital rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.22 + Math.sin(t * 0.18) * 0.12;
      ring1Ref.current.rotation.y = -t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.32 + Math.cos(t * 0.14) * 0.1;
      ring2Ref.current.rotation.z = t * 0.16;
    }

    // Inner heart-core breathing pulse with initial ignition
    if (coreLightRef.current) {
      const ignition = t < 2.0 ? Math.sin((t / 2.0) * Math.PI) * 2.5 : 0;
      coreLightRef.current.intensity = 4.2 + ignition + Math.sin(t * 1.5) * 1.2;
    }
  });

  return (
    <group ref={groupRef} position={basePos}>
      {/* Internal warm core glow */}
      <pointLight ref={coreLightRef} color="#ffe8b0" intensity={4.5} distance={12} decay={2} />

      {/* Central Gold Crystal Geode */}
      <mesh geometry={octaGeom} material={goldMaterialPolished} scale={[1.35, 1.6, 1.35]} position={[0, 0, 0]} />
      <mesh geometry={dodecaGeom} material={goldMaterialWarm} scale={[1.05, 1.15, 1.05]} position={[0.35, 0.45, -0.25]} rotation={[0.4, 0.8, 0.2]} />
      <mesh geometry={icosaGeom} material={goldMaterialPolished} scale={[0.85, 0.95, 0.85]} position={[-0.45, -0.35, 0.35]} rotation={[-0.5, 0.3, 0.6]} />

      {/* Satellite Faceted Gold Shards in Orbit */}
      <mesh geometry={octaGeom} material={goldMaterialPolished} position={[1.7, 0.7, 0.4]} scale={0.4} rotation={[0.6, 0.2, 0.4]} />
      <mesh geometry={dodecaGeom} material={goldMaterialWarm} position={[-1.6, 0.5, -0.5]} scale={0.35} rotation={[-0.4, 0.9, 0.2]} />
      <mesh geometry={icosaGeom} material={goldMaterialPolished} position={[0.6, -1.4, 0.7]} scale={0.42} rotation={[0.2, -0.5, 0.8]} />
      <mesh geometry={octaGeom} material={goldMaterialPolished} position={[-1.1, -1.1, -0.4]} scale={0.32} rotation={[0.8, 0.4, -0.3]} />
      <mesh geometry={dodecaGeom} material={goldMaterialWarm} position={[1.1, 1.5, -0.6]} scale={0.3} rotation={[-0.3, -0.6, 0.5]} />
      <mesh geometry={icosaGeom} material={goldMaterialPolished} position={[-0.5, 1.7, 0.5]} scale={0.28} rotation={[0.5, 0.7, -0.2]} />

      {/* Elegant Golden Orbital Filaments */}
      <mesh ref={ring1Ref} geometry={ringGeom} material={goldRingMaterial} />
      <mesh ref={ring2Ref} geometry={outerRingGeom} material={goldRingMaterial} />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. VOLUMETRIC GOLD PARTICLES & DRIFTING DUST
// ─────────────────────────────────────────────────────────────
function GoldDustSystem({ count = 220, circleTex }: { count?: number; circleTex: THREE.Texture }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const posArray = useRef<Float32Array>(null!);
  const velArray = useRef<Float32Array>(null!);
  const phaseArray = useRef<Float32Array>(null!);

  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const phase = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3]     = -3 + Math.random() * 12;
      pos[i * 3 + 1] = -6 + Math.random() * 12;
      pos[i * 3 + 2] = -4 + Math.random() * 5.5;

      vel[i * 3]     = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 1] = 0.004 + Math.random() * 0.008;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
      phase[i]       = Math.random() * Math.PI * 2;
    }

    posArray.current   = pos;
    velArray.current   = vel;
    phaseArray.current = phase;

    const bufferGeo = new THREE.BufferGeometry();
    bufferGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return bufferGeo;
  }, [count]);

  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color(0xf7df9c),
        size: 0.09,
        map: circleTex,
        transparent: true,
        opacity: 0.68,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [circleTex]
  );

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const vel = velArray.current;
    const ph = phaseArray.current;

    for (let i = 0; i < count; i++) {
      const wobble = Math.sin(t * 0.8 + ph[i]) * 0.003;
      pos[i * 3]     += (vel[i * 3] + wobble) * dt * 60;
      pos[i * 3 + 1] += vel[i * 3 + 1] * dt * 60;
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt * 60;

      // Wrap smoothly
      if (pos[i * 3 + 1] > 6.5) {
        pos[i * 3 + 1] = -6;
        pos[i * 3]     = -3 + Math.random() * 12;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geo} material={mat} />;
}

// ─────────────────────────────────────────────────────────────
// 4. INTERACTIVE MOUSE RIG WITH SPECULAR LIGHT TRACKING
// ─────────────────────────────────────────────────────────────
function InteractiveCameraAndLight({ disabled = false }: { disabled?: boolean }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const keyLightRef = useRef<THREE.PointLight>(null!);

  useEffect(() => {
    if (disabled) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [disabled]);

  useFrame(() => {
    if (disabled) return;
    // Camera parallax
    camera.position.x += (mouse.current.x * 0.22 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current.y * 0.15 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    // Key light follows cursor to illuminate gold facets dynamically
    if (keyLightRef.current) {
      keyLightRef.current.position.x = 4.0 + mouse.current.x * 2.0;
      keyLightRef.current.position.y = 3.0 - mouse.current.y * 1.5;
    }
  });

  return (
    <>
      <pointLight ref={keyLightRef} position={[5.0, 3.5, 3.5]} intensity={4.8} color="#fff6e0" distance={20} decay={2} />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. 3D SCENE CONTAINER
// ─────────────────────────────────────────────────────────────
function HeroScene({ mobile, reduced }: { mobile: boolean; reduced: boolean }) {
  const circleTex = useMemo(() => createCircleTexture(), []);

  return (
    <>
      {/* Ambient Fill */}
      <ambientLight intensity={0.65} color="#2a2216" />

      {/* Main Luxury Directional Key Light */}
      <directionalLight position={[7, 8, 6]} intensity={3.2} color="#fbf4e4" />

      {/* Front-Fill Light for Specular Facet Shimmer */}
      <directionalLight position={[1, 2, 5]} intensity={1.8} color="#dfbe7d" />

      {/* Gold Backlight Rim */}
      <pointLight position={[6, -2, -3]} intensity={4.0} color="#c9a35a" distance={18} decay={2} />

      {/* Cool Obsidian Contrast Light */}
      <directionalLight position={[-6, 2, 2]} intensity={0.4} color="#303b4d" />

      {/* Mouse Interaction Rig */}
      <InteractiveCameraAndLight disabled={mobile || reduced} />

      {/* Core 3D Elements */}
      <GoldCrystalGeode mobile={mobile} />
      <GoldDustSystem count={mobile ? 90 : 210} circleTex={circleTex} />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. CSS GEOLOGICAL BACKDROP & AESTHETIC VIGNETTES
// ─────────────────────────────────────────────────────────────
function GeologicalAtmosphere({ isLight }: { isLight: boolean }) {
  if (isLight) {
    return (
      <>
        {/* Warm Editorial Alabaster Substrate */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 90% 80% at 80% 35%, #F2EBDC 0%, #F7F5EE 52%, #FAF8F2 100%)',
            zIndex: 0,
          }}
        />

        {/* Warm Golden Halo Behind Center Crystal */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '760px',
            height: '760px',
            background:
              'radial-gradient(circle, rgba(226, 174, 62, 0.26) 0%, rgba(201, 163, 90, 0.13) 36%, rgba(247, 245, 238, 0) 72%)',
            filter: 'blur(42px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        {/* Subtle Left Narrative Readability Protection */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(247, 245, 238, 0.94) 0%, rgba(247, 245, 238, 0.80) 45%, rgba(247, 245, 238, 0.35) 75%, transparent 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Soft Edge Fade */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(247, 245, 238, 0.72) 0%, transparent 18%, transparent 82%, rgba(247, 245, 238, 0.92) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      </>
    );
  }

  return (
    <>
      {/* Deep Obsidian Radial Substrate */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 90% 80% at 80% 35%, #19140b 0%, #0d1015 45%, #0a0a0a 100%)',
          zIndex: 0,
        }}
      />

      {/* Luminous Champagne Radial Flare Behind Crystal Node */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '2%',
          width: '780px',
          height: '115%',
          background:
            'radial-gradient(circle at 65% 40%, rgba(246, 217, 147, 0.18) 0%, rgba(201, 163, 90, 0.09) 35%, rgba(13, 16, 21, 0) 70%)',
          filter: 'blur(45px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Conic Aurora Light Shaft */}
      <div
        style={{
          position: 'absolute',
          top: '-25%',
          right: '8%',
          width: '650px',
          height: '1000px',
          background:
            'conic-gradient(from 182deg at 58% 0%, transparent 142deg, rgba(201, 163, 90, 0.08) 166deg, rgba(246, 217, 147, 0.16) 180deg, rgba(201, 163, 90, 0.08) 194deg, transparent 218deg)',
          filter: 'blur(52px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Fine Mineral Bedrock Striations */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            repeating-linear-gradient(
              160deg,
              rgba(201, 163, 90, 0.018) 0px, rgba(201, 163, 90, 0.018) 1px,
              transparent 1px, transparent 32px
            ),
            repeating-linear-gradient(
              130deg,
              rgba(255, 255, 255, 0.01) 0px, rgba(255, 255, 255, 0.01) 1px,
              transparent 1px, transparent 44px
            )
          `,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Left Column Narrative Readability Protection (Deep Obsidian Gradient) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(10, 10, 10, 0.97) 0%, rgba(10, 10, 10, 0.85) 42%, rgba(10, 10, 10, 0.3) 72%, transparent 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Top & Bottom Cinematic Edge Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10, 10, 10, 0.8) 0%, transparent 18%, transparent 82%, rgba(10, 10, 10, 0.9) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. EXPORTED COMPONENT
// ─────────────────────────────────────────────────────────────
export default function BKGPlatformBackground({
  mobile = false,
  reducedMotion = false,
}: {
  mobile?: boolean;
  reducedMotion?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  useEffect(() => {
    setMounted(true);

    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < 1200) {
          const progress = scrollY / 1200;
          el.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0)`;
          el.style.opacity   = String(Math.max(0, 1 - progress * 1.15));
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="bkg-platform-background"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: mounted ? 1 : 0,
        transition: 'opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform, opacity',
      }}
    >
      {/* Background Atmosphere */}
      <GeologicalAtmosphere isLight={isLight} />

      {/* 3D WebGL Canvas — keep original luminous gold crystal & glow in both themes */}
      {!reducedMotion && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
          <Canvas
            camera={{ position: [0, 0, 7.2], fov: 48 }}
            dpr={[1, mobile ? 1.5 : 2]}
            style={{ width: '100%', height: '100%' }}
            gl={{
              antialias: !mobile,
              alpha: true,
              powerPreference: 'high-performance',
            }}
          >
            <HeroScene mobile={mobile} reduced={reducedMotion} />
          </Canvas>
        </div>
      )}

      {/* Static Reduced Motion Fallback */}
      {reducedMotion && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background: isLight
              ? 'radial-gradient(ellipse 65% 55% at 75% 40%, rgba(166, 120, 36, 0.14) 0%, transparent 70%)'
              : 'radial-gradient(ellipse 65% 55% at 75% 40%, rgba(246, 217, 147, 0.14) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
