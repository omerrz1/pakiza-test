// Small inline icons used to give feature cards and reassurance rows a touch of
// warmth. Stroke icons inherit currentColor; keep them simple and mature.
type IconProps = { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export const HeartIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M12 20.3l-1.36-1.24C5.8 14.66 3 12.12 3 8.99 3 6.42 5.02 4.4 7.59 4.4c1.45 0 2.84.67 3.74 1.74l.67.8.67-.8c.9-1.07 2.29-1.74 3.74-1.74C20.98 4.4 23 6.42 23 8.99c0 3.13-2.8 5.67-7.64 10.07L12 20.3z" />
  </svg>
);

export const UsersIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const LockIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const ShieldIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M12 3l8 3v6c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const StarIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.9l1-5.8L3.5 9.2l5.9-.9L12 3z" />
  </svg>
);

export const ScaleIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M12 3v18M6 21h12M3 8l4-4 4 4M21 8l-4-4-4 4" />
    <path d="M3 8a4 4 0 0 0 8 0M13 8a4 4 0 0 0 8 0" />
  </svg>
);

export const CompassIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
  </svg>
);

export const MailIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export const ClockIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const ChatIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}>
    <path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z" />
  </svg>
);
