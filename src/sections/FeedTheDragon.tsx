// Interactive showpiece. ALL animation here is Framer Motion (state-driven).
// Anime.js is intentionally NOT used inside this component.
//
// NOTE TO TEAM: this scene uses the same dragon image from /public/dragon.png.

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimation } from 'framer-motion';
import { DragonImage } from '../components/DragonImage';
import { PixelCoin } from '../components/PixelCoin';
import { Sparkle } from '../components/Sparkle';
import { SoftButton } from '../components/SoftButton';
import { PillBar } from '../components/PillBar';
import { SectionHeader } from '../components/SectionHeader';
import { Blob } from '../components/Blob';
import { useDragonState } from '../hooks/useDragonState';

type CoinSlot = { id: number; x: number; y: number; rot: number; size: number };

function makeCoinSlots(count: number, seed = 11): CoinSlot[] {
  // Deterministic positions in a soft elliptical area around the dragon's base.
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => {
    const t = rand();
    const angle = t * Math.PI * 2;
    const radius = 90 + rand() * 80;
    return {
      id: i,
      x: Math.cos(angle) * radius * 1.05,
      y: 60 + Math.sin(angle) * radius * 0.45 + rand() * 22,
      rot: rand() * 90 - 45,
      size: 18 + Math.round(rand() * 14),
    };
  });
}

export function FeedTheDragon() {
  const { state, apply, reset, constants } = useDragonState();
  const controls = useAnimation();

  // 30 stable slots; the visible count tracks state.hoard.
  const slots = useMemo(() => makeCoinSlots(30), []);
  const visibleCoins = slots.slice(0, state.hoard);

  // Trigger frame shake on negative actions.
  const lastShake = useRef(state.shakeTick);
  useEffect(() => {
    if (state.shakeTick !== lastShake.current) {
      lastShake.current = state.shakeTick;
      controls.start({
        x: [0, -3, 4, -3, 2, 0],
        transition: { duration: 0.42, ease: 'easeOut' },
      });
    }
  }, [state.shakeTick, controls]);

  // Sparkle bursts on positive actions.
  const [bursts, setBursts] = useState<number[]>([]);
  const lastBurst = useRef(state.burstTick);
  useEffect(() => {
    if (state.burstTick !== lastBurst.current) {
      lastBurst.current = state.burstTick;
      const id = Date.now();
      setBursts((b) => [...b, id]);
      window.setTimeout(() => {
        setBursts((b) => b.filter((x) => x !== id));
      }, 1600);
    }
  }, [state.burstTick]);

  return (
    <section id="demo" className="section-pad relative">
      <Blob variant="d" position="tr" size={360} opacity={0.7} />
      <Blob variant="a" position="bl" size={360} opacity={0.65} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="Live Demo"
          title={
            <>
              Feed the
              <br />
              dragon.
            </>
          }
          subtitle="The actual app loop, simulated on the page. Smart choices grow the dragon. Bad ones cost the hoard."
        />

        <div className="mt-12 md:mt-16">
          <div className="reveal grid md:grid-cols-2 gap-10 items-stretch">
                {/* LEFT: Dragon scene */}
                <motion.div
                  animate={controls}
                  className="relative"
                  style={{
                    background: 'var(--bg-card)',
                    border: '3px solid var(--ink)',
                    borderRadius: 28,
                    overflow: 'hidden',
                    minHeight: 460,
                    boxShadow:
                      '0 1px 0 rgba(58,66,80,0.04), 0 24px 60px -42px rgba(58,66,80,0.45), inset 0 1px 0 rgba(255,255,255,0.4)',
                  }}
                >
                  {/* ambient sparkles */}
                  <AmbientSparkles />

                  {/* coin pile + dragon centered in the lower portion */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: 'min(360px, 80%)',
                        height: 360,
                      }}
                    >
                      {/* coin pile */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          pointerEvents: 'none',
                        }}
                      >
                        <AnimatePresence>
                          {visibleCoins.map((c) => (
                            <motion.div
                              key={c.id}
                              initial={{ opacity: 0, scale: 0.4, y: -20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.4, y: 18 }}
                              transition={{
                                type: 'spring',
                                stiffness: 220,
                                damping: 18,
                              }}
                              style={{
                                position: 'absolute',
                                left: '50%',
                                bottom: '14%',
                                transform: `translate(${c.x}px, ${-c.y}px) rotate(${c.rot}deg)`,
                              }}
                            >
                              <PixelCoin size={c.size} />
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>

                      {/* the dragon */}
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          position: 'absolute',
                          left: '50%',
                          bottom: '18%',
                          transform: 'translateX(-50%)',
                        }}
                      >
                        <DragonImage size={260} />
                        {state.hp < 35 && <Tear />}
                      </motion.div>

                      {/* burst sparkles */}
                      <AnimatePresence>
                        {bursts.map((id) => (
                          <BurstLayer key={id} />
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* small thought bubble bottom-left */}
                  <ThoughtBubble text={state.thought} tickKey={state.tick} />
                </motion.div>

                {/* RIGHT: Controls */}
                <div className="flex flex-col" style={{ minHeight: 460 }}>
                  <div className="flex items-baseline justify-between">
                    <h3
                      className="font-display"
                      style={{ fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--ink)' }}
                    >
                      SnapDragon
                    </h3>
                    <LevelBadge level={state.level} pulseKey={state.leveledTick} />
                  </div>

                  <div className="mt-5 flex flex-col gap-4">
                    <PillBar
                      label="Health"
                      trailing={`${state.hp} / ${constants.HP_MAX}`}
                      value={state.hp}
                      max={constants.HP_MAX}
                      fill={state.hp < 35 ? 'var(--warn)' : 'var(--ink)'}
                    />
                    <PillBar
                      label="Experience"
                      trailing={`${state.xp} / ${constants.XP_PER_LEVEL}`}
                      value={state.xp}
                      max={constants.XP_PER_LEVEL}
                      fill="var(--taupe-deep)"
                      track="var(--cream)"
                    />
                    <div
                      className="flex items-center justify-between"
                      style={{ color: 'var(--ink-soft)', fontSize: 13 }}
                    >
                      <span className="tracking-caps font-semibold">Hoard</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <PixelCoin size={18} />
                        <strong style={{ color: 'var(--ink)', fontSize: 16 }}>
                          {state.hoard}
                        </strong>
                        <span style={{ color: 'var(--ink-mute)' }}>
                          / {constants.HOARD_MAX}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {constants.ACTIONS.map((a) => (
                      <SoftButton
                        key={a.id}
                        onClick={() => apply(a)}
                        variant={a.positive ? 'ghost' : 'secondary'}
                        size="md"
                        className="w-full"
                        style={{
                          justifyContent: 'space-between',
                          width: '100%',
                          background: a.positive ? 'var(--bg-card)' : 'var(--bg-elevated)',
                        }}
                      >
                        <span>{a.label}</span>
                        <span
                          style={{
                            fontFamily: 'Manrope, sans-serif',
                            fontWeight: 700,
                            fontSize: 12,
                            color: a.positive ? 'var(--success)' : 'var(--warn)',
                            display: 'inline-flex',
                            gap: 6,
                          }}
                        >
                          {a.hp >= 0 ? `+${a.hp}` : a.hp} HP
                          <span style={{ color: 'var(--ink-mute)' }}>·</span>
                          {a.hoard >= 0 ? `+${a.hoard}` : a.hoard}
                          <span style={{ color: 'var(--ink-mute)' }}>·</span>
                          {a.xp >= 0 ? `+${a.xp}` : a.xp} XP
                        </span>
                      </SoftButton>
                    ))}
                  </div>

            <div className="mt-5 flex justify-end">
              <SoftButton onClick={reset} variant="dashed" size="sm">
                ↺ Reset hoard
              </SoftButton>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LevelBadge({ level, pulseKey }: { level: number; pulseKey: number }) {
  return (
    <motion.div
      key={pulseKey}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.18, 1] }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        background: 'var(--ink)',
        color: 'var(--bg-primary)',
        padding: '6px 14px',
        borderRadius: 999,
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
      }}
    >
      Level {level}
    </motion.div>
  );
}

function ThoughtBubble({ text, tickKey }: { text: string; tickKey: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 24,
        bottom: 24,
        maxWidth: '60%',
        zIndex: 3,
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={tickKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: 'easeOut' }}
          style={{
            background: 'var(--bg-elevated)',
            border: '2px solid var(--ink)',
            borderRadius: 18,
            padding: '10px 14px',
            color: 'var(--ink-soft)',
            fontStyle: 'italic',
            fontSize: 13,
            lineHeight: 1.4,
            position: 'relative',
            boxShadow: '0 8px 18px -16px rgba(58,66,80,0.5)',
          }}
        >
          {text}
          <span
            aria-hidden
            style={{
              position: 'absolute',
              right: -10,
              bottom: 14,
              width: 0,
              height: 0,
              borderTop: '8px solid transparent',
              borderBottom: '8px solid transparent',
              borderLeft: '12px solid var(--ink)',
            }}
          />
          <span
            aria-hidden
            style={{
              position: 'absolute',
              right: -7,
              bottom: 16,
              width: 0,
              height: 0,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
              borderLeft: '10px solid var(--bg-elevated)',
            }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Tear() {
  return (
    <svg
      width="14"
      height="20"
      viewBox="0 0 14 20"
      style={{
        position: 'absolute',
        top: '38%',
        left: '52%',
      }}
      aria-hidden
    >
      <motion.path
        initial={{ opacity: 0, y: -2 }}
        animate={{ opacity: [0, 1, 1, 0], y: [-2, 0, 4, 8] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        d="M7 1 C 4 6, 1 11, 4 16 C 6 19, 8 19, 10 16 C 13 11, 10 6, 7 1 Z"
        fill="#9bb6c7"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function BurstLayer() {
  const items = [
    { x: -50, y: -60, size: 14, delay: 0 },
    { x: 60, y: -40, size: 18, delay: 0.05 },
    { x: -20, y: -90, size: 12, delay: 0.1 },
    { x: 40, y: -100, size: 16, delay: 0.15 },
    { x: 0, y: -50, size: 20, delay: 0.2 },
  ];
  return (
    <>
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.8], x: it.x, y: it.y }}
          transition={{ duration: 1.2, delay: it.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '50%',
            pointerEvents: 'none',
          }}
        >
          <Sparkle size={it.size} stroke="var(--gold)" strokeWidth={2} />
        </motion.div>
      ))}
    </>
  );
}

function AmbientSparkles() {
  const seeds = [
    { top: '12%', left: '14%', size: 14, dur: 5.4 },
    { top: '20%', right: '12%', size: 10, dur: 6.2 },
    { top: '40%', left: '8%', size: 16, dur: 7.0 },
    { bottom: '18%', right: '14%', size: 12, dur: 5.8 },
    { top: '14%', right: '40%', size: 9, dur: 6.6 },
  ];
  return (
    <>
      {seeds.map((s, i) => (
        <motion.div
          key={i}
          aria-hidden
          animate={{ y: [0, -8, 0], opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          style={{ position: 'absolute', ...(s as object) }}
        >
          <Sparkle size={s.size} />
        </motion.div>
      ))}
    </>
  );
}

export default FeedTheDragon;
