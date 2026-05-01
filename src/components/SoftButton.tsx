import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'ghost' | 'dashed';

type SoftButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
};

const SIZES = {
  sm: { padding: '8px 14px', fontSize: 13, radius: 12, border: 2 },
  md: { padding: '12px 22px', fontSize: 15, radius: 16, border: 2.5 },
  lg: { padding: '16px 28px', fontSize: 17, radius: 22, border: 3 },
} as const;

export function SoftButton({
  children,
  onClick,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  style,
  ariaLabel,
  disabled,
  type = 'button',
  target,
  rel,
}: SoftButtonProps) {
  const s = SIZES[size];
  const palette = (() => {
    switch (variant) {
      case 'primary':
        return { bg: 'var(--ink)', color: 'var(--bg-primary)', border: 'var(--ink)' };
      case 'secondary':
        return { bg: 'transparent', color: 'var(--ink)', border: 'var(--ink)' };
      case 'ghost':
        return { bg: 'var(--bg-card)', color: 'var(--ink)', border: 'var(--ink)' };
      case 'dashed':
        return { bg: 'transparent', color: 'var(--ink-soft)', border: 'var(--ink-soft)' };
    }
  })();

  const baseStyle: CSSProperties = {
    background: palette.bg,
    color: palette.color,
    border: `${s.border}px ${variant === 'dashed' ? 'dashed' : 'solid'} ${palette.border}`,
    borderRadius: s.radius,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: 'Manrope, sans-serif',
    fontWeight: 600,
    letterSpacing: '0.02em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    boxShadow:
      variant === 'dashed'
        ? 'none'
        : '0 1px 0 rgba(58,66,80,0.05), 0 10px 22px -18px rgba(58,66,80,0.35), inset 0 1px 0 rgba(255,255,255,0.35)',
    textDecoration: 'none',
    ...style,
  };

  const motionProps = {
    whileHover: disabled ? undefined : { y: -2, scale: 1.015 },
    whileTap: disabled ? undefined : { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 360, damping: 22 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={className}
        style={baseStyle}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
      style={baseStyle}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}

export default SoftButton;
