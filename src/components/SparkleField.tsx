import { useEffect, useMemo, useRef } from 'react';
import { animate, createTimeline, stagger } from 'animejs';
import { Sparkle } from './Sparkle';

type SparkleFieldProps = {
  count?: number;
  className?: string;
  seed?: number;
};

type Pos = {
  top: string;
  left: string;
  size: number;
  delay: number;
  drift: number;
};

// Mulberry-style deterministic PRNG so positions are stable per seed.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function SparkleField({ count = 6, className = '', seed = 7 }: SparkleFieldProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo<Pos[]>(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      top: `${Math.round(r() * 90 + 5)}%`,
      left: `${Math.round(r() * 90 + 5)}%`,
      size: Math.round(r() * 16 + 8),
      delay: r() * 1200,
      drift: r() * 6 + 4,
    }));
  }, [count, seed]);

  useEffect(() => {
    if (!rootRef.current) return;
    const els = rootRef.current.querySelectorAll<HTMLElement>('[data-sparkle]');
    if (!els.length) return;

    const cleanups: Array<() => void> = [];

    els.forEach((el, i) => {
      const drift = Number(el.dataset.drift ?? '6');
      const delay = Number(el.dataset.delay ?? '0');
      const a = animate(el, {
        translateY: [0, -drift, 0],
        opacity: [0.55, 0.95, 0.55],
        rotate: [0, i % 2 === 0 ? 12 : -12, 0],
        duration: 4200 + (i % 4) * 400,
        easing: 'easeInOutSine',
        loop: true,
        delay,
      });
      cleanups.push(() => a.pause());
    });

    return () => cleanups.forEach((c) => c());
  }, [items]);

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    >
      {items.map((p, i) => (
        <div
          key={i}
          data-sparkle
          data-drift={p.drift}
          data-delay={p.delay}
          style={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            opacity: 0.7,
          }}
        >
          <Sparkle size={p.size} />
        </div>
      ))}
    </div>
  );
}

export default SparkleField;

// Re-export for convenience in case anyone wants the raw timeline helpers.
export { animate, createTimeline, stagger };
