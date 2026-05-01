import type { CSSProperties } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { STACK_LAYERS } from '../data/stackLayers';
import type { StackLayer } from '../data/stackLayers';
import { Blob } from '../components/Blob';
import { Sparkle } from '../components/Sparkle';

export function Stack() {
  return (
    <section id="stack" className="section-pad relative">
      <Blob variant="a" position="tr" size={300} opacity={0.6} />
      <Blob variant="b" position="bl" size={300} opacity={0.55} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="The Stack"
          title="Built on edge metal."
          subtitle="Every byte stays on your phone. Every inference runs on the silicon in your pocket."
        />

        <ul className="mt-12 md:mt-16 flex flex-col gap-6">
          {STACK_LAYERS.map((layer, i) => (
            <li
              key={layer.num}
              className="reveal grid items-center gap-6 md:gap-10"
              style={{
                gridTemplateColumns: 'min-content 1fr min-content',
                background: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-elevated)',
                border: '3px solid var(--ink)',
                borderRadius: 24,
                padding: '24px 28px',
                boxShadow:
                  '0 1px 0 rgba(58,66,80,0.04), 0 18px 36px -28px rgba(58,66,80,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            >
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(48px, 6vw, 88px)',
                  color: 'var(--taupe-deep)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                }}
              >
                {layer.num}
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', color: 'var(--ink)' }}
                >
                  {layer.title}
                </h3>
                <p
                  className="mt-2"
                  style={{ color: 'var(--ink-soft)', maxWidth: 720, lineHeight: 1.55 }}
                >
                  {layer.body}
                </p>
              </div>
              <StackBadge icon={layer.icon} />
            </li>
          ))}
        </ul>

        <div
          className="reveal mt-10 md:mt-14 mx-auto"
          style={{
            background: 'var(--bg-elevated)',
            border: '2px solid var(--ink)',
            borderRadius: 18,
            padding: '20px 28px',
            maxWidth: 760,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            boxShadow: '0 8px 22px -18px rgba(58,66,80,0.4)',
          }}
        >
          <Sparkle size={20} />
          <p style={{ color: 'var(--ink-soft)', margin: 0, fontSize: 14, lineHeight: 1.55 }}>
            <strong style={{ color: 'var(--ink)' }}>
              Your financial data is the most sensitive thing on your phone.
            </strong>{' '}
            Roost is built so it never has to leave.
          </p>
        </div>
      </div>
    </section>
  );
}

function StackBadge({ icon }: { icon: StackLayer['icon'] }) {
  const wrap: CSSProperties = {
    width: 72,
    height: 72,
    borderRadius: 999,
    border: '2.5px solid var(--ink)',
    background: 'var(--cream)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div style={wrap} aria-hidden>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon === 'compose' && (
          <>
            <rect x="6" y="8" width="12" height="12" rx="2" />
            <rect x="22" y="8" width="12" height="12" rx="2" />
            <rect x="6" y="24" width="12" height="8" rx="2" />
            <rect x="22" y="24" width="12" height="8" rx="2" />
          </>
        )}
        {icon === 'gemma' && (
          <>
            <path d="M20 6 C 26 10, 30 14, 30 22 C 30 28, 26 32, 20 32 C 14 32, 10 28, 10 22 C 10 14, 14 10, 20 6 Z" />
            <path d="M16 22 L 20 18 L 24 22 L 20 26 Z" />
          </>
        )}
        {icon === 'eye' && (
          <>
            <path d="M4 20 C 10 12, 16 8, 20 8 C 24 8, 30 12, 36 20 C 30 28, 24 32, 20 32 C 16 32, 10 28, 4 20 Z" />
            <circle cx="20" cy="20" r="4" />
          </>
        )}
        {icon === 'chip' && (
          <>
            <rect x="10" y="10" width="20" height="20" rx="3" />
            <rect x="15" y="15" width="10" height="10" rx="1.5" />
            <path d="M20 4 V 9 M20 31 V 36 M4 20 H 9 M31 20 H 36 M14 4 V 9 M26 4 V 9 M14 31 V 36 M26 31 V 36 M4 14 H 9 M4 26 H 9 M31 14 H 36 M31 26 H 36" />
          </>
        )}
      </svg>
    </div>
  );
}

export default Stack;
