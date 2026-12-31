export default function PartnerCta({ onOpenCsr }) {
  return (
    <section className="section partner-section" id="partner">
      <div className="container">
        <div className="section-header centered reveal">
          <span className="section-eyebrow">Collaborate</span>
          <h2 className="section-title">Partner With Us</h2>
        </div>

        <div className="partner-grid">
          <article className="partner-card reveal">
            <div className="partner-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                <path d="M9 11h2M13 11h2M9 15h2M13 15h2" />
              </svg>
            </div>
            <h3>For Landowners &amp; Enterprises</h3>
            <p>
              End-to-end scientific recharge executed at well below standard commercial rates, driven
              by our commitment to water security.
            </p>
            <a href="#contact" className="btn btn-primary btn-sm">
              Contact Us
            </a>
          </article>

          <article className="partner-card reveal">
            <div className="partner-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-6.5-4.3-8.5-8.4A5 5 0 0 1 12 6.8a5 5 0 0 1 8.5 5.8C18.5 16.7 12 21 12 21z" />
              </svg>
            </div>
            <h3>For CSR Partnership</h3>
            <p>
              Partner with us to fund free Jala Sanjeevini Pits for farmers and turn your CSR budgets
              into measurable, permanent groundwater restoration.
            </p>
            <a
              href="/csr-partnership"
              className="btn btn-primary btn-sm"
              onClick={(e) => {
                if (onOpenCsr) {
                  e.preventDefault();
                  onOpenCsr();
                }
              }}
            >
              Explore More
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
