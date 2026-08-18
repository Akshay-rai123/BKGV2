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
          radial-gradient(circle at 74% 10%, rgba(211, 162, 78, 0.18), transparent 32rem),
          radial-gradient(circle at 18% 45%, rgba(179, 122, 31, 0.12), transparent 28rem),
          radial-gradient(circle at 82% 82%, rgba(211, 162, 78, 0.10), transparent 30rem),
          #05080c
        `,
      }}
    >
      {/* ── Sparse Micro Star Field (design.md Section 1) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.45,
          backgroundImage: `
            radial-gradient(1px 1px at 15% 20%, rgba(246, 217, 147, 0.85), transparent),
            radial-gradient(1px 1px at 38% 12%, rgba(255, 255, 255, 0.65), transparent),
            radial-gradient(1px 1px at 65% 28%, rgba(246, 217, 147, 0.75), transparent),
            radial-gradient(1px 1px at 82% 16%, rgba(255, 255, 255, 0.55), transparent),
            radial-gradient(1px 1px at 24% 65%, rgba(255, 255, 255, 0.65), transparent),
            radial-gradient(1.2px 1.2px at 78% 72%, rgba(246, 217, 147, 0.85), transparent),
            radial-gradient(1px 1px at 45% 85%, rgba(255, 255, 255, 0.55), transparent),
            radial-gradient(1px 1px at 90% 45%, rgba(246, 217, 147, 0.75), transparent),
            radial-gradient(1px 1px at 8% 88%, rgba(255, 255, 255, 0.65), transparent)
          `,
          backgroundSize: '480px 480px',
        }}
      />

      {/* ── Subtle Orbital Trajectory Arc (design.md Section 7) ── */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '75vw',
          height: '75vw',
          borderRadius: '50%',
          border: '1px solid rgba(242, 215, 155, 0.12)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-5%',
          right: '0%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          border: '1px dashed rgba(242, 204, 120, 0.08)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
