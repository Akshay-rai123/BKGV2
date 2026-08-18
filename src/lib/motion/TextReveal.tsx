'use client';

import { useEffect, useRef, useState } from 'react';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  delay?: number;
  staggerMs?: number;
  highlightWords?: string[];
  highlightClass?: string;
}

export default function TextReveal({
  text,
  as: Component = 'h2',
  className = '',
  delay = 100,
  staggerMs = 50,
  highlightWords = [],
  highlightClass = 'text-gold',
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    // @ts-expect-error dynamic component tag
    <Component ref={ref} className={`text-reveal-wrapper ${className}`}>
      {words.map((word, i) => {
        const isHighlight = highlightWords.some(
          (hw) => word.toLowerCase().includes(hw.toLowerCase())
        );

        return (
          <span key={i} className="text-reveal-word-outer">
            <span
              className={`text-reveal-word-inner ${isHighlight ? highlightClass : ''}`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) rotate(0deg)' : 'translateY(28px) rotate(1deg)',
                filter: isVisible ? 'blur(0px)' : 'blur(4px)',
                transition: `opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * staggerMs}ms, transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * staggerMs}ms, filter 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * staggerMs}ms`,
              }}
            >
              {word}
            </span>
            {i < words.length - 1 && <span className="text-reveal-space">&nbsp;</span>}
          </span>
        );
      })}
    </Component>
  );
}
