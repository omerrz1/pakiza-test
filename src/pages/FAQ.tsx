import { Link } from 'react-router-dom';

import { MailIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { PageHero } from '../components/PageHero';
import faqHeader from '../assets/faq.jpg';
import { SUPPORT_EMAIL } from '../config';

interface Faq {
  question: string;
  answer: string;
}

const FAQS: Faq[] = [
  {
    question: 'Who is Pakiza for?',
    answer:
      'Pakiza is for anyone who is serious about marriage and wants their values, family and culture to be part of the journey. Whatever your background, if you are looking for a committed and respectful path to marriage, you are welcome here.',
  },
  {
    question: 'How do I verify my profile?',
    answer:
      'Open the app, go to your profile, and choose Verify. We confirm your phone number and ask for a quick photo check, so that everyone on Pakiza is a real person seeking marriage. Verified members are clearly marked, which builds trust before a conversation ever begins.',
  },
  {
    question: 'How does matching work?',
    answer:
      'We weigh what matters for a lasting marriage: your values, family expectations, lifestyle, culture and faith, and the qualities you are looking for in a partner. Each profile in your feed carries a compatibility reading, so you can focus your time on people who genuinely align with you.',
  },
  {
    question: 'Can I involve a guardian or family member?',
    answer:
      'Yes. Many of our members include a parent or guardian in their search, and Pakiza is built to respect that. You can involve a trusted family member as you get to know someone, in keeping with your own traditions, and a guardian can observe a conversation without taking part.',
  },
  {
    question: 'What do Premium and Gold include?',
    answer:
      'Premium gives you a longer window to act on the people who like you, the ability to revisit a profile you passed, and more room to keep meaningful conversations open at once. Gold builds on Premium with deeper visibility into who has shown interest and broader reach, so serious intentions meet sooner.',
  },
  {
    question: 'How do you keep members safe, and how do I report someone?',
    answer:
      'Verification, human review and clear community standards keep Pakiza a respectful space. If someone makes you uncomfortable, open their profile or your conversation, choose Report, and tell us what happened. Our team reviews every report, and you can block anyone at any time.',
  },
  {
    question: 'Is Pakiza free to use?',
    answer:
      'Pakiza is free to download and to create your profile. Optional Premium and Gold memberships add features for those who want them, but you can begin your search at no cost.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'In the app, go to Settings, then Account, then Delete Account. Your profile is removed from discovery right away, and your personal data is permanently erased. If you would rather take a break, you can deactivate instead and return whenever you are ready.',
  },
];

export default function FAQ() {
  return (
    <>
      {/* Photographic page header */}
      <PageHero image={faqHeader} eyebrow="Help and FAQs" title="Questions, answered">
        <p className="page-hero-lead">
          Finding the person you will marry is a serious step, and you should never feel alone in
          it. Browse the answers below, and if you still need a hand we are only a message away.
        </p>
      </PageHero>

      {/* FAQ, quiet hairline list */}
      <section className="section section--alt">
        <div className="container container--narrow">
          <Reveal className="section-head center">
            <span className="eyebrow">Common questions</span>
            <h2>Good to know</h2>
          </Reveal>

          <div className="list">
            {FAQS.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 50}>
                <h3 style={{ marginBottom: 10 }}>{faq.question}</h3>
                <p className="muted" style={{ margin: 0 }}>
                  {faq.answer}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Still need help */}
      <section className="section">
        <div className="container container--narrow center">
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <span className="feature-icon">
                <MailIcon />
              </span>
            </div>
            <span className="eyebrow">Still need a hand?</span>
            <h2>We are here to help</h2>
            <p className="lead mx-auto">
              If your question is not answered here, send us a note and a real member of our team
              will reply. You can also reach us directly at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
            <div className="row wrap" style={{ justifyContent: 'center', marginTop: 8 }}>
              <Link to="/contact" className="btn btn--primary btn--lg">
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
