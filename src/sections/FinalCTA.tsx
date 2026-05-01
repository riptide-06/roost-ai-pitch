import { SoftButton } from '../components/SoftButton';
import { Blob } from '../components/Blob';
import { SparkleField } from '../components/SparkleField';

const HASHTAGS = [
  '#literthackathon',
  '#googledevelopers',
  '#qualcommdevelopers',
  '#OnDeviceAI',
  '#AndroidDev',
];

export function FinalCTA() {
  return (
    <section
      className="section-pad relative"
      style={{ background: 'var(--cream)', borderTop: '3px solid var(--ink)' }}
    >
      <Blob variant="c" position="tl" size={320} opacity={0.6} />
      <Blob variant="b" position="br" size={360} withFrond opacity={0.55} />
      <SparkleField count={6} seed={42} />

      <div
        className="section-inner relative text-center"
        style={{ zIndex: 2, maxWidth: 820 }}
      >
        <h2
          className="font-display reveal"
          style={{
            fontSize: 'clamp(40px, 6vw, 84px)',
            color: 'var(--ink)',
            lineHeight: 0.95,
            margin: 0,
            letterSpacing: '-0.015em',
          }}
        >
          Raise a dragon.
          <br />
          Save a fortune.
        </h2>
        <p
          className="reveal mt-6"
          style={{
            color: 'var(--ink-soft)',
            fontStyle: 'italic',
            fontSize: 'clamp(15px, 1.5vw, 19px)',
            lineHeight: 1.55,
            maxWidth: 600,
            marginInline: 'auto',
          }}
        >
          Roost.AI ships entirely offline. Your data never travels. Your dragon never lies.
        </p>

        <div className="reveal flex flex-wrap items-center justify-center gap-4 mt-10">
          <SoftButton
            href="https://github.com/saipisupati/googlequalcomm/tree/dragonbudget"
            target="_blank"
            rel="noreferrer noopener"
            variant="primary"
            size="lg"
          >
            See the code
          </SoftButton>
          <SoftButton href="#top" variant="secondary" size="lg">
            ↑ Back to top
          </SoftButton>
        </div>

        <div className="reveal flex flex-wrap items-center justify-center gap-2.5 mt-10">
          {HASHTAGS.map((h) => (
            <span
              key={h}
              style={{
                background: 'var(--bg-card)',
                border: '2px solid var(--ink)',
                color: 'var(--ink)',
                borderRadius: 999,
                padding: '6px 14px',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {h}
            </span>
          ))}
        </div>

        <div
          className="tracking-caps mt-12"
          style={{ color: 'var(--ink-mute)', fontSize: 11 }}
        >
          Roost.AI · v0.1 · the dragon does not approve of your last DoorDash order
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
