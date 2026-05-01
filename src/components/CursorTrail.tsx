// Soft custom cursor effect:
//   - a small ink dot tracks the pointer almost-rigidly
//   - a larger taupe halo lags behind with spring physics
//   - the halo briefly grows when hovering anything interactive
//   - both fade out after stillness, fade in on the next move
// Hidden on touch / coarse-pointer devices so we don't break mobile.

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function CursorTrail() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Tight spring for the dot, loose spring for the halo (the lag is the point).
  const dotX = useSpring(x, { stiffness: 600, damping: 36, mass: 0.4 });
  const dotY = useSpring(y, { stiffness: 600, damping: 36, mass: 0.4 });
  const haloX = useSpring(x, { stiffness: 110, damping: 22, mass: 0.9 });
  const haloY = useSpring(y, { stiffness: 110, damping: 22, mass: 0.9 });

  const visible = useMotionValue(0); // 0 → 1
  const hovering = useMotionValue(0); // 0 → 1 when over interactive el

  const haloScale = useTransform(hovering, [0, 1], [1, 1.55]);
  const dotScale = useTransform(hovering, [0, 1], [1, 0.4]);

  useEffect(() => {
    // Only enable on devices that actually have a fine pointer (mouse / trackpad).
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    let idleTimer: number | null = null;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      visible.set(1);
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => visible.set(0), 1800);
    };

    const onLeave = () => visible.set(0);

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
      hovering.set(interactive ? 1 : 0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerover', onOver, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerover', onOver);
      if (idleTimer) window.clearTimeout(idleTimer);
    };
  }, [x, y, visible, hovering]);

  // Don't render the layer at all on touch — saves DOM and avoids any iOS jank.
  const enabled =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 60,
        mixBlendMode: 'multiply',
      }}
    >
      {/* Soft taupe halo (lags) */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 36,
          height: 36,
          marginLeft: -18,
          marginTop: -18,
          borderRadius: 999,
          background: 'var(--taupe-light)',
          border: '1.5px solid var(--ink)',
          x: haloX,
          y: haloY,
          scale: haloScale,
          opacity: visible,
          boxShadow: '0 6px 18px -10px rgba(58,66,80,0.35)',
        }}
      />
      {/* Small ink dot (tight tracking) */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 7,
          height: 7,
          marginLeft: -3.5,
          marginTop: -3.5,
          borderRadius: 999,
          background: 'var(--ink)',
          x: dotX,
          y: dotY,
          scale: dotScale,
          opacity: visible,
        }}
      />
    </div>
  );
}

export default CursorTrail;
