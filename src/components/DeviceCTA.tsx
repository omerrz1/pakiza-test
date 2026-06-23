import { useNavigate } from 'react-router-dom';

import { APP_STORE_URL, PLAY_STORE_URL } from '../config';

// Work out which store this visitor should land on. Returns null on desktop, so
// we can send those visitors to the in-site download page instead.
function detectStore(): string | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    // iPadOS 13+ reports as a Mac, so check for touch support too.
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return APP_STORE_URL;
  return null;
}

// A primary call to action that takes the visitor straight to the right store
// on a phone, or to the download page on a computer.
export function DeviceCTA({
  children,
  className = 'btn btn--light btn--lg',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const navigate = useNavigate();

  function onClick() {
    const store = detectStore();
    if (store) window.location.href = store;
    else navigate('/download');
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
