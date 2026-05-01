import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { USE_CASES } from '../data/useCases';
import type { UseCase } from '../data/useCases';
import { SoftCard } from '../components/SoftCard';
import { Blob } from '../components/Blob';

export function UseCases() {
  return (
    <section id="usecases" className="section-pad relative">
      <Blob variant="c" position="tl" size={300} opacity={0.55} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="What it does"
          title={
            <>
              Three jobs.
              <br />
              One sleeping dragon.
            </>
          }
          subtitle="The whole product fits on a single screen. These are the three things it actually does for you."
        />

        <div
          className="grid gap-6 md:gap-8 mt-12 md:mt-16"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
        >
          {USE_CASES.map((u) => (
            <SoftCard key={u.title} className="reveal p-7 flex flex-col" style={{ minHeight: 280 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 20,
                  background: 'var(--taupe-light)',
                  border: '2.5px solid var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                }}
              >
                <UseCaseIcon icon={u.icon} />
              </div>
              <h3
                className="font-display"
                style={{ fontSize: 'clamp(20px, 2vw, 26px)', color: 'var(--ink)', lineHeight: 1.1 }}
              >
                {u.title}
              </h3>
              <p
                style={{
                  color: 'var(--ink-soft)',
                  marginTop: 12,
                  lineHeight: 1.55,
                  fontSize: 14.5,
                }}
              >
                {u.body}
              </p>
            </SoftCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseIcon({ icon }: { icon: UseCase['icon'] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
    >
      <svg
        width="56"
        height="56"
        viewBox="0 0 64 64"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon === 'receipt' && (
          <>
            <path d="M14 8 L 14 56 L 20 52 L 26 56 L 32 52 L 38 56 L 44 52 L 44 8 Z" fill="var(--bg-card)" />
            <path d="M20 18 L 38 18 M 20 26 L 36 26 M 20 34 L 34 34" />
            <circle cx="46" cy="44" r="9" fill="var(--cream)" />
            <path d="M42 44 L 50 44 M 46 40 L 46 48" />
            <path d="M53 51 L 58 56" />
          </>
        )}
        {icon === 'bell' && (
          <>
            <path
              d="M16 44 C 18 36, 18 26, 22 20 C 26 14, 38 14, 42 20 C 46 26, 46 36, 48 44 Z"
              fill="var(--bg-card)"
            />
            <path d="M28 44 C 28 48, 36 48, 36 44" />
            <path d="M32 14 V 10" />
            {/* tiny sparkle drawn inline in the parent SVG's coordinate space */}
            <path d="M52 16 L 53 19 L 56 20 L 53 21 L 52 24 L 51 21 L 48 20 L 51 19 Z" fill="none" />
          </>
        )}
        {icon === 'dragon-heart' && (
          <>
            <path d="M14 36 C 16 28, 22 24, 30 24 C 38 24, 42 28, 42 36 C 42 40, 38 42, 32 42 L 22 42 C 18 42, 14 40, 14 36 Z" fill="var(--bg-card)" />
            <circle cx="28" cy="32" r="1.6" fill="var(--ink)" />
            <path d="M38 26 C 40 22, 44 22, 46 24" />
            <path d="M22 24 C 20 22, 18 22, 16 24" />
            <path d="M32 16 C 30 12, 26 12, 24 16 C 24 20, 28 22, 28 22 C 28 22, 32 20, 32 16 Z" fill="var(--blush)" />
          </>
        )}
      </svg>
    </motion.div>
  );
}

export default UseCases;
