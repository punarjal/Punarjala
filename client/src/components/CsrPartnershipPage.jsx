import HeroCanvas2D from "./HeroCanvas2D";

const CSR_METRICS = [
  {
    id: "coverage",
    label: "Coverage Area",
    value: "10 Panchayats",
    detail: "Kolar / Malur region",
  },
  {
    id: "farmland",
    label: "Farmland Restored",
    value: "10,000+ Acres",
    detail: "Minimum 10,000 acres",
  },
  {
    id: "pits",
    label: "Infrastructure",
    value: "20,000 Pits",
    detail: "Jala Sanjeevini Pits",
  },
  {
    id: "monitoring",
    label: "Monitoring",
    value: "IoT & Geomorphology",
    detail: "IoT soil-moisture tracking & geomorphology studies",
  },
];

const SPONSORSHIP_TIERS = [
  {
    title: "Full Panchayat Sponsorship",
    description: "Fund 2,000 Jala Sanjeevini Pits across an entire Panchayat.",
  },
  {
    title: "Half-Panchayat Sponsorship",
    description: "Fund 500 farmers in your selected cluster.",
  },
  {
    title: "Starter Cluster",
    description: "Fund 100 farmers and scale up as impact is verified.",
  },
];

const PARTNER_DELIVERABLES = [
  {
    id: "geo",
    title: "Geo-Tagged Documentation",
    description: "Exact latitude and longitude (Lat-Long) coordinates for every pit constructed.",
  },
  {
    id: "records",
    title: "Verified Beneficiary Records",
    description: "Complete farmer lists, contact numbers, and site photographs.",
  },
  {
    id: "impact",
    title: "2–3-Year Impact Studies",
    description: "Multi-year follow-up reports tracking groundwater and soil moisture outcomes.",
  },
  {
    id: "carbon",
    title: "Carbon Credit Certification",
    description:
      "Assistance with carbon credit certification registered in your company’s name (where applicable).",
  },
];

function MetricIcon({ id }) {
  switch (id) {
    case "coverage":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "farmland":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21V9" />
          <path d="M12 13c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6z" />
          <path d="M12 11c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
          <path d="M5 21h14" />
        </svg>
      );
    case "pits":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3s5 5.2 5 8.8a5 5 0 0 1-10 0C7 8.2 12 3 12 3z" />
          <path d="M5 20h14" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      );
  }
}

function DeliverableIcon({ id }) {
  switch (id) {
    case "geo":
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "records":
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case "impact":
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 4 3 5-7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="5" />
          <path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5" />
        </svg>
      );
  }
}

export default function CsrPartnershipPage({ onNavigateHome }) {
  const handleContactClick = (e) => {
    e.preventDefault();
    onNavigateHome("#contact");
  };

  return (
    <div className="csr-page">
      {/* CSR Hero */}
      <section className="csr-hero">
        <div className="container csr-hero-inner">
          <span className="section-eyebrow">Corporate Social Responsibility</span>
          <h1 className="csr-hero-title">Turn CSR Into Measurable Groundwater Restoration</h1>
          <p className="csr-hero-subtitle">
            Partner with Punarjala to build field-tested Jala Sanjeevini Pits
          </p>
          <div className="csr-hero-actions">
            <a href="#csr-sponsorships" className="btn btn-primary btn-lg">
              Partner With Us
            </a>
            <a href="#csr-model" className="btn btn-outline btn-lg">
              View Our CSR Model
            </a>
          </div>
        </div>
        <HeroCanvas2D className="hero-canvas-2d" />
      </section>

      {/* The Challenge */}
      <section className="section csr-challenge-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">The Challenge</span>
            <h2 className="section-title">A 30-Year Groundwater Collapse</h2>
            <p className="section-subtitle">
              In Karnataka&rsquo;s Kolar and Chikkaballapur districts, major vegetable-growing hubs,
              borewell depths tell an urgent story:
            </p>
          </div>

          <div className="csr-compare-panel">
            <div className="csr-compare-col">
              <span className="csr-compare-tag">Then (30–40 years ago)</span>
              <h3>Water at 60–70 feet.</h3>
            </div>
            <div className="csr-compare-line" aria-hidden="true" />
            <div className="csr-compare-col">
              <span className="csr-compare-tag">Today (Kolar &amp; Malur)</span>
              <h3>Water at 2,200–2,500 feet.</h3>
            </div>
          </div>

          <p className="csr-challenge-note">
            With vegetable farmers depending almost entirely on borewells and rainfall becoming
            increasingly erratic, restoring groundwater is essential to sustaining rural
            livelihoods and local food supply.
          </p>
        </div>
      </section>

      {/* Flagship CSR Model */}
      <section className="section csr-model-section" id="csr-model">
        <div className="container">
          <div className="why-water-banner csr-model-banner">
            <div className="section-header centered">
              <span className="section-eyebrow light">Our Flagship CSR Model</span>
              <h2 className="section-title light">The Malur 10-Panchayat Initiative</h2>
              <p className="csr-model-subtitle">
                Punarjala is building a replicable, science-backed groundwater restoration model
                designed to prove what works and scale it across India.
              </p>
            </div>

            <div className="csr-metrics-grid">
              {CSR_METRICS.map((m) => (
                <article key={m.label} className="banner-mini-card csr-metric-card">
                  <div className="banner-mini-icon" aria-hidden="true">
                    <MetricIcon id={m.id} />
                  </div>
                  <span className="csr-metric-label">{m.label}</span>
                  <strong className="csr-metric-value">{m.value}</strong>
                  <p className="csr-metric-detail">{m.detail}</p>
                </article>
              ))}
            </div>

            <div className="csr-science-callout">
              <p>
                Our team of scientists, geologists, hydrogeologists, and former government
                specialists doesn&rsquo;t just build pits; we measure soil moisture gains and
                evaluate how many additional months of crop cultivation the restored water supports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flexible CSR Sponsorships */}
      <section className="section csr-sponsorship-section" id="csr-sponsorships">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Scale Your Impact</span>
            <h2 className="section-title">Flexible CSR Sponsorships</h2>
            <p className="section-subtitle">
              Your contribution can be scaled to fit any CSR budget
            </p>
          </div>

          <div className="csr-tiers-grid">
            {SPONSORSHIP_TIERS.map((tier) => (
              <article key={tier.title} className="csr-tier-card">
                <h3>{tier.title}</h3>
                <p>{tier.description}</p>
              </article>
            ))}
          </div>

          <div className="csr-geo-note">
            <strong>Prefer a different geography?</strong> Beyond our flagship Malur model,
            Punarjala executes CSR projects in any village or district across Karnataka or India
            aligned with your company&rsquo;s priorities.
          </div>
        </div>
      </section>

      {/* What Corporate Partners Receive */}
      <section className="section csr-deliverables-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Transparency &amp; Reporting</span>
            <h2 className="section-title">What Corporate Partners Receive</h2>
            <p className="section-subtitle">
              Every CSR project is built for transparency, reporting, and long-term value
            </p>
          </div>

          <div className="csr-deliverables-grid">
            {PARTNER_DELIVERABLES.map((item) => (
              <article key={item.id} className="csr-deliverable-card">
                <div className="solution-icon" aria-hidden="true">
                  <DeliverableIcon id={item.id} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="csr-bottom-cta">
            <h2>
              Join us in creating a model strong enough for governments to adopt and communities to
              rely on.
            </h2>
            <a href="/#contact" className="btn btn-primary btn-lg" onClick={handleContactClick}>
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
