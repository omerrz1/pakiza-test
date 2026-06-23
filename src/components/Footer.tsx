import { Link } from 'react-router-dom';

import { SUPPORT_EMAIL } from '../config';
import { Logo } from './Logo';
import { StoreBadges } from './StoreBadges';

export function Footer() {
  const year = 2026;
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo size={24} />
          <p className="footer-blurb">
            A considered platform for people serious about marriage. Guided by your values, family
            and culture, and built with intention.
          </p>
          <StoreBadges height={46} className="footer-badges" />
        </div>

        <nav className="footer-cols">
          <FooterCol title="Platform">
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/mission">Our mission</FooterLink>
            <FooterLink to="/download">Download</FooterLink>
          </FooterCol>

          <FooterCol title="Help">
            <FooterLink to="/faq">FAQs</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </FooterCol>

          <FooterCol title="Legal">
            <FooterLink to="/privacy">Privacy policy</FooterLink>
            <FooterLink to="/terms">Terms of service</FooterLink>
            <FooterLink to="/cookies">Cookie policy</FooterLink>
            <FooterLink to="/community">Community guidelines</FooterLink>
          </FooterCol>
        </nav>
      </div>

      <div className="container footer-bar">
        <span>© {year} Pakiza. All rights reserved.</span>
        <span className="footer-motto">Where love finds purpose</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link to={to}>{children}</Link>;
}
