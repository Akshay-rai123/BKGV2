'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/lib/theme/ThemeProvider';

interface DotWaveCanvasProps {
  isHovered: boolean;
  mousePos: { x: number; y: number };
}

export default function DotWaveCanvas({ isHovered, mousePos }: DotWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);
  const isRunningRef = useRef<boolean>(false);
  const fadeOutTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const isDarkRef = useRef<boolean>(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (prefersReducedMotion) {
      drawStaticFrame();
    }
  }, [isDark]);

  // Logical dimensions and DPR
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  // Smooth interpolated mouse coordinates
  const targetMouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const currentMouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Detect reduced motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    // Detect touch-only device
    const touchQuery = window.matchMedia('(hover: none)');
    setIsTouchDevice(touchQuery.matches || 'ontouchstart' in window);

    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Update target mouse coordinates
  useEffect(() => {
    targetMouseRef.current = mousePos;
    // If first enter, immediately snap current position
    if (currentMouseRef.current.x < -500 && mousePos.x >= 0) {
      currentMouseRef.current = { ...mousePos };
    }
  }, [mousePos]);

  // Handle Hover State & Animation Lifecycle
  useEffect(() => {
    if (isTouchDevice) return;

    if (isHovered) {
      if (fadeOutTimeoutRef.current) {
        clearTimeout(fadeOutTimeoutRef.current);
        fadeOutTimeoutRef.current = null;
      }
      setVisible(true);

      if (!isRunningRef.current && !prefersReducedMotion) {
        isRunningRef.current = true;
        startAnimation();
      } else if (prefersReducedMotion) {
        drawStaticFrame();
      }
    } else {
      setVisible(false);
      // Allow animation to keep running during the 500ms fade-out transition
      fadeOutTimeoutRef.current = setTimeout(() => {
        isRunningRef.current = false;
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
        currentMouseRef.current = { x: -1000, y: -1000 };
      }, 550);
    }
  }, [isHovered, prefersReducedMotion, isTouchDevice]);

  // Draw Static Frame for Reduced Motion
  const drawStaticFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    if (width === 0 || height === 0) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const step = 14;
    const dark = isDarkRef.current;
    for (let x = step / 2; x <= width + step; x += step) {
      for (let y = step / 2; y <= height + step; y += step) {
        const wave = Math.sin(x * 0.03) * Math.cos(y * 0.03);
        const alpha = 0.12 + 0.2 * (wave * 0.5 + 0.5);
        ctx.fillStyle = dark
          ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
          : `rgba(18, 19, 22, ${(alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // Main Render Animation Loop
  const startAnimation = () => {
    let lastTime = performance.now();

    const render = (now: number) => {
      if (!isRunningRef.current) return;

      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      timeRef.current += delta * 1.7;

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { width, height, dpr } = sizeRef.current;

          if (width > 0 && height > 0) {
            // Reset transform for DPI scaling
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            // Smooth mouse position interpolation (lerp)
            currentMouseRef.current.x += (targetMouseRef.current.x - currentMouseRef.current.x) * 0.14;
            currentMouseRef.current.y += (targetMouseRef.current.y - currentMouseRef.current.y) * 0.14;

            const t = timeRef.current;
            const mouseX = currentMouseRef.current.x;
            const mouseY = currentMouseRef.current.y;

            // Dense grid settings that completely fill the card
            const stepX = 13;
            const stepY = 13;

            // Spotlight radius centered on the mouse position (smooth radial falloff)
            const spotlightRadius = Math.max(Math.min(width, height) * 0.75, 260);
            const dark = isDarkRef.current;

            for (let x = stepX / 2; x <= width + stepX; x += stepX) {
              for (let y = stepY / 2; y <= height + stepY; y += stepY) {
                // 1. Broad organic harmonic wave bands
                const w1 = Math.sin(x * 0.022 + y * 0.015 + t * 0.9);
                const w2 = Math.cos(x * 0.016 - y * 0.020 + t * 1.1);
                const w3 = Math.sin((x + y) * 0.025 + t * 0.7);
                const waveHeight = w1 * 0.45 + w2 * 0.35 + w3 * 0.2; // [-1, 1]

                // 2. Exact distance from mouse point
                const dx = x - mouseX;
                const dy = y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);

                // 3. Radial spotlight falloff from mouse point
                let radialFactor = 0;
                let rippleOffset = 0;

                if (dist < spotlightRadius) {
                  const normDist = dist / spotlightRadius; // [0, 1]
                  // Smooth cubic falloff from mouse point to outer radius
                  radialFactor = Math.pow(1 - normDist, 1.8);
                  // Soft magnetic ripple expanding from mouse
                  rippleOffset = Math.sin(dist * 0.08 - t * 3.0) * radialFactor * 3.8;
                }

                // Base ambient dot visibility + mouse spotlight illumination
                const ambientVisibility = 0.03;
                const totalVisibility = Math.min(ambientVisibility + radialFactor * 0.97, 1.0);

                if (totalVisibility > 0.015) {
                  // Coordinate displacement
                  const posX = x + Math.cos(waveHeight * Math.PI) * 1.4;
                  const posY = y + waveHeight * 3.2 + rippleOffset;

                  // Modulate alpha and radius based on wave and mouse spotlight
                  const waveFactor = waveHeight * 0.5 + 0.5; // [0, 1]
                  const alpha = (0.15 + waveFactor * 0.42 + radialFactor * 0.40) * totalVisibility;
                  const radius = (0.85 + waveFactor * 0.65 + radialFactor * 0.9);

                  if (dark) {
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(alpha, 0.95).toFixed(3)})`;
                  } else {
                    ctx.fillStyle = `rgba(18, 19, 22, ${Math.min(alpha * 0.88, 0.88).toFixed(3)})`;
                  }
                  ctx.beginPath();
                  ctx.arc(posX, posY, Math.max(radius, 0.6), 0, Math.PI * 2);
                  ctx.fill();
                }
              }
            }
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
  };

  // ResizeObserver for sharp DPI canvas sizing and full bounds tracking
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.ceil(rect.width);
      const height = Math.ceil(rect.height);

      sizeRef.current = { width, height, dpr };

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = '100%';
      canvas.style.height = '100%';

      if (prefersReducedMotion) {
        drawStaticFrame();
      }
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (fadeOutTimeoutRef.current) {
        clearTimeout(fadeOutTimeoutRef.current);
      }
    };
  }, [prefersReducedMotion]);

  if (isTouchDevice) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: visible ? 1 : 0,
        transition: visible
          ? 'opacity 350ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
        background: isDark
          ? 'linear-gradient(180deg, rgba(13, 16, 21, 0.85) 0%, rgba(10, 10, 10, 0.95) 100%)'
          : 'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(247, 245, 238, 0.98) 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}
