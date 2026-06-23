import { DiscoverScreen } from '../components/AppScreens';
import { PhoneMockup } from '../components/PhoneMockup';
import { StoreBadges } from '../components/StoreBadges';

const highlights = [
  {
    title: 'Considered introductions',
    body: 'Every introduction is intentional and made with marriage in mind, not endless swiping. You meet people whose values genuinely align with yours.',
  },
  {
    title: 'Explained compatibility',
    body: 'See why two people are suited, in plain words. Faith practice, family expectations and life goals are weighed and explained, never reduced to a single score.',
  },
  {
    title: 'Guardian friendly chats',
    body: 'Invite a trusted family member or guardian into conversations when you wish, so introductions stay transparent and respectful from the start.',
  },
  {
    title: 'Events and stories',
    body: 'Join community events and read real marriage stories from members who found their match, for encouragement and a sense of belonging.',
  },
  {
    title: 'Verified members',
    body: 'Profiles are reviewed and members are verified, so you can engage with confidence knowing the people you meet are genuine and serious.',
  },
  {
    title: 'Private by design',
    body: 'You decide who sees your details and when. Your information stays protected, and you remain in control of every step of the journey.',
  },
];

export default function Download() {
  return (
    <>
      {/* Hero, the app with its store badges */}
      <section className="hero hero--home">
        <div className="hero-decor" aria-hidden="true" />
        <div className="container container--wide hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">The Pakiza app</span>
            <h1 className="hero-title hero-title--left">Download Pakiza</h1>
            <p className="lead hero-lead--left">
              Begin a thoughtful search for marriage from your phone. Values, family and intention
              brought together, so every introduction is meaningful and made with the right purpose
              in mind.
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
                <strong>Free</strong> to join
              </span>
            </div>
            <p className="hero-note hero-note--left">
              Create your profile in minutes and let considered introductions come to you.
            </p>
          </div>

          <div className="hero-art">
            <div className="hero-phonewrap">
              <PhoneMockup>
                <DiscoverScreen />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* What the app offers */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What the app offers</span>
            <h2>Everything you need for a serious search</h2>
            <p className="lead">
              Pakiza is designed for those seeking a spouse, with the care and structure that a
              marriage deserves.
            </p>
          </div>
          <div className="grid feature-grid">
            {highlights.map((item) => (
              <div className="feature" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA, the one bold moment */}
      <section className="cta">
        <div className="container center">
          <h2 className="cta-title">Start your journey today</h2>
          <p className="lead cta-lead">
            A considered, values-led path to marriage, built on intention and trust. Download Pakiza
            and begin your search with your values and your family alongside you.
          </p>
          <StoreBadges />
        </div>
      </section>
    </>
  );
}
