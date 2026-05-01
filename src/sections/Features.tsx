import type { CSSProperties } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { FEATURES } from '../data/features';
import type { Feature } from '../data/features';
import { SoftCard } from '../components/SoftCard';
import { PalmFrond } from '../components/PalmFrond';
import { Sparkle } from '../components/Sparkle';
import { PixelCoin } from '../components/PixelCoin';
import { Blob } from '../components/Blob';

export function Features() {
  return (
    <section id="features" className="section-pad relative" style={{ background: 'var(--bg-elevated)' }}>
      <Blob variant="d" position="tr" size={320} opacity={0.55} />
      <Blob variant="a" position="bl" size={300} opacity={0.5} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="Features"
          title="FEATURES"
          subtitle="Four pillars. They all run on the device. They all stay on the device."
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12 md:mt-16">
          {FEATURES.map((f) => (
            <SoftCard
              key={f.num}
              className="reveal p-8 relative overflow-hidden"
              style={{ minHeight: 220 }}
            >
              <div
                className="font-display"
                style={{
                  position: 'absolute',
                  top: 18,
                  left: 24,
                  fontSize: 'clamp(36px, 4vw, 56px)',
                  color: 'var(--taupe-deep)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  opacity: 0.85,
                }}
              >
                {f.num}
              </div>
              <FeatureDecor decor={f.decor} />
              <div style={{ marginTop: 56, position: 'relative', zIndex: 2 }}>
                <h3
                  className="font-display"
                  style={{ fontSize: 'clamp(22px, 2vw, 28px)', color: 'var(--ink)' }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    color: 'var(--ink-soft)',
                    marginTop: 12,
                    lineHeight: 1.55,
                    maxWidth: 460,
                    fontSize: 14.5,
                  }}
                >
                  {f.body}
                </p>
              </div>
            </SoftCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureDecor({ decor }: { decor: Feature['decor'] }) {
  const wrap: CSSProperties = {
    position: 'absolute',
    top: 18,
    right: 18,
    opacity: 0.7,
    pointerEvents: 'none',
  };
  if (decor === 'frond') {
    return (
      <div style={wrap}>
        <PalmFrond size={68} rotate={32} />
      </div>
    );
  }
  if (decor === 'sparkles') {
    return (
      <div style={{ ...wrap, display: 'flex', gap: 4, alignItems: 'flex-start' }}>
        <Sparkle size={22} />
        <Sparkle size={14} style={{ marginTop: 16 }} />
        <Sparkle size={10} style={{ marginTop: 4 }} />
      </div>
    );
  }
  if (decor === 'wing') {
    return (
      <div style={wrap}>
        <svg width="76" height="56" viewBox="0 0 76 56" fill="none">
          <path
            d="M4 50 C 14 30, 28 16, 56 8 C 60 24, 56 38, 44 48 C 32 56, 16 56, 4 50 Z"
            fill="var(--taupe-light)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 46 C 24 32, 36 22, 52 16"
            stroke="var(--ink)"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M22 50 C 32 38, 42 30, 56 24"
            stroke="var(--ink)"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </div>
    );
  }
  return (
    <div style={{ ...wrap, display: 'flex', gap: -10 }}>
      <PixelCoin size={28} />
      <div style={{ marginLeft: -10, marginTop: 8 }}>
        <PixelCoin size={26} />
      </div>
      <div style={{ marginLeft: -10, marginTop: -2 }}>
        <PixelCoin size={22} />
      </div>
    </div>
  );
}

export default Features;
