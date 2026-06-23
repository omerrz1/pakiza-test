import { useEffect, useRef, useState } from 'react';

// Reveals its children with a gentle fade and rise the first time they scroll
// into view. Respects prefers-reduced-motion via the CSS (.reveal rules).
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // When IntersectionObserver is unavailable (SSR / very old browsers) we show
  // the content immediately. Seeding initial state from that check avoids a
  // synchronous setState inside the effect.
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px 15% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className} ${shown ? 'is-shown' : ''}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
