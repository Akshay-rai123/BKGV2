'use client';

import { useRef, useState, useCallback, ReactNode, CSSProperties } from 'react';
import DotWaveCanvas from './DotWaveCanvas';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  spotlightColor?: string;
  onClick?: () => void;
  role?: string;
  enableDotWave?: boolean;
}

export default function SpotlightCard({
  children,
  className = '',
  style = {},
  onClick,
  role,
  enableDotWave = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setIsHovered(true);
  };
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role={role}
      className={`card spotlight-card ${className}`}
      style={style}
    >
      {/* ── Monochrome Animated Dot Wave Overlay (100% Full Card + Mouse Spotlight Falloff) ── */}
      {enableDotWave && <DotWaveCanvas isHovered={isHovered} mousePos={coords} />}

      <div className="spotlight-content">{children}</div>
    </div>
  );
}
