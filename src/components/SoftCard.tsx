import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';

type SoftCardProps = {
  children: ReactNode;
  as?: 'div' | 'article' | 'section' | 'li';
  className?: string;
  style?: CSSProperties;
  fill?: string;
  borderColor?: string;
  borderWidth?: number;
  radius?: number;
  hover?: boolean;
  onClick?: () => void;
};

export function SoftCard({
  children,
  className = '',
  style,
  fill = 'var(--bg-card)',
  borderColor = 'var(--ink)',
  borderWidth = 3,
  radius = 22,
  hover = true,
  onClick,
}: SoftCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      className={`relative ${className}`}
      style={{
        background: fill,
        border: `${borderWidth}px solid ${borderColor}`,
        borderRadius: radius,
        boxShadow:
          '0 1px 0 rgba(58,66,80,0.04), 0 14px 28px -22px rgba(58,66,80,0.30), inset 0 1px 0 rgba(255,255,255,0.45)',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

export default SoftCard;
