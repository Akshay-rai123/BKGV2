'use client';

import { useRef, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Coin Data Interface ── */
interface CoinInstance {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  layer: 'bg' | 'mid' | 'fg';
  phase: number;
  delay: number;
}

/* ── 3D Falling Coins with 3-Layer Depth System ── */
function FallingCoinsLayer({ mobile = false }: { mobile?: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const totalCount = mobile ? 7 : 14;

  const coins = useMemo<CoinInstance[]>(() => {
    const list: CoinInstance[] = [];

    // 1. Background Layer: small, dim, deep Z, slow fall
    const bgCount = mobile ? 3 : 5;
    for (let i = 0; i < bgCount; i++) {
      list.push({
        x: 0.6 + Math.random() * 3.8,
        y: 6 + Math.random() * 8 + (i / bgCount) * 4,
        z: -3.8 + Math.random() * 1.5,
        vx: -0.002 - Math.random() * 0.003,
        vy: -(0.012 + Math.random() * 0.012),
        vz: (Math.random() - 0.5) * 0.002,
        rx: (Math.random() - 0.5) * 0.02,
        ry: 0.015 + Math.random() * 0.025,
        rz: (Math.random() - 0.5) * 0.01,
        scale: 0.35 + Math.random() * 0.12,
        layer: 'bg',
        phase: Math.random() * Math.PI * 2,
        delay: Math.random() * 4,
      });
    }

    // 2. Midground Layer: medium size, standard speed, realistic gold reflection
    const midCount = mobile ? 2 : 5;
    for (let i = 0; i < midCount; i++) {
      list.push({
        x: 1.0 + Math.random() * 3.4,
        y: 6 + Math.random() * 8 + (i / midCount) * 4,
        z: -1.8 + Math.random() * 1.8,
        vx: -0.004 - Math.random() * 0.005,
        vy: -(0.018 + Math.random() * 0.018),
        vz: (Math.random() - 0.5) * 0.003,
        rx: (Math.random() - 0.5) * 0.03,
        ry: 0.02 + Math.random() * 0.035,
        rz: (Math.random() - 0.5) * 0.015,
        scale: 0.58 + Math.random() * 0.15,
        layer: 'mid',
        phase: Math.random() * Math.PI * 2,
        delay: Math.random() * 5,
      });
    }

    // 3. Foreground Layer: large, sharper, brighter, specular highlights
    const fgCount = mobile ? 2 : 4;
    for (let i = 0; i < fgCount; i++) {
      list.push({
        x: 1.4 + Math.random() * 3.0,
        y: 7 + Math.random() * 8 + (i / fgCount) * 4,
        z: 0.5 + Math.random() * 1.5,
        vx: -0.005 - Math.random() * 0.007,
        vy: -(0.024 + Math.random() * 0.022),
        vz: (Math.random() - 0.5) * 0.004,
        rx: (Math.random() - 0.5) * 0.04,
        ry: 0.025 + Math.random() * 0.045,
        rz: (Math.random() - 0.5) * 0.02,
        scale: 0.88 + Math.random() * 0.22,
        layer: 'fg',
        phase: Math.random() * Math.PI * 2,
        delay: Math.random() * 6,
      });
    }

    return list;
  }, [mobile]);

  const stateRef = useRef(
    coins.map((c) => ({
      ...c,
      currX: c.x,
      currY: c.y,
      currZ: c.z,
      rotX: Math.random() * Math.PI * 2,
      rotY: Math.random() * Math.PI * 2,
      rotZ: Math.random() * Math.PI * 2,
      age: 0,
    }))
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);

    stateRef.current.forEach((c, i) => {
      c.age += dt;

      if (c.age < c.delay) {
        dummy.position.set(999, 999, 999);
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        return;
      }

      const accel = 1 + Math.min((c.age - c.delay) * 0.04, 0.6);
      c.currY += c.vy * accel;
      c.currX += c.vx + Math.sin(c.age * 0.4 + c.phase) * 0.0025;
      c.currZ += c.vz;

      // Wrap when fallen past viewport bottom
      if (c.currY < -7.5) {
        c.currY = 8.5 + Math.random() * 6.5;
        // Keep protected content area on the left: spawn on center-right (x: 0.8 .. 4.2)
        c.currX = 0.8 + Math.random() * 3.4;
        c.currZ = c.layer === 'bg' ? -3.8 + Math.random() * 1.5 : c.layer === 'mid' ? -1.8 + Math.random() * 1.8 : 0.5 + Math.random() * 1.5;
        c.delay = 0;
      }

      c.rotX += c.rx;
      c.rotY += c.ry;
      c.rotZ += c.rz;

      dummy.position.set(c.currX, c.currY, c.currZ);
      dummy.rotation.set(c.rotX, c.rotY, c.rotZ);
      dummy.scale.setScalar(c.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  // Beveled cylinder geometry
  const geometry = useMemo(() => new THREE.CylinderGeometry(0.52, 0.52, 0.12, 64, 1), []);

  // Premium Physical Metallic Material (Gold Tiers #C8973A, #E8B84B, #F5D98A)
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xd4af37),
        metalness: 0.98,
        roughness: 0.18,
        envMapIntensity: 2.2,
      }),
    []
  );

  return <instancedMesh ref={meshRef} args={[geometry, material, totalCount]} castShadow />;
}

/* ── Golden Stardust Particle Dust ── */
function StardustParticles({ count = 350 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null!);

  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.25) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = -3.5 + Math.random() * 3.5;
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return bg;
  }, [count]);

  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: 0xf5d98a,
        size: 0.022,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const timerRef = useRef<THREE.Timer | null>(null);
  if (!timerRef.current) {
    timerRef.current = new THREE.Timer();
  }

  useFrame(() => {
    if (!pointsRef.current) return;
    const timer = timerRef.current!;
    timer.update();
    const elapsed = timer.getElapsed();
    pointsRef.current.rotation.y = Math.sin(elapsed * 0.035) * 0.06;
    pointsRef.current.rotation.x = Math.cos(elapsed * 0.025) * 0.03;
  });

  return <points ref={pointsRef} geometry={geo} material={mat} />;
}

/* ── Mouse Parallax Rig with Smooth Camera Lerp ── */
function ParallaxCameraRig({ disabled = false }: { disabled?: boolean }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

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
    camera.position.x += (mouse.current.x * 0.16 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current.y * 0.10 - camera.position.y) * 0.04;
    camera.lookAt(1.2, 0, 0);
  });

  return null;
}

/* ── Main Exported BKGPlatformBackground Component ── */
export default function BKGPlatformBackground({
  mobile = false,
  reducedMotion = false,
}: {
  mobile?: boolean;
  reducedMotion?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll parallax effect
  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 1200) {
        el.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0)`;
        el.style.opacity = String(Math.max(0, 1 - scrollY / 900));
      }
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
        willChange: 'transform, opacity',
      }}
    >
      {/* ─── Atmosphere 1: Warm Golden Radial Beam & Spotlight ─── */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '580px',
          height: '920px',
          background:
            'conic-gradient(from 175deg at 50% 0%, transparent 140deg, rgba(200, 151, 58, 0.16) 168deg, rgba(232, 184, 75, 0.30) 180deg, rgba(200, 151, 58, 0.16) 192deg, transparent 220deg)',
          filter: 'blur(60px)',
          opacity: 0.9,
          zIndex: 0,
        }}
      />

      {/* ─── Atmosphere 2: Subtle Emerald Accent Glow on Lower Right ─── */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
          opacity: 0.8,
          zIndex: 0,
        }}
      />

      {/* ─── Atmosphere 3: Depth Vignette Overlay ─── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 75% 35%, rgba(200, 151, 58, 0.08) 0%, transparent 60%), radial-gradient(circle at 20% 50%, rgba(5, 6, 10, 0.9) 0%, rgba(5, 6, 10, 0.2) 100%)',
          zIndex: 0,
        }}
      />

      {/* ─── 3D Falling Coins & Particles Canvas ─── */}
      {!reducedMotion && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 48 }}
            dpr={[1, mobile ? 1.5 : 2]}
            style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            {/* Cinematic 4-Point Gold Lighting */}
            <directionalLight position={[4, 6, 5]} intensity={2.9} color="#FFE8A3" />
            <pointLight position={[6, 2, -3]} intensity={4.5} color="#C8973A" distance={18} />
            <ambientLight intensity={0.35} color="#1A1208" />
            <directionalLight position={[-3, 4, 2]} intensity={0.9} color="#FFF8E7" />

            <Suspense fallback={null}>
              <ParallaxCameraRig disabled={mobile} />
              <StardustParticles count={mobile ? 150 : 350} />
              <FallingCoinsLayer mobile={mobile} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
