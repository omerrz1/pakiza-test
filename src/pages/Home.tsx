import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { ChatScreen, DiscoverScreen, MatchesScreen } from '../components/AppScreens';
import { PhoneMockup } from '../components/PhoneMockup';
import { Reveal } from '../components/Reveal';
import { StoreBadges } from '../components/StoreBadges';

// Looping muted hero video. Honours prefers-reduced-motion: when the user asks
// for less motion we hold the poster frame rather than autoplaying the loop.
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (reduce?.matches) {
      el.removeAttribute('autoplay');
      el.pause();
      el.currentTime = 0;
    }
  }, []);

  return (
    <video
      ref={ref}
      className="hero-photo-img"
      autoPlay
      muted
      loop
      playsInline
      poster="/hero.jpg"
      src="/hero.mp4"
    />
  );
}

const pillars = [
  {
    title: 'Values-led matching',
    body: 'Introductions guided by what truly matters for a marriage: your values, faith, family and the life you intend to build together.',
  },
  {
    title: 'Family-trusted',
    body: 'Guardian friendly by design. Involve a guardian or trusted family member with confidence, the way a serious match should be approached.',
  },
  {
    title: 'Verified members',
    body: 'Members verify their identity before they appear, so every profile belongs to a real person with sincere intentions.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Create your profile',
    body: 'Share who you are, what matters to you, and what you are looking for in a spouse. Verification keeps the community sincere.',
  },
  {
    n: '02',
    title: 'Receive introductions',
    body: 'We surface a small number of compatible members based on your values, family and life goals, not a never-ending scroll.',
  },
  {
    n: '03',
    title: 'Talk with intention',
    body: 'Begin a respectful conversation and involve your family or guardian when you are ready to move towards marriage.',
  },
];

const showcase = [
  {
    tag: 'Guardian friendly',
    title: 'Bring your family into the conversation',
    body: 'Invite a guardian or trusted family member to observe a chat whenever you wish. Conversations stay respectful and transparent, rooted in the right intention from the very first message.',
    points: ['A guardian can observe, never intrude', 'Calm, marriage-minded conversations', 'Report or block in a single tap'],
    screen: <ChatScreen />,
    reverse: true,
  },
  {
    tag: 'Considered introductions',
    title: 'Quality of intention over endless swiping',
    body: 'Instead of a feed built to hold your attention, Pakiza surfaces a handful of genuinely compatible members. Every introduction is verified and made with marriage in mind.',
    points: ['Verified members only', 'Ranked by real compatibility', 'No infinite scroll, ever'],
    screen: <MatchesScreen />,
    reverse: false,
  },
  {
    tag: 'Explained compatibility',
    title: 'See exactly why you are suited',
    body: 'Pakiza weighs your values, family expectations and life goals, then explains each introduction in plain words. No single score, no guesswork, just a clear reason to begin.',
    points: ['Values and culture, side by side', 'Family and intentions made clear', 'A small, considered set of profiles'],
    screen: <DiscoverScreen />,
    reverse: true,
  },
];

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 20.3l-1.36-1.24C5.8 14.66 3 12.12 3 8.99 3 6.42 5.02 4.4 7.59 4.4c1.45 0 2.84.67 3.74 1.74l.67.8.67-.8c.9-1.07 2.29-1.74 3.74-1.74C20.98 4.4 23 6.42 23 8.99c0 3.13-2.8 5.67-7.64 10.07L12 20.3z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.3l-3.8-3.8 1.5-1.5 2.3 2.3 5-5 1.5 1.5-6.5 6.5z" />
    </svg>
  );
}

function MissionPhone() {
  return (
    <div className="hero-phonewrap">
      <PhoneMockup>
        <DiscoverScreen />
      </PhoneMockup>
      <div className="hero-float hero-float--match">
        <span className="hero-float-ic">
          <HeartIcon />
        </span>
        <span>
          <span className="hero-float-t">It is a match</span>
          <span className="hero-float-s">You and Anaya</span>
        </span>
      </div>
      <div className="hero-float hero-float--verified">
        <span className="hero-float-ic">
          <CheckIcon />
        </span>
        <span>
          <span className="hero-float-t">Verified</span>
          <span className="hero-float-s">Identity confirmed</span>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Photographic hero */}
      <section className="hero-photo">
        <div className="hero-photo-media" aria-hidden="true">
          <HeroVideo />
          <div className="hero-photo-veil" />
        </div>
        <div className="container hero-photo-inner">
          <h1 className="hero-photo-title">
            Two hearts,
            <br />
            one promise.
          </h1>
          <div className="hero-photo-stores">
            <StoreBadges height={50} />
          </div>
        </div>
      </section>

      {/* Our mission, with the app + stores */}
      <section className="section mission" id="mission">
        <div className="container container--wide hero-grid">
          <Reveal className="hero-copy">
            <span className="eyebrow">Our mission</span>
            <h2>A serious search, the considered way</h2>
            <p className="lead hero-lead--left">
              Pakiza exists for one purpose: to help sincere people find a spouse and build a
              marriage that lasts. Considered introductions, verified members, and a path that
              welcomes your values, family and culture, all in one beautifully simple app.
            </p>
            <StoreBadges />
            <div className="hero-proof">
              <span className="hero-stars" aria-hidden="true">
                ★★★★★
              </span>
              <span>
                <strong>4.9</strong> on the App Store
              </span>
              <span className="hero-proof-div" aria-hidden="true" />
              <span>
                <strong>120,000+</strong> members
              </span>
            </div>
            <p className="mission-link">
              <Link to="/mission">Read our full mission</Link>
            </p>
          </Reveal>

          <Reveal className="hero-art" delay={120}>
            <MissionPhone />
          </Reveal>
        </div>
      </section>

      {/* Inside the app, a guided tour on real screens */}
      <section className="section section--alt">
        <div className="container container--wide">
          <Reveal className="section-head center">
            <span className="eyebrow">Inside the app</span>
            <h2>Designed for a sincere search</h2>
            <p className="lead">
              Every screen is built around one outcome: a respectful path towards marriage, guided by
              your values and your family. Here is how it feels to use Pakiza.
            </p>
          </Reveal>

          <div className="showcase-rows">
            {showcase.map((row) => (
              <Reveal
                className={`showcase-row${row.reverse ? ' showcase-row--reverse' : ''}`}
                key={row.title}
              >
                <div className="showcase-text">
                  <span className="tag">{row.tag}</span>
                  <h3>{row.title}</h3>
                  <p className="muted">{row.body}</p>
                  <ul className="ticks">
                    {row.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="showcase-art">
                  <PhoneMockup>{row.screen}</PhoneMockup>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust pillars */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Why members trust us</span>
            <h2>Built for a serious search</h2>
            <p className="lead">
              Every part of Pakiza is shaped around one outcome: a sincere marriage your family can
              stand behind.
            </p>
          </Reveal>
          <div className="grid feature-grid">
            {pillars.map((p) => (
              <div className="feature" key={p.title}>
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">How it works</span>
            <h2>Three considered steps</h2>
            <p className="lead">
              A calm, deliberate path from a verified profile to a conversation your family can
              stand behind.
            </p>
          </Reveal>
          <div className="grid steps">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Difference */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Why Pakiza is different</span>
            <h2>Intention over endless swiping</h2>
          </Reveal>
          <div className="grid compare">
            <div className="card">
              <span className="tag">The usual way</span>
              <ul className="compare-list muted">
                <li>An infinite feed built to hold your attention</li>
                <li>Casual, open-ended chats with no clear purpose</li>
                <li>Profiles that may not be real or verified</li>
                <li>Family kept at arm's length</li>
              </ul>
            </div>
            <div className="card compare-card--brand">
              <span className="tag">The Pakiza way</span>
              <ul className="compare-list">
                <li>A small set of compatible, intentional matches</li>
                <li>Conversations aimed clearly at marriage</li>
                <li>Verified members with sincere intentions</li>
                <li>A guardian friendly path that welcomes family</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA, the one bold moment */}
      <section className="cta">
        <div className="container center">
          <h2 className="cta-title">Find a spouse, the considered way</h2>
          <p className="lead cta-lead">
            Join a community that takes marriage seriously. Verified members, values-led
            introductions, and a path your family can trust. Free to download on iOS and Android.
          </p>
          <StoreBadges />
        </div>
      </section>
    </>
  );
}
