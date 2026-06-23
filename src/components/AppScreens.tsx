// Faithful mock-ups of the real Pakiza app surfaces, rebuilt in HTML/CSS so the
// marketing site can show the product inside the phone frame. The Discover
// screen mirrors the app's IntroductionCard: a burgundy hero with a serif
// monogram, a compatibility pill, the explained "why you might match" reasons
// and intent chips. Styling lives under `.appui-*` in index.css.

import guyPhoto from '../assets/Guy.png';
import ladyPhoto from '../assets/lady.png';

/* ── tiny inline icons (stroke = currentColor) ─────────────────────────────── */
type IconProps = { size?: number };

const Spark = ({ size = 12 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l1.9 5.6a4 4 0 0 0 2.5 2.5L22 12l-5.6 1.9a4 4 0 0 0-2.5 2.5L12 22l-1.9-5.6a4 4 0 0 0-2.5-2.5L2 12l5.6-1.9a4 4 0 0 0 2.5-2.5L12 2z" />
  </svg>
);

const Pin = ({ size = 13 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
  </svg>
);

const Check = ({ size = 15 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3l-3.8-3.8 1.5-1.5 2.3 2.3 5-5 1.5 1.5-6.5 6.5z" />
  </svg>
);

const Bell = ({ size = 17 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </svg>
);

const Shield = ({ size = 13 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3zm-1 13l5-5-1.4-1.4L11 12.2 9.4 10.6 8 12l3 3z" />
  </svg>
);

const Send = ({ size = 15 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 11l18-8-8 18-2.3-7.4L3 11z" />
  </svg>
);

/* ── status bar + tab bar ──────────────────────────────────────────────────── */
function StatusBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className={`appui-status appui-status--${tone}`} aria-hidden="true">
      <span className="appui-status-time">9:41</span>
      <span className="appui-status-icons">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A11 11 0 0 0 7.5.3 11 11 0 0 0 .2 3.2L1.5 4.6a8.6 8.6 0 0 1 6-2.4zm0 3.4c1.4 0 2.6.5 3.5 1.4l1.4-1.4A7 7 0 0 0 7.5 3.9 7 7 0 0 0 2.6 6l1.4 1.4a5 5 0 0 1 3.5-1.4zm0 3.3c.7 0 1.3.3 1.8.8l-1.8 1.9-1.8-1.9c.5-.5 1.1-.8 1.8-.8z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.6" y="0.6" width="20" height="10.8" rx="2.6" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.1" />
          <rect x="2.2" y="2.2" width="15.5" height="7.6" rx="1.4" fill="currentColor" />
          <rect x="22" y="3.6" width="1.6" height="4.6" rx="0.8" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

type Tab = 'discover' | 'matches' | 'messages' | 'profile';

const TAB_ICON: Record<Tab, React.ReactElement> = {
  discover: <path d="M3 7l7-3 4 2 7-3v14l-7 3-4-2-7 3V7zm7-1.3v12.3m4-9.7v12.3" />,
  matches: <path d="M12 21s-7-4.5-9.3-9C1.2 9.2 2.6 5.5 6 5.5c2 0 3.2 1.2 4 2.4.8-1.2 2-2.4 4-2.4 3.4 0 4.8 3.7 3.3 6.5C19 16.5 12 21 12 21z" />,
  messages: <path d="M4 5h16v11H9l-4 3.5V16H4V5z" />,
  profile: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0" />,
};

const TAB_LABEL: Record<Tab, string> = {
  discover: 'Discover',
  matches: 'Matches',
  messages: 'Messages',
  profile: 'Profile',
};

function TabBar({ active }: { active: Tab }) {
  return (
    <nav className="appui-tabs" aria-hidden="true">
      {(Object.keys(TAB_LABEL) as Tab[]).map((t) => (
        <span key={t} className={`appui-tab${t === active ? ' on' : ''}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {TAB_ICON[t]}
          </svg>
          <span className="appui-tab-label">{TAB_LABEL[t]}</span>
        </span>
      ))}
    </nav>
  );
}

/* ── screens ───────────────────────────────────────────────────────────────── */

// Discover: the considered introduction, mirroring the app's IntroductionCard.
export function DiscoverScreen() {
  return (
    <div className="appui">
      <StatusBar />
      <header className="appui-head">
        <span className="appui-head-title">Discover</span>
        <span className="appui-bell">
          <Bell />
          <i className="appui-bell-dot" />
        </span>
      </header>

      <div className="appui-card">
        <div className="appui-hero">
          <div className="appui-photodots">
            <i className="on" />
            <i />
            <i />
          </div>
          <span className="appui-kebab">···</span>
          <span className="appui-match">
            <Spark /> 94% match
          </span>
          <img className="appui-photo" src={ladyPhoto} alt="" aria-hidden="true" />
          <div className="appui-hero-info">
            <div className="appui-name">
              Anaya<span>, 27</span>
            </div>
            <div className="appui-loc">
              <Pin /> London, United Kingdom
            </div>
          </div>
        </div>

        <div className="appui-cardbody">
          <div className="appui-label">Why you might match</div>
          <div className="appui-reasons">
            <div className="appui-reason">
              <Check /> You both hope to start a family soon
            </div>
            <div className="appui-reason">
              <Check /> You share the same values and outlook
            </div>
          </div>

          <div className="appui-label">Looking ahead</div>
          <div className="appui-chips">
            <span className="appui-chip">Never married</span>
            <span className="appui-chip">Wants children</span>
            <span className="appui-chip">Open to relocating</span>
          </div>
        </div>
      </div>

      <TabBar active="discover" />
    </div>
  );
}

// Conversation, with the guardian-present banner that sets Pakiza apart.
export function ChatScreen() {
  return (
    <div className="appui">
      <div className="appui-chattop">
        <StatusBar tone="light" />
        <header className="appui-chathead">
          <span className="appui-back">‹</span>
          <img className="appui-chatav appui-chatav--photo" src={guyPhoto} alt="" aria-hidden="true" />
          <span className="appui-chatid">
            <span className="appui-chatname">Rohan, 30</span>
            <span className="appui-chatsub">Active now</span>
          </span>
          <span className="appui-chatkebab">···</span>
        </header>
      </div>

      <div className="appui-guardian">
        <Shield /> Guardian present in this conversation
      </div>

      <div className="appui-thread">
        <div className="appui-day">Today</div>
        <div className="appui-bubble in">Hello, thank you for connecting with me.</div>
        <div className="appui-bubble out">Lovely to hear from you and your family.</div>
        <div className="appui-bubble in">Would your family like to join a call this week?</div>
        <div className="appui-bubble out">Yes, that sounds perfect.</div>
      </div>

      <div className="appui-composer">
        <span className="appui-input">Write a message</span>
        <span className="appui-sendbtn">
          <Send />
        </span>
      </div>
    </div>
  );
}

// Introductions list: a small, considered set rather than an endless feed.
const INTROS = [
  { initial: 'P', name: 'Priya, 26', meta: 'Family-first · Manchester', pct: 96 },
  { initial: 'A', name: 'Aisha, 29', meta: 'Loves community · Birmingham', pct: 92 },
  { initial: 'S', name: 'Simran, 28', meta: 'Wants children · Leeds', pct: 90 },
  { initial: 'A', name: 'Anjali, 25', meta: 'New to Pakiza · London', pct: 88 },
];

export function MatchesScreen() {
  return (
    <div className="appui">
      <StatusBar />
      <header className="appui-head">
        <span className="appui-head-title">Introductions</span>
      </header>

      <div className="appui-segment">
        <span className="on">New</span>
        <span>Connected</span>
      </div>

      <div className="appui-list">
        {INTROS.map((r) => (
          <div className="appui-introrow" key={r.name}>
            <span className="appui-introav">{r.initial}</span>
            <span className="appui-introid">
              <span className="appui-introname">{r.name}</span>
              <span className="appui-intrometa">{r.meta}</span>
            </span>
            <span className="appui-intropct">{r.pct}%</span>
          </div>
        ))}
      </div>

      <TabBar active="matches" />
    </div>
  );
}
