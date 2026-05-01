import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SoftButton } from '../components/SoftButton';

const LINKS = [
  { href: '#concept', label: 'Concept' },
  { href: '#features', label: 'Features' },
  { href: '#demo', label: 'Demo' },
  { href: '#stack', label: 'Stack' },
  { href: '#team', label: 'Team' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        background: scrolled ? 'rgba(227,227,221,0.78)' : 'rgba(227,227,221,0.45)',
        borderBottom: `1px solid ${scrolled ? 'var(--ink)' : 'transparent'}`,
        transition: 'background 220ms ease, border-color 220ms ease',
      }}
    >
      <div
        className="section-inner flex items-center justify-between"
        style={{ paddingTop: 14, paddingBottom: 14 }}
      >
        <a
          href="#top"
          className="flex items-center gap-2"
          style={{ textDecoration: 'none', color: 'var(--ink)' }}
        >
          <DragonMark />
          <span
            className="font-display"
            style={{ fontSize: 22, letterSpacing: '-0.02em' }}
          >
            Roost.AI
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: 'var(--ink-soft)',
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-soft)')}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <SoftButton
          href="https://github.com/saipisupati/googlequalcomm/tree/dragonbudget"
          target="_blank"
          rel="noreferrer noopener"
          variant="ghost"
          size="sm"
        >
          View Source →
        </SoftButton>
      </div>
    </motion.header>
  );
}

function DragonMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 40 40"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 26 C 8 18, 14 14, 22 14 C 30 14, 34 20, 34 26 C 34 30, 30 32, 24 32 L 12 32 C 8 32, 6 30, 6 26 Z" />
      <circle cx="20" cy="22" r="1.6" fill="var(--ink)" />
      <path d="M28 16 C 30 12, 34 12, 36 14" />
      <path d="M14 14 C 12 12, 10 12, 8 14" />
    </svg>
  );
}

export default Nav;
