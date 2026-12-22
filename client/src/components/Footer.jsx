import { COMPANY_INFO } from "../data/punarjalaData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,42 C320,105 620,0 960,55 C1200,94 1340,35 1440,58 L1440,120 L0,120 Z" fill="#246BC4" />
          <path d="M0,70 C360,118 720,24 1060,78 C1260,108 1360,64 1440,80 L1440,120 L0,120 Z" fill="#162E7A" />
        </svg>
      </div>
      <div className="footer-body">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="footer-motto">{COMPANY_INFO.motto}</div>
            <p className="footer-company">{COMPANY_INFO.name}</p>
            <p className="footer-address">{COMPANY_INFO.address}</p>
          </div>
          <div className="footer-links">
            <a href={`tel:${COMPANY_INFO.phones[0].raw}`}>{COMPANY_INFO.phones[0].short}</a>
            <span aria-hidden="true">/</span>
            <a href={`tel:${COMPANY_INFO.phones[1].raw}`}>{COMPANY_INFO.phones[1].short}</a>
            <span aria-hidden="true">/</span>
            <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>{COMPANY_INFO.domain}</p>
        </div>
      </div>
    </footer>
  );
}
