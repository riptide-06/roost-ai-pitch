export function BuiltAt() {
  return (
    <section className="section-pad" style={{ paddingTop: 48, paddingBottom: 48 }}>
      <div className="section-inner">
        <div
          className="reveal flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: 'var(--bg-elevated)',
            border: '3px solid var(--ink)',
            borderRadius: 24,
            padding: '24px 32px',
            boxShadow:
              '0 1px 0 rgba(58,66,80,0.04), 0 16px 32px -28px rgba(58,66,80,0.4), inset 0 1px 0 rgba(255,255,255,0.4)',
          }}
        >
          <p
            className="text-center md:text-left"
            style={{
              color: 'var(--ink)',
              fontSize: 14,
              lineHeight: 1.55,
              maxWidth: 560,
              margin: 0,
            }}
          >
            <strong className="font-display" style={{ fontSize: 16 }}>
              Built at the Google AI Edge × Qualcomm Developer Hackathon
            </strong>
            <br />
            <span style={{ color: 'var(--ink-soft)' }}>
              Sponsored by Samsung Electronics · April 30 – May 1, 2026 · Sunnyvale, CA
            </span>
          </p>

          <div
            className="flex items-center gap-7"
            style={{ color: 'var(--ink-soft)', fontFamily: 'Manrope, sans-serif' }}
          >
            <LogoText label="Google" />
            <Dot />
            <LogoText label="Qualcomm" />
            <Dot />
            <LogoText label="Samsung" />
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoText({ label }: { label: string }) {
  return (
    <span
      className="font-display"
      style={{
        fontSize: 14,
        letterSpacing: '0.04em',
        color: 'var(--ink)',
        opacity: 0.85,
      }}
    >
      {label}
    </span>
  );
}

function Dot() {
  return (
    <span
      aria-hidden
      style={{
        width: 4,
        height: 4,
        borderRadius: 999,
        background: 'var(--ink-mute)',
        display: 'inline-block',
      }}
    />
  );
}

export default BuiltAt;
