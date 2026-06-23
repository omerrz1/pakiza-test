import logoMark from '../assets/logo-hearts.png';

// The Pakiza brand lockup: the two-hearts line mark + the wordmark. Pass
// `light` on dark backgrounds to tint the mark and wordmark to cream.
export function Logo({ light = false, size = 24 }: { light?: boolean; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        style={{
          height: Math.round(size * 1.2),
          width: 'auto',
          display: 'block',
          filter: light ? 'brightness(0) invert(1)' : 'none',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--display)',
          fontWeight: 600,
          fontSize: size,
          color: light ? 'var(--cream)' : 'var(--burgundy)',
          letterSpacing: 0.4,
          lineHeight: 1,
        }}
      >
        Pakiza
      </span>
    </span>
  );
}
