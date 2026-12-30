import { COMPANY_INFO } from "../data/punarjalaData";
import logoImg from "../assets/logo1.png";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <span className="section-eyebrow">About Punarjala</span>
            <h2 className="section-title">Transforming Environmental Goals Into Measurable Action</h2>
            <p className="lead-paragraph">
              Punarjala brings together scientists, geologists, civil engineers, and community
              mobilizers to restore groundwater through practical, field-tested engineering.
            </p>
            <p className="lead-paragraph">
              We drive a sustainable future by safeguarding nature&rsquo;s five elements: water,
              earth, fire, air, and space.
            </p>
            <p className="lead-paragraph">
              Starting with water, we integrate practical engineering, innovation, and community
              engagement to transform environmental goals into measurable action through
              conservation, rejuvenation, treatment, and reuse.
            </p>
          </div>

          <div className="about-logo-card reveal">
            <img
              src={logoImg}
              alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.tagline}`}
              className="about-logo-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
