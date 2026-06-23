import { APP_STORE_URL, PLAY_STORE_URL } from '../config';

// The Apple logo, drawn as a vector so the badge stays crisp at any size.
function AppleMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.1 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

// The Google Play triangle: a four-colour right-pointing play mark.
function PlayMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 30" aria-hidden="true">
      <path d="M3 2 3 28 7 15Z" fill="#00C3FF" />
      <path d="M3 2 7 15 25 15Z" fill="#FF424B" />
      <path d="M3 28 7 15 25 15Z" fill="#00D267" />
      <path d="M16.5 10 25 15 16.5 20Z" fill="#FFCD00" />
    </svg>
  );
}

export function AppStoreBadge({ height = 54 }: { height?: number }) {
  return (
    <a
      className="store-badge"
      href={APP_STORE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Download Pakiza on the App Store"
      style={{ height }}
    >
      <AppleMark size={Math.round(height * 0.46)} />
      <span className="store-badge-text">
        <span className="store-badge-sm">Download on the</span>
        <span className="store-badge-lg">App Store</span>
      </span>
    </a>
  );
}

export function GooglePlayBadge({ height = 54 }: { height?: number }) {
  return (
    <a
      className="store-badge"
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Get Pakiza on Google Play"
      style={{ height }}
    >
      <PlayMark size={Math.round(height * 0.43)} />
      <span className="store-badge-text">
        <span className="store-badge-sm">Get it on</span>
        <span className="store-badge-lg">Google Play</span>
      </span>
    </a>
  );
}

// Both stores side by side. Used in heroes, the download page and the footer.
export function StoreBadges({ height = 54, className = '' }: { height?: number; className?: string }) {
  return (
    <div className={`store-badges ${className}`.trim()}>
      <AppStoreBadge height={height} />
      <GooglePlayBadge height={height} />
    </div>
  );
}
