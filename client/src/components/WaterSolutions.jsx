import { WATER_SOLUTIONS } from "../data/punarjalaData";

function SolutionIcon({ id }) {
  switch (id) {
    case "conservation":
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 5.5C24 5.5 16.5 14 16.5 19.5a7.5 7.5 0 0 0 15 0C31.5 14 24 5.5 24 5.5Z" />
          <path d="M20.5 20.5a3.8 3.8 0 0 0 3.8 3.8" />
          <path d="M8.5 20.5v10.5l5 5v4.5h6v-5l-4-4v-7a2 2 0 0 0-3.5-1.4" />
          <path d="M8.5 20.5a2 2 0 0 1 3.5 1.3v6" />
          <path d="M39.5 20.5v10.5l-5 5v4.5h-6v-5l4-4v-7a2 2 0 0 1 3.5-1.4" />
          <path d="M39.5 20.5a2 2 0 0 0-3.5 1.3v6" />
        </svg>
      );
    case "rejuvenation":
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 14C24 14 18 21 18 25.2a6 6 0 0 0 12 0C30 21 24 14 24 14Z" />
          <path d="M21.2 26a3 3 0 0 0 2.8 2.8" />
          <path d="M9.5 27.5A15.5 15.5 0 0 1 37.5 15" />
          <path d="M33.5 15.5h4.5V11" />
          <path d="M38.5 20.5A15.5 15.5 0 0 1 10.5 33" />
          <path d="M14.5 32.5H10V37" />
        </svg>
      );
    case "treatment":
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 9h5.5v21H7z" />
          <path d="M12.5 16h7.5v5.5h-7.5" />
          <path d="M20 17.5c3.8 0 5.8 3.5 5.8 10.5" />
          <path d="M20 20.5c2.2 0 3.2 2.2 3.2 7.5" />
          <path d="M12.5 30.5c2.3-1.4 4.4 1.4 6.7 0s4.4 1.4 6.7 0 4.4 1.4 6.7 0 4.4 1.4 6.4 0" />
          <path d="M12.5 35c2.3-1.4 4.4 1.4 6.7 0s4.4 1.4 6.7 0 4.4 1.4 6.7 0 4.4 1.4 6.4 0" />
          <path d="M12.5 30.5v8H39v-8" />
          <path d="M32.5 10.5c0 0-2.2 2.4-2.2 3.7a2.2 2.2 0 0 0 4.4 0c0-1.3-2.2-3.7-2.2-3.7Z" />
          <path d="M27.2 15.5a6.2 6.2 0 0 1 9.8-3.8" />
          <path d="M37.8 12.2a6.2 6.2 0 0 1-9.8 4.2" />
        </svg>
      );
    case "rainwater":
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 19.5h18.5a4.5 4.5 0 0 0 .8-8.9A6.8 6.8 0 0 0 20 8.8a5.2 5.2 0 0 0-6 10.7Z" />
          <path d="M17.5 22.5l-1.2 2.2M22.5 22.5l-1.2 2.2M27.5 22.5l-1.2 2.2M31.5 22.5l-1.2 2.2" />
          <path d="M19.5 26.2l-1.2 2.2M24.5 26.2l-1.2 2.2M29.5 26.2l-1.2 2.2" />
          <path d="M11.5 29v10.5a2 2 0 0 0 2 2h19a2 2 0 0 0 2-2V29" />
          <path d="M11.5 34c2.6-1.3 4.8 1.3 7.4 0s4.8 1.3 7.4 0 4.8 1.3 8.2 0" />
          <path d="M34.5 35.5h4.5v2.5" />
        </svg>
      );
    case "drainage":
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 9.5h35M6.5 13.5h35" />
          <path d="M11 9.5v4M24 9.5v4M37 9.5v4" />
          <circle cx="16" cy="22.5" r="6" />
          <path d="M13 22.5a3 3 0 0 1 6 0v6.5h-6v-6.5Z" />
          <circle cx="32" cy="22.5" r="6" />
          <path d="M29 22.5a3 3 0 0 1 6 0v6.5h-6v-6.5Z" />
          <path d="M6.5 32.5c2.8-1.5 5.4 1.5 8.2 0s5.4 1.5 8.2 0 5.4 1.5 8.2 0 5.4 1.5 10.4 0" />
          <path d="M6.5 36.8c2.8-1.5 5.4 1.5 8.2 0s5.4 1.5 8.2 0 5.4 1.5 8.2 0 5.4 1.5 10.4 0" />
          <path d="M6.5 41c2.8-1.5 5.4 1.5 8.2 0s5.4 1.5 8.2 0 5.4 1.5 8.2 0 5.4 1.5 10.4 0" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="19.5" cy="16.5" r="3" />
          <circle cx="19.5" cy="16.5" r="6" strokeDasharray="3.2 2.2" />
          <path d="M25.5 16.5h5M28 11.5v10M28 11.5h5M28 21.5h5" />
          <circle cx="35.5" cy="11.5" r="2.2" />
          <circle cx="35.5" cy="16.5" r="2.2" />
          <circle cx="35.5" cy="21.5" r="2.2" />
          <path d="M7 29.5h4.5v10H7z" />
          <path d="M11.5 31h7.5l3.2 2.5h5a2 2 0 0 1 0 4H20" />
          <path d="M11.5 37.5h13l11.5-4.8a2 2 0 0 1 1.4 3.7l-12 5.1h-13.9" />
        </svg>
      );
  }
}

export default function WaterSolutions() {
  return (
    <section className="section solutions-section" id="solutions">
      <div className="container">
        <div className="why-water-banner reveal">
          <div className="why-water-copy">
            <span className="section-eyebrow light">Why Water First?</span>
            <h2 className="section-title light">Stewardship Beyond Treatment</h2>
            <p>
              Water sustains people, agriculture, industry and ecosystems. Protecting it takes more
              than treatment: it calls for conservation, recovery, responsible use and long-term
              stewardship.
            </p>
          </div>
        </div>

        <div className="section-header centered reveal">
          <span className="section-eyebrow">What We Deliver</span>
          <h2 className="section-title">Our Water-focused Solutions</h2>
        </div>

        <div className="solutions-grid">
          {WATER_SOLUTIONS.map((sol) => (
            <article key={sol.id} className="solution-card reveal">
              <div className="solution-icon" aria-hidden="true">
                <SolutionIcon id={sol.id} />
              </div>
              <h3>{sol.title}</h3>
              <p>{sol.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
