import type { CSSProperties } from 'react';

type SparkleProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
  stroke?: string;
  strokeWidth?: number;
};

export function Sparkle({
  size = 16,
  className,
  style,
  stroke = 'var(--ink)',
  strokeWidth = 1.5,
}: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden
    >
      <path
        d="M12 2.5 L13.4 9.2 L20 12 L13.4 14.8 L12 21.5 L10.6 14.8 L4 12 L10.6 9.2 Z"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default Sparkle;
