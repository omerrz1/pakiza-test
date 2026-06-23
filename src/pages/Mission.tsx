import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { DiscoverScreen } from '../components/AppScreens';
import { CompassIcon, HeartIcon, LockIcon, ScaleIcon, ShieldIcon, UsersIcon } from '../components/Icons';
import { PhoneMockup } from '../components/PhoneMockup';
import { Reveal } from '../components/Reveal';
import { PageHero } from '../components/PageHero';
import missionHeader from '../assets/mission.jpg';

type Principle = {
  title: string;
  body: string;
  icon: ReactNode;
};

const PRINCIPLES: Principle[] = [
  {
    title: 'Intention over impulse',
    body: 'Marriage is a lifelong commitment, not a passing match. Every part of Pakiza is built to slow people down, encourage honest conversation, and help them choose a partner with clear intention.',
    icon: <CompassIcon />,
  },
  {
    title: 'Family as a strength',
    body: 'For many of our members, family is part of the journey towards marriage, not a barrier to it. We make space for that involvement and support the wider circle of people who care about a good outcome.',
    icon: <UsersIcon />,
  },
  {
    title: 'Privacy as a right',
    body: 'Looking for a spouse is deeply personal. Members decide who sees their profile and what they share, and we hold that trust carefully at every step. Privacy is never an upgrade, it is the default.',
    icon: <LockIcon />,
  },
  {
    title: 'Safety without compromise',
    body: 'Verification, reporting, and human review are part of the foundation, not an afterthought. We would rather move carefully than expose members to harm, and we act quickly when something is wrong.',
    icon: <ShieldIcon />,
  },
  {
    title: 'Values at the centre',
    body: 'Pakiza is built for people who want their values to lead the way. We help members express what matters most to them, their culture, their family and their faith, so that compatibility is measured by more than a photograph.',
    icon: <HeartIcon />,
  },
  {
    title: 'Honesty over hype',
    body: 'We will not use pressure, vanity metrics or manipulative design to keep you scrolling. How matching works, what we ask of members, and how we sustain the service are kept clear, fair and honest.',
    icon: <ScaleIcon />,
  },
];

export default function Mission() {
  return (
    <>
      {/* Photographic page header */}
      <PageHero image={missionHeader} eyebrow="Our mission" title="Marry with intention, dignity and respect">
        <p className="page-hero-lead">
          Pakiza exists for one purpose: to help sincere people find a spouse and build a
          marriage that lasts. We are not a dating app. We are a place where the search for a
          life partner is treated with the seriousness, care, and respect it deserves.
        </p>
        <p className="page-hero-note">For marriage, not dating.</p>
      </PageHero>

      {/* Principles */}
      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">What guides us</span>
            <h2>The principles behind every decision</h2>
            <p className="lead">
              These commitments shape how we design the product, who we welcome, and the standards
              we hold ourselves to. They are not marketing words. They are the line we will not
              cross.
            </p>
          </Reveal>
          <div className="grid feature-grid feature-grid--three">
            {PRINCIPLES.map((principle, i) => (
              <Reveal className="feature" key={principle.title} delay={i * 70}>
                <span className="feature-icon">{principle.icon}</span>
                <h3>{principle.title}</h3>
                <p className="muted">{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why this matters, a quiet statement paired with the app */}
      <section className="section section--decor">
        <div className="hero-decor" aria-hidden="true" />
        <div className="container container--wide hero-grid">
          <Reveal className="hero-copy">
            <span className="eyebrow">Why this matters</span>
            <blockquote
              style={{
                margin: '14px 0 24px',
                fontFamily: 'var(--display)',
                fontWeight: 500,
                fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)',
                lineHeight: 1.25,
                color: 'var(--ink)',
                maxWidth: '24ch',
              }}
            >
              A marriage begins long before the wedding day. It begins with two people choosing,
              honestly and openly, to walk towards something good together.
            </blockquote>
            <p className="lead" style={{ margin: 0 }}>
              That first choice deserves better than chance. It deserves a place built for it.
            </p>
          </Reveal>
          <Reveal className="hero-art" delay={120}>
            <div className="hero-phonewrap">
              <PhoneMockup>
                <DiscoverScreen />
              </PhoneMockup>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA, the one bold moment */}
      <section className="cta">
        <div className="container center">
          <h2 className="cta-title">If your search is serious, so are we</h2>
          <p className="lead cta-lead">
            Join a community where marriage is the goal, faith is respected, and your privacy and
            safety are never up for negotiation.
          </p>
          <div className="row wrap" style={{ justifyContent: 'center' }}>
            <Link to="/download" className="btn btn--light btn--lg">
              Get the app
            </Link>
            <Link to="/about" className="btn btn--outline btn--lg" style={{ color: 'var(--cream)', borderColor: 'rgba(245, 240, 230, 0.45)' }}>
              Learn about Pakiza
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
