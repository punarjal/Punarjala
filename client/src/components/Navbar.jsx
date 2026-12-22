import { useEffect, useState } from "react";
import { COMPANY_INFO } from "../data/punarjalaData";
import logoImg from "../assets/logo1.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="top">
      <div className="container nav-container">
        <a href="#top" className="brand-logo" aria-label="Punarjala Home">
          <img
            src={logoImg}
            alt={`${COMPANY_INFO.shortName} — ${COMPANY_INFO.tagline}`}
            className="brand-logo-img"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <a href="#about" className="nav-link">About Us</a>
          <a href="#roadmap" className="nav-link">Our Elements</a>
          <a href="#solutions" className="nav-link">Our Solutions</a>
          <a href="#contact" className="btn btn-primary btn-sm">Contact Us</a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobileNav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-nav" id="mobileNav" hidden={!menuOpen}>
        <a href="#about" className="mobile-nav-link" onClick={closeMenu}>About Us</a>
        <a href="#roadmap" className="mobile-nav-link" onClick={closeMenu}>Our Elements</a>
        <a href="#solutions" className="mobile-nav-link" onClick={closeMenu}>Our Solutions</a>
        <a href="#contact" className="btn btn-primary mobile-nav-cta" onClick={closeMenu}>Contact Us</a>
      </div>
    </header>
  );
}
