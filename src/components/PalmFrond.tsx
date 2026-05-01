import type { CSSProperties } from 'react';

type PalmFrondProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
  rotate?: number;
  stroke?: string;
};

export function PalmFrond({
  size = 96,
  className,
  style,
  rotate = -22,
  stroke = 'var(--ink)',
}: PalmFrondProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
      aria-hidden
    >
      <path d="M14 126 C 36 96, 64 64, 122 22" />
      <path d="M22 110 C 14 106, 6 100, 2 92" />
      <path d="M34 94 C 24 90, 14 84, 8 74" />
      <path d="M50 76 C 42 70, 34 60, 32 48" />
      <path d="M68 58 C 60 50, 56 38, 58 26" />
      <path d="M86 40 C 82 30, 82 18, 88 8" />
      <path d="M30 116 C 40 120, 52 124, 64 124" />
      <path d="M48 100 C 60 102, 72 102, 82 96" />
      <path d="M66 80 C 78 80, 88 78, 96 72" />
      <path d="M86 60 C 96 58, 106 52, 112 44" />
    </svg>
  );
}

export default PalmFrond;
