import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { ChatScreen } from '../components/AppScreens';
import { HeartIcon, LockIcon, ScaleIcon, ShieldIcon } from '../components/Icons';
import { PhoneMockup } from '../components/PhoneMockup';
import { Reveal } from '../components/Reveal';
import { PageHero } from '../components/PageHero';
import aboutHeader from '../assets/about.jpg';

type Value = {
  title: string;
  body: string;
  icon: ReactNode;
};

const values: Value[] = [
  {
    title: 'Sincerity',
    body: 'Every member joins with one intention, to marry well. We design for honest profiles and genuine effort, not endless browsing.',
    icon: <HeartIcon />,
  },
  {
    title: 'Respect',
    body: 'Faith, family and personal dignity sit at the centre of how people meet here. Conversations begin with courtesy and stay that way.',
    icon: <ScaleIcon />,
  },
  {
    title: 'Privacy',
    body: 'Your search for a spouse is personal. We give you clear control over what you share, with whom, and when it becomes visible.',
    icon: <LockIcon />,
  },
  {
    title: 'Safety',
    body: 'Verification, careful moderation and responsive support protect the community, so families can trust the people their loved ones meet.',
    icon: <ShieldIcon />,
  },
];

const stats = [
  { figure: '120,000+', label: 'Members building their futures' },
  { figure: '3,500+', label: 'Marriages begun through Pakiza' },
  { figure: '400+', label: 'Community events hosted' },
];

export default function About() {
  return (
    <>
      {/* Photographic page header */}
      <PageHero image={aboutHeader} eyebrow="About us" title="A serious home for the search">
        <p className="page-hero-lead">
          Pakiza is a considered platform for people who are ready for marriage, built with the
          care that such a decision deserves.
        </p>
        <p className="page-hero-note">For marriage, not dating.</p>
      </PageHero>

      {/* Our story */}
      <section className="section section--alt">
        <div className="container container--narrow">
          <Reveal className="section-head center">
            <span className="eyebrow">Our story</span>
            <h2>Built for the people the others forgot</h2>
          </Reveal>
          <Reveal className="stack-lg">
            <p className="lead mx-auto">
              Pakiza began with a simple frustration. On one side sat the dating apps, fast, shallow
              and built to keep people swiping rather than settling down. On the other sat the older
              matrimony portals, dated and impersonal, where a lifelong decision was reduced to a
              spreadsheet of attributes. Neither felt right for someone who took marriage, and their
              family, seriously.
            </p>
            <p className="lead mx-auto">
              So we set out to build something different. A place where intention is assumed, where
              family, culture and values are welcomed at the centre rather than treated as an afterthought, and
              where every part of the experience is shaped around finding a husband or wife you can
              build a life with. We pair thoughtful matching with real human moderation, so the
              profiles you meet are genuine and the conversations are meaningful.
            </p>
            <p className="lead mx-auto">
              Today Pakiza brings together members across communities who share that same readiness.
              Whether you are searching quietly on your own terms or alongside the support of your
              family, our aim is the same as yours, a marriage founded on sincerity, compatibility
              and trust.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why Pakiza, paired with a real conversation */}
      <section className="section section--decor">
        <div className="hero-decor" aria-hidden="true" />
        <div className="container container--wide hero-grid">
          <Reveal className="hero-art" delay={120}>
            <div className="hero-phonewrap">
              <PhoneMockup>
                <ChatScreen />
              </PhoneMockup>
            </div>
          </Reveal>
          <Reveal className="hero-copy">
            <span className="eyebrow">Why Pakiza</span>
            <h2 style={{ marginTop: 10 }}>Marriage, treated with the seriousness it deserves</h2>
            <p className="lead hero-lead--left">
              We measure success in a single way, by the marriages that begin here. Not time spent in
              the app, not the number of matches, but two people choosing to build a life together.
              Everything we do is held to that standard.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">What we stand for</span>
            <h2>The values behind every match</h2>
            <p className="lead">
              These are not slogans. They are the commitments that decide how we build, who we
              welcome and how we protect the people who trust us.
            </p>
          </Reveal>
          <div className="grid feature-grid feature-grid--two">
            {values.map((value, i) => (
              <Reveal className="feature" key={value.title} delay={i * 70}>
                <span className="feature-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p className="muted">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <Reveal className="grid center about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stack" style={{ gap: 8 }}>
                <div
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '3.2rem',
                    lineHeight: 1.05,
                    color: 'var(--burgundy)',
                    fontWeight: 500,
                  }}
                >
                  {stat.figure}
                </div>
                <div className="muted" style={{ fontSize: '1.02rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Closing CTA, the one bold moment */}
      <section className="cta">
        <div className="container center">
          <h2 className="cta-title">If you are ready, we would be honoured to help</h2>
          <p className="lead cta-lead">
            Join a community that takes your search as seriously as you do. Begin your journey towards
            a marriage built to last.
          </p>
          <Link to="/download" className="btn btn--light btn--lg">
            Get the app
          </Link>
        </div>
      </section>
    </>
  );
}
