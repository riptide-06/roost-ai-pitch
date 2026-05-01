import { SectionHeader } from '../components/SectionHeader';
import { DragonImage } from '../components/DragonImage';
import { PixelCoin } from '../components/PixelCoin';
import { PalmFrond } from '../components/PalmFrond';
import { Blob } from '../components/Blob';
import { SparkleField } from '../components/SparkleField';

export function Pitch() {
  return (
    <section id="concept" className="section-pad relative">
      <Blob variant="b" position="tr" size={320} withFrond opacity={0.65} />
      <SparkleField count={5} seed={11} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeader eyebrow="The Pitch" title="USE CASES" />
            <p
              className="reveal mt-8"
              style={{
                color: 'var(--ink-soft)',
                fontSize: 'clamp(15px, 1.4vw, 19px)',
                lineHeight: 1.6,
                maxWidth: 540,
              }}
            >
              <strong style={{ color: 'var(--ink)' }}>Roost.AI</strong> is a budgeting app that
              helps users track receipts, manage spending, and stay within budget. It gamifies
              saving by feeding a virtual dragon when users make smart financial decisions, making
              money management <em>engaging</em> and <em>rewarding</em>.
            </p>
          </div>

          <div
            className="reveal relative"
            style={{
              background: 'var(--bg-card)',
              border: '3px solid var(--ink)',
              borderRadius: 28,
              padding: 32,
              minHeight: 360,
              boxShadow:
                '0 1px 0 rgba(58,66,80,0.04), 0 24px 48px -36px rgba(58,66,80,0.4), inset 0 1px 0 rgba(255,255,255,0.4)',
              overflow: 'hidden',
            }}
          >
            <PalmFrond
              size={88}
              rotate={28}
              className="absolute"
              style={{ top: 14, right: 14, opacity: 0.55 }}
            />
            <div
              className="flex items-center justify-center"
              style={{ position: 'relative', minHeight: 280 }}
            >
              <DragonImage size={220} />
              {/* Coins scattered around the dragon */}
              <Coin x={-130} y={70} size={28} rot={-12} />
              <Coin x={140} y={60} size={32} rot={18} />
              <Coin x={-90} y={110} size={22} rot={5} />
              <Coin x={110} y={120} size={26} rot={-22} />
              <Coin x={0} y={140} size={30} rot={8} />
              <Coin x={-160} y={20} size={20} rot={32} />
              <Coin x={170} y={-10} size={18} rot={-34} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Coin({ x, y, size, rot }: { x: number; y: number; size: number; rot: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
      }}
    >
      <PixelCoin size={size} />
    </div>
  );
}

export default Pitch;
