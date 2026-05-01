import { SectionHeader } from '../components/SectionHeader';
import { TEAM } from '../data/teamMembers';
import { SoftCard } from '../components/SoftCard';
import { Blob } from '../components/Blob';

export function Team() {
  return (
    <section id="team" className="section-pad relative">
      <Blob variant="a" position="tr" size={300} opacity={0.55} />
      <Blob variant="d" position="bl" size={260} opacity={0.5} />

      <div className="section-inner relative" style={{ zIndex: 2 }}>
        <SectionHeader
          eyebrow="The Team"
          title={
            <span style={{ fontStyle: 'italic' }}>The keepers.</span>
          }
          subtitle="Every dragon needs a court."
        />

        <div className="grid gap-6 md:gap-8 mt-12 md:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <SoftCard key={m.name} className="reveal p-6 flex flex-col items-start">
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 999,
                  background: m.accent,
                  border: '2.5px solid var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Archivo Black, sans-serif',
                  fontSize: 26,
                  letterSpacing: '-0.02em',
                  color: 'var(--ink)',
                  marginBottom: 16,
                }}
              >
                {m.initials}
              </div>
              <h3
                className="font-display"
                style={{ fontSize: 20, color: 'var(--ink)' }}
              >
                {m.name}
              </h3>
              <div
                className="tracking-caps"
                style={{
                  marginTop: 4,
                  fontSize: 10,
                  color: 'var(--ink-mute)',
                  fontWeight: 700,
                }}
              >
                {m.role}
              </div>
              <p
                style={{
                  color: 'var(--ink-soft)',
                  marginTop: 12,
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  flex: 1,
                }}
              >
                {m.blurb}
              </p>
              {m.link && (
                <a
                  href={m.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={{
                    marginTop: 14,
                    color: 'var(--ink)',
                    fontSize: 12,
                    fontWeight: 600,
                    textDecoration: 'underline',
                    textDecorationColor: 'var(--taupe)',
                    textUnderlineOffset: 4,
                  }}
                >
                  {m.link.label} ↗
                </a>
              )}
            </SoftCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
