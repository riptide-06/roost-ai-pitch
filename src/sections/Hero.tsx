// NOTE TO TEAM: drop your sleeping-dragon PNG/GIF at /public/dragon.png.
// While that file is missing, DragonImage falls back to a dotted placeholder.

import { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { animate, stagger } from 'animejs';
import { Blob } from '../components/Blob';
import { SparkleField } from '../components/SparkleField';
import { SoftButton } from '../components/SoftButton';
import { DragonImage } from '../components/DragonImage';
import { PalmFrond } from '../components/PalmFrond';

const TITLE = 'ROOST.AI';

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const zRef = useRef<HTMLDivElement | null>(null);

  // Letter-by-letter reveal for ROOST.AI
  useEffect(() => {
    if (!titleRef.current) return;
    const letters = titleRef.current.querySelectorAll<HTMLElement>('[data-letter]');
    animate(letters, {
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 1100,
      easing: 'easeOutQuart',
      delay: stagger(70, { start: 200 }),
    });
  }, []);

  // Floating "z z z" loop
  useEffect(() => {
    if (!zRef.current) return;
    const zs = zRef.current.querySelectorAll<HTMLElement>('[data-z]');
    zs.forEach((el, i) => {
      animate(el, {
        translateY: [0, -42],
        translateX: [0, i % 2 === 0 ? 8 : -8],
        opacity: [0, 0.8, 0],
        scale: [0.85, 1.1],
        duration: 3600,
        easing: 'easeOutSine',
        loop: true,
        delay: i * 1100,
      });
    });
  }, []);

  const letters = useMemo(() => TITLE.split(''), []);

  return (
    <section
      id="top"
      className="section-pad relative"
      style={{ paddingTop: 'clamp(40px, 6vw, 88px)' }}
    >
      <Blob variant="b" position="tr" size={460} withFrond opacity={0.85} />
      <Blob variant="c" position="bl" size={420} withFrond opacity={0.78} />
      <SparkleField count={9} seed={3} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <div className="flex flex-col items-center text-center">
          {/* Dragon stage */}
          <div className="relative" style={{ marginTop: 8 }}>
            <div
              ref={zRef}
              aria-hidden
              style={{
                position: 'absolute',
                top: '4%',
                right: '8%',
                width: 60,
                height: 80,
                pointerEvents: 'none',
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  data-z
                  className="font-display"
                  style={{
                    position: 'absolute',
                    top: i * 12,
                    left: i * 10,
                    fontSize: 22 + i * 6,
                    color: 'var(--ink-soft)',
                    opacity: 0,
                  }}
                >
                  z
                </span>
              ))}
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ display: 'inline-block' }}
            >
              <DragonImage size="clamp(280px, 38vw, 460px)" />
            </motion.div>
          </div>

          {/* Title */}
          <h1
            ref={titleRef}
            className="font-display"
            style={{
              fontSize: 'clamp(64px, 10vw, 144px)',
              lineHeight: 0.95,
              color: 'var(--ink)',
              margin: '24px 0 0',
              letterSpacing: '-0.015em',
            }}
          >
            {letters.map((c, i) => (
              <span
                key={i}
                data-letter
                style={{ display: 'inline-block', opacity: 0, willChange: 'transform, opacity' }}
              >
                {c === ' ' ? ' ' : c}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9, ease: 'easeOut' }}
            style={{
              marginTop: 18,
              fontStyle: 'italic',
              color: 'var(--ink-soft)',
              fontSize: 'clamp(15px, 1.6vw, 20px)',
              fontWeight: 500,
              maxWidth: 580,
            }}
          >
            A budgeting app where the dragon does the worrying for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.9, ease: 'easeOut' }}
            className="flex flex-wrap items-center justify-center gap-4"
            style={{ marginTop: 28 }}
          >
            <SoftButton href="#demo" variant="primary" size="lg">
              Wake the dragon
            </SoftButton>
            <SoftButton
              href="https://github.com/saipisupati/googlequalcomm/tree/dragonbudget"
              target="_blank"
              rel="noreferrer noopener"
              variant="secondary"
              size="lg"
            >
              View on GitHub
            </SoftButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1.1 }}
            className="tracking-caps"
            style={{
              marginTop: 64,
              color: 'var(--ink-mute)',
              fontSize: 11,
              maxWidth: 720,
            }}
          >
            By Adhya Maddukuri · Deepak Karani · Sai Pisupati · Tarun Nagaraju
          </motion.div>
        </div>
      </div>

      {/* extra deck flourishes */}
      <PalmFrond
        size={120}
        rotate={-22}
        className="absolute"
        style={{ top: '6%', right: '12%', opacity: 0.5 }}
      />
      <PalmFrond
        size={84}
        rotate={148}
        className="absolute"
        style={{ bottom: '12%', left: '10%', opacity: 0.45 }}
      />
    </section>
  );
}

export default Hero;
