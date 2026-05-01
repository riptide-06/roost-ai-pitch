import type { CSSProperties, ReactNode } from 'react';
import { Sparkle } from './Sparkle';

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  italic?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  italic = false,
  className = '',
  style,
}: SectionHeaderProps) {
  return (
    <header
      className={`reveal relative ${align === 'center' ? 'text-center mx-auto' : ''} ${className}`}
      style={{ maxWidth: align === 'center' ? 720 : 920, ...style }}
    >
      {eyebrow && (
        <div
          className={`tracking-caps text-[12px] mb-4 ${align === 'center' ? 'mx-auto' : ''}`}
          style={{ color: 'var(--ink-mute)', display: 'inline-flex', alignItems: 'center', gap: 8 }}
        >
          <Sparkle size={10} />
          <span>{eyebrow}</span>
          <Sparkle size={10} />
        </div>
      )}
      <h2
        className="font-display"
        style={{
          fontSize: 'clamp(40px, 6vw, 84px)',
          lineHeight: 0.95,
          color: 'var(--ink)',
          fontStyle: italic ? 'italic' : 'normal',
          margin: 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-5"
          style={{
            color: 'var(--ink-soft)',
            fontStyle: 'italic',
            fontSize: 'clamp(15px, 1.4vw, 19px)',
            maxWidth: 640,
            marginLeft: align === 'center' ? 'auto' : undefined,
            marginRight: align === 'center' ? 'auto' : undefined,
            lineHeight: 1.55,
          }}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}

export default SectionHeader;
