'use client';

import { useEffect, useState } from 'react';

export default function BackgroundAurora() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="bg-aurora-root"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: -1,
        overflow: 'hidden',
        background: `
          radial-gradient(circle at 74% 10%, rgba(201, 163, 90, 0.08), transparent 32rem),
          radial-gradient(circle at 18% 45%, rgba(25, 29, 36, 0.45), transparent 28rem),
          radial-gradient(circle at 82% 82%, rgba(201, 163, 90, 0.05), transparent 30rem),
          #0A0A0A
        `,
      }}
    >
      {/* ── Sparse Micro Ambient Dust ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.3,
          backgroundImage: `
            radial-gradient(1px 1px at 15% 20%, rgba(201, 163, 90, 0.6), transparent),
            radial-gradient(1px 1px at 38% 12%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 65% 28%, rgba(201, 163, 90, 0.5), transparent),
            radial-gradient(1px 1px at 82% 16%, rgba(255, 255, 255, 0.35), transparent),
            radial-gradient(1px 1px at 24% 65%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 78% 72%, rgba(201, 163, 90, 0.6), transparent),
            radial-gradient(1px 1px at 45% 85%, rgba(255, 255, 255, 0.35), transparent),
            radial-gradient(1px 1px at 90% 45%, rgba(201, 163, 90, 0.5), transparent),
            radial-gradient(1px 1px at 8% 88%, rgba(255, 255, 255, 0.4), transparent)
          `,
          backgroundSize: '480px 480px',
        }}
      />

      {/* ── Subtle Trajectory Line ── */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '75vw',
          height: '75vw',
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.03)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

