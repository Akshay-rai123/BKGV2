'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

/* ── Particle Dust & Gold Embers ────────────────────────────── */
function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 1800;

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      sc[i] = Math.random() * 0.6 + 0.15;
    }
    return [pos, sc];
  }, [count]);

  const timerRef = useRef<THREE.Timer | null>(null);
  if (!timerRef.current) {
    timerRef.current = new THREE.Timer();
  }

  useFrame(() => {
    if (!meshRef.current) return;
    const timer = timerRef.current!;
    timer.update();
    const elapsed = timer.getElapsed();
    meshRef.current.rotation.y = elapsed * 0.02;
    meshRef.current.rotation.x = Math.sin(elapsed * 0.015) * 0.08;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#F5D98A"
        transparent
        opacity={0.65}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ── Luxury 3D Gold Bullion Coin ───────────────────────────── */
function GoldCoin() {
  const groupRef = useRef<THREE.Group>(null);
  const coinRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { mouse, viewport } = useThree();

  // Responsive scale based on viewport width
  const scale = viewport.width < 5 ? 0.78 : 1.0;

  useFrame(() => {
    if (!groupRef.current || !coinRef.current) return;

    // Slow continuous self-rotation
    coinRef.current.rotation.y += 0.005;

    // Smooth cursor-following tilt (lerp)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouse.y * 0.12,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.15,
      0.06
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      mouse.x * 0.25,
      0.04
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      mouse.y * 0.2,
      0.04
    );
  });

  return (
    <group ref={groupRef} scale={scale}>
      <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.45}>
        {/* Main Coin Cylinder */}
        <mesh ref={coinRef} castShadow receiveShadow>
          <cylinderGeometry args={[2.3, 2.3, 0.32, 128]} />
          <meshPhysicalMaterial
            color="#C8973A"
            metalness={0.96}
            roughness={0.14}
            clearcoat={0.6}
            clearcoatRoughness={0.08}
            reflectivity={1}
            envMapIntensity={2.8}
          />

          {/* Chamfered Outer Bezel Rim */}
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[2.3, 0.06, 24, 128]} />
            <meshPhysicalMaterial
              color="#F5D98A"
              metalness={1}
              roughness={0.08}
              envMapIntensity={3.2}
            />
          </mesh>

          {/* Front Face Embossed Border Ring */}
          <mesh position={[0, 0.17, 0]}>
            <torusGeometry args={[1.9, 0.04, 16, 96]} />
            <meshPhysicalMaterial
              color="#E8B84B"
              metalness={0.98}
              roughness={0.1}
              envMapIntensity={3}
            />
          </mesh>

          {/* Back Face Embossed Border Ring */}
          <mesh position={[0, -0.17, 0]}>
            <torusGeometry args={[1.9, 0.04, 16, 96]} />
            <meshPhysicalMaterial
              color="#E8B84B"
              metalness={0.98}
              roughness={0.1}
              envMapIntensity={3}
            />
          </mesh>

          {/* Front Face Emblem / Disk */}
          <mesh position={[0, 0.175, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.75, 64]} />
            <meshPhysicalMaterial
              color="#D4A347"
              metalness={0.92}
              roughness={0.2}
              envMapIntensity={2.4}
            />
          </mesh>

          {/* Back Face Emblem / Disk */}
          <mesh position={[0, -0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.75, 64]} />
            <meshPhysicalMaterial
              color="#D4A347"
              metalness={0.92}
              roughness={0.2}
              envMapIntensity={2.4}
            />
          </mesh>
        </mesh>

        {/* Orbiting Golden Energy Halo */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[3.2, 0.015, 16, 128]} />
          <meshBasicMaterial color="#E8B84B" transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

/* ── Scene Lights ───────────────────────────────────────────── */
function SceneLights() {
  return (
    <>
      {/* Warm Golden Key Light */}
      <directionalLight position={[6, 7, 5]} intensity={2.8} color="#FFE6A3" />
      {/* Sapphire Cool Rim Light */}
      <directionalLight position={[-7, -3, -5]} intensity={1.2} color="#38BDF8" />
      {/* Crisp White Top Rim Light */}
      <directionalLight position={[0, 9, -4]} intensity={1.5} color="#FFFFFF" />
      {/* Ambient Base Light */}
      <ambientLight intensity={0.25} color="#05060A" />
      {/* Underside Gold Point Glow */}
      <pointLight position={[0, -4, 2]} intensity={1.8} color="#C8973A" distance={12} />
    </>
  );
}

/* ── Hero Scene Canvas Component ───────────────────────────── */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 40 }}
      style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <Environment preset="city" />
        <GoldCoin />
        <ParticleField />
      </Suspense>
    </Canvas>
  );
}
