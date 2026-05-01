// NOTE TO TEAM: drop the home-screen UI screenshot at /public/app-home.png.
// While that file is missing, this component renders a phone-frame placeholder.

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { Blob } from '../components/Blob';
import { Sparkle } from '../components/Sparkle';

const CALLOUTS = [
  {
    title: 'The dragon card',
    body: 'Live HP and XP visualize your spending habits in real time.',
  },
  {
    title: 'Weekly budget tile',
    body: 'See remaining budget at a glance with a soft warning when it dips low.',
  },
  {
    title: 'Ask AI button',
    body: 'Opens a Gemma-powered conversation about your spending — entirely on-device.',
  },
  {
    title: 'Recent Activity',
    body: 'Every transaction logged locally and only locally. No cloud round trip.',
  },
];

export function AppPreview() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 0, 10]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -4]);

  return (
    <section id="preview" className="section-pad relative" ref={ref}>
      <Blob variant="b" position="tl" size={260} opacity={0.5} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="The App"
          title="A whole hoard, one screen."
          subtitle="The home screen of Roost.AI. Everything important about today's money lives here."
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mt-12 md:mt-16">
          <div className="reveal" style={{ perspective: 1200 }}>
            <motion.div
              style={{
                rotateY,
                rotateX,
                transformPerspective: 1200,
                transformStyle: 'preserve-3d',
              }}
            >
              <PhoneFrame />
            </motion.div>
          </div>

          <div className="reveal flex flex-col gap-5">
            <p
              style={{
                fontSize: 'clamp(15px, 1.4vw, 18px)',
                color: 'var(--ink-soft)',
                lineHeight: 1.6,
              }}
            >
              The home screen is built around the dragon — your saving avatar — and the few numbers
              you actually need to see. Every detail below is a real feature, not a mock-up.
            </p>
            <ul className="flex flex-col gap-4 mt-2">
              {CALLOUTS.map((c) => (
                <li
                  key={c.title}
                  style={{
                    background: 'var(--bg-card)',
                    border: '2.5px solid var(--ink)',
                    borderRadius: 16,
                    padding: '14px 18px',
                    display: 'grid',
                    gridTemplateColumns: '24px 1fr',
                    gap: 14,
                    alignItems: 'flex-start',
                    boxShadow: '0 8px 18px -16px rgba(58,66,80,0.45)',
                  }}
                >
                  <div style={{ marginTop: 4 }}>
                    <Sparkle size={16} />
                  </div>
                  <div>
                    <strong
                      className="font-display"
                      style={{ fontSize: 16, color: 'var(--ink)' }}
                    >
                      {c.title}
                    </strong>
                    <p
                      style={{
                        color: 'var(--ink-soft)',
                        margin: '4px 0 0',
                        fontSize: 14,
                        lineHeight: 1.5,
                      }}
                    >
                      {c.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneFrame() {
  const [errored, setErrored] = useState(false);

  return (
    <div
      style={{
        width: 'min(360px, 100%)',
        margin: '0 auto',
        borderRadius: 44,
        background: 'var(--ink)',
        padding: 12,
        boxShadow:
          '0 1px 0 rgba(58,66,80,0.04), 0 32px 60px -38px rgba(58,66,80,0.55), inset 0 2px 0 rgba(255,255,255,0.08)',
        position: 'relative',
      }}
    >
      <div
        style={{
          aspectRatio: '9 / 19.5',
          background: 'var(--bg-elevated)',
          borderRadius: 32,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* notch */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 96,
            height: 22,
            borderRadius: 14,
            background: 'var(--ink)',
            zIndex: 3,
          }}
        />
        {!errored ? (
          <img
            src="/app-home.png"
            alt="Roost.AI home screen"
            onError={() => setErrored(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
            draggable={false}
          />
        ) : (
          <PlaceholderHomeScreen />
        )}
      </div>
    </div>
  );
}

function PlaceholderHomeScreen() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 36,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        className="asset-placeholder"
        style={{
          height: 180,
          borderRadius: 20,
          flex: '0 0 auto',
        }}
      >
        app-home.png
      </div>
      <div
        style={{
          background: 'var(--bg-card)',
          border: '2px solid var(--ink)',
          borderRadius: 16,
          padding: '12px 14px',
          color: 'var(--ink-soft)',
          fontSize: 12,
        }}
      >
        <div className="tracking-caps" style={{ fontSize: 10, color: 'var(--ink-mute)' }}>
          Weekly Budget
        </div>
        <div
          className="font-display"
          style={{ fontSize: 22, color: 'var(--ink)', marginTop: 4 }}
        >
          $182 left
        </div>
      </div>
      <div
        style={{
          background: 'var(--bg-card)',
          border: '2px solid var(--ink)',
          borderRadius: 16,
          padding: '12px 14px',
        }}
      >
        <div className="tracking-caps" style={{ fontSize: 10, color: 'var(--ink-mute)' }}>
          Ask AI
        </div>
        <div style={{ color: 'var(--ink-soft)', fontStyle: 'italic', fontSize: 12, marginTop: 4 }}>
          “How am I doing this week?”
        </div>
      </div>
      <div
        style={{
          background: 'var(--bg-card)',
          border: '2px solid var(--ink)',
          borderRadius: 16,
          padding: '12px 14px',
          flex: 1,
        }}
      >
        <div className="tracking-caps" style={{ fontSize: 10, color: 'var(--ink-mute)' }}>
          Recent Activity
        </div>
      </div>
    </div>
  );
}

export default AppPreview;
