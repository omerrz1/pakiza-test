import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { Logo } from './Logo';

const links = [
  { to: '/about', label: 'About' },
  { to: '/mission', label: 'Our Mission' },
  { to: '/download', label: 'Download' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQs' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isHome = useLocation().pathname === '/';

  // The bar tracks scrolling on every route: it hides as you scroll down past
  // the fold and reveals the moment you scroll back up. On the home hero it also
  // floats transparently over the photo and turns solid once you scroll past it.
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(isHome ? y > 40 : false);

      if (y <= 80) {
        // Always visible at the very top.
        setHidden(false);
      } else if (y > lastScrollY + 4) {
        // Scrolling down, past the threshold: hide.
        setHidden(true);
      } else if (y < lastScrollY - 4) {
        // Scrolling up: reveal.
        setHidden(false);
      }
      lastScrollY = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Never hide while the mobile drawer is open.
  const isHidden = hidden && !open;
  const transparent = isHome && !scrolled && !open;
  const navClass = `nav${isHome ? ' nav--home' : ''}${transparent ? ' nav--transparent' : ''}${
    isHidden ? ' nav--hidden' : ''
  }`;

  return (
    <header className={navClass}>
      <div className="container nav-inner">
        <Link to="/" aria-label="Pakiza home" className="nav-logo" onClick={() => setOpen(false)}>
          <Logo size={24} light={transparent} />
        </Link>

        <nav className="nav-links hide-mobile">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-drawer">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-drawer-link" onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
