// PixelCoin keeps the file name (referenced from spec/import sites) but draws
// a SOFT, hand-drawn-looking coin disc — NOT pixel art. Two-tone taupe/gold
// with an --ink outline.

import type { CSSProperties } from 'react';

type PixelCoinProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
  glint?: boolean;
};

export function PixelCoin({ size = 32, className, style, glint = true }: PixelCoinProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      style={style}
      aria-hidden
    >
      <defs>
        <radialGradient id="coinGrad" cx="38%" cy="36%" r="70%">
          <stop offset="0%" stopColor="#e0c585" />
          <stop offset="55%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--taupe-deep)" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="17" fill="url(#coinGrad)" stroke="var(--ink)" strokeWidth="2.2" />
      <circle
        cx="20"
        cy="20"
        r="11.5"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeDasharray="2 2.2"
        opacity="0.55"
      />
      {/* tiny rune-ish flourish in the center, looks like a soft swirl */}
      <path
        d="M14 21 C 16 14, 24 14, 26 21 C 24 26, 18 27, 14 21 Z"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {glint && (
        <ellipse
          cx="14"
          cy="13"
          rx="3"
          ry="1.4"
          fill="rgba(255,255,255,0.7)"
          transform="rotate(-22 14 13)"
        />
      )}
    </svg>
  );
}

export default PixelCoin;
