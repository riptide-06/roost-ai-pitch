import type { CSSProperties } from 'react';

type BlobProps = {
  variant?: 'a' | 'b' | 'c' | 'd';
  position?: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
  fill?: string;
  withFrond?: boolean;
  className?: string;
  style?: CSSProperties;
  opacity?: number;
};

const PATHS: Record<NonNullable<BlobProps['variant']>, string> = {
  a: 'M48 12 C 78 4, 122 0, 158 16 C 196 32, 220 70, 232 112 C 244 156, 232 198, 198 226 C 162 256, 110 258, 70 232 C 30 206, 4 168, 6 124 C 8 80, 18 22, 48 12 Z',
  b: 'M62 8 C 100 -4, 156 6, 196 38 C 232 68, 246 116, 232 162 C 218 208, 174 240, 122 240 C 70 240, 22 208, 8 162 C -6 116, 24 22, 62 8 Z',
  c: 'M40 30 C 80 8, 142 4, 184 30 C 226 56, 246 110, 234 158 C 222 206, 178 240, 128 244 C 78 248, 28 220, 12 174 C -4 128, 0 52, 40 30 Z',
  d: 'M56 18 C 96 0, 152 8, 188 40 C 222 70, 240 122, 224 168 C 208 214, 158 244, 108 240 C 58 236, 16 200, 8 152 C 0 104, 16 36, 56 18 Z',
};

const POS: Record<NonNullable<BlobProps['position']>, CSSProperties> = {
  tl: { top: '-20%', left: '-12%', transform: 'rotate(-18deg)' },
  tr: { top: '-18%', right: '-12%', transform: 'rotate(22deg)' },
  bl: { bottom: '-20%', left: '-14%', transform: 'rotate(8deg)' },
  br: { bottom: '-22%', right: '-14%', transform: 'rotate(-12deg)' },
};

export function Blob({
  variant = 'a',
  position = 'tr',
  size = 360,
  fill = 'var(--taupe)',
  withFrond = false,
  className,
  style,
  opacity = 1,
}: BlobProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 ${className ?? ''}`}
      style={{
        width: size,
        height: size,
        opacity,
        ...POS[position],
        ...style,
      }}
    >
      <svg viewBox="0 0 240 256" width="100%" height="100%">
        <path d={PATHS[variant]} fill={fill} />
        {withFrond && <Frond />}
      </svg>
    </div>
  );
}

function Frond() {
  // Simple line-art palm frond drawn in --ink to sit on top of a blob.
  return (
    <g
      stroke="var(--ink)"
      strokeWidth={2}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(40 30) rotate(-18)"
    >
      <path d="M0 140 C 30 100, 70 60, 130 20" />
      {/* leaflets */}
      <path d="M16 120 C 4 116, -8 110, -14 100" />
      <path d="M30 105 C 18 100, 8 92, 4 80" />
      <path d="M48 88 C 38 82, 30 72, 28 58" />
      <path d="M68 70 C 60 62, 56 50, 58 36" />
      <path d="M88 52 C 84 42, 84 30, 90 18" />
      <path d="M110 36 C 110 26, 116 14, 124 6" />
      {/* opposite-side leaflets */}
      <path d="M22 130 C 32 134, 44 138, 56 138" />
      <path d="M42 112 C 54 114, 66 116, 78 112" />
      <path d="M62 92 C 74 92, 86 90, 96 84" />
      <path d="M84 70 C 96 68, 108 62, 116 54" />
    </g>
  );
}

export default Blob;
