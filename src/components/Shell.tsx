import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contactPage, pages } from '../content/siteMap';
import { usePreference } from '../hooks/usePreference';
import { Tag } from './Tag';

/* Page frame: a floating rounded header (white pill), the page, a navy footer, and the "Draft" badge.
   No entrance or scroll-reveal motion anywhere in Layout 2 at this stage; hover effects only. */

/* Virtual Staffing logo (draft, 3 December 2026, revision G8), the same as Layout 1's: a bold name with
   a halo of connected nodes over the S, and the family's "Making Life Easier" line, like the Virtual
   Office Angels, Virtual Financial Support and Virtual Loans Assistant logos. */
export function Mark({ tagline = true }: { tagline?: boolean }) {
  return (
    <span className="wordmark">
      <span className="wordmark__name">
        Virtual{' '}
        <span className="wordmark__s">
          S
          <svg className="wordmark__halo" viewBox="0 0 40 16" aria-hidden="true">
            <defs>
              <linearGradient id="vs-halo" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ffb347" />
                <stop offset="1" stopColor="#f07b1d" />
              </linearGradient>
            </defs>
            <ellipse cx="20" cy="8" rx="17" ry="5.2" fill="none" stroke="url(#vs-halo)" strokeWidth="2.2" />
            <circle cx="3.6" cy="9.4" r="2" fill="#f07b1d" />
            <circle cx="20" cy="2.8" r="2" fill="#ffb347" />
            <circle cx="36.4" cy="6.6" r="2" fill="#f07b1d" />
          </svg>
        </span>
        taffing
      </span>
      {tagline ? <span className="wordmark__tag">Making Life Easier</span> : null}
    </span>
  );
}

function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = usePreference<'light' | 'dark'>('theme', 'vs2-theme');

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`top${open ? ' is-open' : ''}`}>
      <div className="top__bar">
        <Link to="/" className="top__brand" aria-label="Virtual Staffing home">
          <Mark />
        </Link>
        <nav className="top__nav" aria-label="Main">
          {pages.map((page) => (
            <NavLink key={page.path} to={page.path} className="top__link">
              {page.label}
            </NavLink>
          ))}
        </nav>
        <div className="top__tools">
          <button
            type="button"
            className="chip-btn chip-btn--icon"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>
          <Link to={contactPage.path} className="btn btn--hot top__cta">
            {contactPage.label}
          </Link>
          <button type="button" className="chip-btn chip-btn--icon top__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      <nav id="menu" className="top__drawer" hidden={!open} aria-label="Menu">
        {[...pages, contactPage].map((page) => (
          <NavLink key={page.path} to={page.path} className="top__drawer-link">
            {page.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot bp">
      <Tag id="F" name="Footer" note="Links, contact, legal" />
      <div className="wrap foot__grid">
        <div>
          <Mark />
          <p className="ph foot__line">Short company line, one sentence.</p>
          <Link to={contactPage.path} className="btn btn--hot">
            {contactPage.label}
          </Link>
        </div>
        <div>
          <p className="kicker">Pages</p>
          <ul>
            {pages.map((page) => (
              <li key={page.path}>
                <Link to={page.path}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="kicker">Contact</p>
          <ul>
            <li className="ph">Email address</li>
            <li className="ph">Phone number</li>
            <li className="ph">Office address</li>
          </ul>
        </div>
        <div>
          <p className="kicker">Follow</p>
          <ul>
            {['LinkedIn', 'Facebook', 'YouTube', 'Instagram'].map((s) => (
              <li key={s} className="ph">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap foot__base mono">
        <span>© {new Date().getFullYear()} Virtual Staffing · placeholder legal line</span>
        <span>Privacy Policy · Terms of Use</span>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <div className="draft mono" aria-hidden="true">
        Layout 2 · Draft · work in progress
      </div>
    </>
  );
}
