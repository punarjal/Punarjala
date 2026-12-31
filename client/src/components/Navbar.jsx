import { useEffect, useState } from "react";
import { COMPANY_INFO } from "../data/punarjalaData";
import logoImg from "../assets/logo1.png";

export default function Navbar({ currentPath, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSectionLink = (e, hash) => {
    e.preventDefault();
    closeMenu();
    onNavigate("/", hash);
  };

  const handleCsrClick = (e) => {
    e.preventDefault();
    closeMenu();
    onNavigate("/csr-partnership");
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="top">
      <div className="container nav-container">
        <a
          href="/"
          className="brand-logo"
          aria-label="Punarjala Home"
          onClick={(e) => handleSectionLink(e, "#top")}
        >
          <img
            src={logoImg}
            alt={`${COMPANY_INFO.shortName} — ${COMPANY_INFO.tagline}`}
            className="brand-logo-img"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <a href="/#about" className="nav-link" onClick={(e) => handleSectionLink(e, "#about")}>
            About Us
          </a>
          <a href="/#roadmap" className="nav-link" onClick={(e) => handleSectionLink(e, "#roadmap")}>
            Our Roadmap
          </a>
          <a href="/#solutions" className="nav-link" onClick={(e) => handleSectionLink(e, "#solutions")}>
            Our Solutions
          </a>
          <a href="/#contact" className="nav-link" onClick={(e) => handleSectionLink(e, "#contact")}>
            Contact Us
          </a>
          <a
            href="/csr-partnership"
            className={`btn btn-primary btn-sm${currentPath === "/csr-partnership" ? " is-current" : ""}`}
            onClick={handleCsrClick}
          >
            CSR Partnership
          </a>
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
        <a href="/#about" className="mobile-nav-link" onClick={(e) => handleSectionLink(e, "#about")}>
          About Us
        </a>
        <a href="/#roadmap" className="mobile-nav-link" onClick={(e) => handleSectionLink(e, "#roadmap")}>
          Our Roadmap
        </a>
        <a href="/#solutions" className="mobile-nav-link" onClick={(e) => handleSectionLink(e, "#solutions")}>
          Our Solutions
        </a>
        <a href="/#contact" className="mobile-nav-link" onClick={(e) => handleSectionLink(e, "#contact")}>
          Contact Us
        </a>
        <a
          href="/csr-partnership"
          className="btn btn-primary mobile-nav-cta"
          onClick={handleCsrClick}
        >
          CSR Partnership
        </a>
      </div>
    </header>
  );
}
