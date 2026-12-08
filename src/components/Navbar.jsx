import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/profile';

export function Navbar({ onResumeClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 130;
      for (let i = navLinks.length - 1; i >= 0; i -= 1) {
        const target = document.querySelector(navLinks[i].href);
        if (target && target.offsetTop <= scrollPos) {
          setActiveId(navLinks[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#home" className="brand-logo" aria-label={profile.name}>
            <span className="brand-mark">{profile.initials}</span>
            <span>Aprajita</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${activeId === link.href ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onResumeClick}
            >
              <Download size={16} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginTop: '0.5rem', justifyContent: 'center' }}
            onClick={() => {
              setMenuOpen(false);
              onResumeClick();
            }}
          >
            <Download size={16} />
            <span>Download Resume</span>
          </button>
        </nav>
      )}
    </>
  );
}

