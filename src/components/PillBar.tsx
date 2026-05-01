import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

type PillBarProps = {
  value: number; // 0..max
  max?: number;
  label?: string;
  trailing?: string;
  fill?: string;
  track?: string;
  height?: number;
  className?: string;
  style?: CSSProperties;
};

export function PillBar({
  value,
  max = 100,
  label,
  trailing,
  fill = 'var(--ink)',
  track = 'var(--taupe-light)',
  height = 22,
  className = '',
  style,
}: PillBarProps) {
  const pct = Math.max(0, Math.min(1, value / max));
  const spring = useSpring(pct, { stiffness: 90, damping: 22, mass: 1 });
  const width = useTransform(spring, (v) => `${(v * 100).toFixed(2)}%`);

  useEffect(() => {
    spring.set(pct);
  }, [pct, spring]);

  return (
    <div className={className} style={style}>
      {(label || trailing) && (
        <div
          className="flex items-center justify-between mb-2"
          style={{ color: 'var(--ink-soft)', fontSize: 12 }}
        >
          {label && <span className="tracking-caps font-semibold">{label}</span>}
          {trailing && <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{trailing}</span>}
        </div>
      )}
      <div
        style={{
          height,
          background: track,
          borderRadius: 999,
          border: '2px solid var(--ink)',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: 'inset 0 1px 2px rgba(58,66,80,0.15)',
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: fill,
            borderRadius: 999,
            width,
            boxShadow: '0 0 0 1px rgba(58,66,80,0.18)',
          }}
        />
      </div>
    </div>
  );
}

export default PillBar;
