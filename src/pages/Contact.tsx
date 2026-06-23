import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

import { ChatIcon, ClockIcon, ShieldIcon } from '../components/Icons';
import { PageHero } from '../components/PageHero';
import contactHeader from '../assets/contact.jpg';
import { SUPPORT_EMAIL } from '../config';
import { publicApi } from '../api/public';
import { apiError } from '../api/client';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus('error');
      setError('Please fill in every field so we can help you properly.');
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setStatus('error');
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    try {
      await publicApi.submitTicket({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
        kind: 'contact',
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(apiError(err));
    }
  }

  const submitting = status === 'submitting';

  return (
    <>
      {/* Photographic page header */}
      <PageHero image={contactHeader} eyebrow="Contact" title="We are here to help">
        <p className="page-hero-lead">
          A question about Pakiza, a hand with your account, or simply a story to share. A real
          member of our team will read your message and reply.
        </p>
      </PageHero>

      {/* Body */}
      <section className="section">
        <div className="container">
          <div
            className="grid"
            style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)', alignItems: 'start' }}
          >
            {/* Left: contact details */}
            <div className="stack-lg">
              <div className="stack">
                <span className="eyebrow">Reach us directly</span>
                <h2 style={{ margin: 0 }}>Get in touch</h2>
                <p className="muted" style={{ margin: 0 }}>
                  Prefer email? Write to us at any time and a real member of our team will reply.
                </p>
              </div>

              <div className="list">
                <div className="stack" style={{ gap: 4 }}>
                  <span className="eyebrow" style={{ marginBottom: 6 }}>
                    Email
                  </span>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    style={{ color: 'var(--burgundy)', fontWeight: 600, fontSize: '1.1rem' }}
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>
                <div className="stack" style={{ gap: 4 }}>
                  <span className="eyebrow" style={{ marginBottom: 6 }}>
                    Response times
                  </span>
                  <p className="muted" style={{ margin: 0 }}>
                    We answer most messages within one working day. During busy periods it may take
                    a little longer, and we appreciate your patience.
                  </p>
                </div>
                <div className="stack" style={{ gap: 4 }}>
                  <span className="eyebrow" style={{ marginBottom: 6 }}>
                    Account help
                  </span>
                  <p className="muted" style={{ margin: 0 }}>
                    For account questions, verification, or anything that needs a quick answer, our
                    FAQs have answers to the most common questions.
                  </p>
                  <div className="row" style={{ marginTop: 8 }}>
                    <Link to="/faq" className="btn btn--outline">
                      Visit FAQs
                    </Link>
                  </div>
                </div>
              </div>

              <div className="reassure">
                <div className="reassure-row">
                  <span className="reassure-ic">
                    <ChatIcon />
                  </span>
                  <span>
                    <span className="reassure-t">A real person replies</span>
                    <span className="reassure-s">
                      Every message is read and answered by a member of our team, never a bot.
                    </span>
                  </span>
                </div>
                <div className="reassure-row">
                  <span className="reassure-ic">
                    <ClockIcon />
                  </span>
                  <span>
                    <span className="reassure-t">Usually within a day</span>
                    <span className="reassure-s">
                      We aim to reply to most messages within one working day.
                    </span>
                  </span>
                </div>
                <div className="reassure-row">
                  <span className="reassure-ic">
                    <ShieldIcon />
                  </span>
                  <span>
                    <span className="reassure-t">Handled in confidence</span>
                    <span className="reassure-s">
                      We use your email only to reply to you, and we hold it with care.
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right: contact form */}
            <div className="card">
              {status === 'success' ? (
                <div className="stack center" role="status" aria-live="polite">
                  <span className="eyebrow">Message sent</span>
                  <h2 style={{ margin: 0 }}>Thank you, we will be in touch</h2>
                  <p className="muted" style={{ margin: 0 }}>
                    Your message has reached our team and we will reply to{' '}
                    <strong style={{ color: 'var(--ink)' }}>{email.trim()}</strong> as soon as we
                    can. In the meantime, you are welcome to browse our FAQs.
                  </p>
                  <div className="row" style={{ justifyContent: 'center', marginTop: 8 }}>
                    <Link to="/faq" className="btn btn--outline">
                      Browse FAQs
                    </Link>
                  </div>
                </div>
              ) : (
                <form className="stack" onSubmit={onSubmit} noValidate>
                  <div className="stack" style={{ gap: 4 }}>
                    <h2 style={{ margin: 0 }}>Send us a message</h2>
                    <p className="muted" style={{ margin: 0 }}>
                      Fill in the form below and we will get back to you by email.
                    </p>
                  </div>

                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      className="input"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>

                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="contact-email">Email address</label>
                    <input
                      id="contact-email"
                      className="input"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>

                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      className="input"
                      type="text"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>

                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      className="textarea"
                      name="message"
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>

                  {status === 'error' && error ? (
                    <p
                      role="alert"
                      style={{ color: 'var(--danger)', margin: 0, fontSize: '0.92rem' }}
                    >
                      {error}
                    </p>
                  ) : null}

                  <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send message'}
                  </button>

                  <p className="muted center" style={{ margin: 0, fontSize: '0.82rem' }}>
                    By sending this message you agree that we may use your email to reply to you.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
