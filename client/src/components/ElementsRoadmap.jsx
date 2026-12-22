import { ELEMENTS_ROADMAP } from "../data/punarjalaData";

function ElementIcon({ id }) {
  switch (id) {
    case "water":
      return (
        <svg viewBox="0 0 36 36" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 4.5C18 4.5 8.5 15.2 8.5 22a9.5 9.5 0 0 0 19 0C27.5 15.2 18 4.5 18 4.5Z" />
          <path d="M13 24.5a5.5 5.5 0 0 0 9.2 1.8" />
        </svg>
      );
    case "earth":
      return (
        <svg viewBox="0 0 36 36" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="12.5" />
          <path d="M9.5 9.5c2 1.2 3.2 2.4 2.4 4.2-.6 1.3-2.4 1.6-2.4 3.2 0 1.4 1.8 1.8 2.6 3 .7 1.1.2 3.4 1.4 4.8 1 1.2 2.5 1.8 2.2 3.8" />
          <path d="M23.5 7c-1.5 1.3-3.2 2.3-2.8 4.2.4 1.8 2.3 2 3.8 1.3 1.4-.6 3-.3 4.2.8" />
          <path d="M29.8 18.5c-2.2-.8-4.5-.2-5.4 1.4-.9 1.6.2 3.2-.6 4.8-.6 1.2-1.8 2-2.6 3.5" />
        </svg>
      );
    case "fire":
      return (
        <svg viewBox="0 0 36 36" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.6 4.5c2.2 4.6 8.4 8.2 8.4 15.2a9 9 0 1 1-18 0c0-3.6 1.7-6.6 3.6-8.8.4 2.1 1.7 3.2 3 3.2.2-3.5 1.2-6.5 3-9.6Z" />
          <path d="M18 28.7a4.2 4.2 0 0 0 4.2-4.2c0-2.5-2-4.4-3.6-6.2-1.6 1.8-3.6 3.7-3.6 6.2a4.2 4.2 0 0 0 3 4.2Z" />
        </svg>
      );
    case "air":
      return (
        <svg viewBox="0 0 36 36" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 19.5c3.5-2.8 7.5-3.2 11.5-2.6 2.8.4 5.2-.6 6.2-2.5" />
          <path d="M7.5 22.8c4-2.2 8.5-2.4 13-1.4 3 .7 5.2 2.4 4.2 4.8-.8 1.8-3.2 2-4.2.5-.6-.9-.2-2 .7-2.4" />
          <path d="M9.5 25.8c3.2-1.3 6.5-1.2 9.5-.2" />
          <path d="M19.5 11.8c1.8-2.8 5.2-4 7.8-2.8-.6 2.8-3.5 4.8-7.8 2.8Z" />
          <path d="M18.2 12.6c2.2-1.2 4.8-2 7.2-2.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Central 8-point starburst */}
          <path d="M15 12v8M11 16h8M12.2 13.2l5.6 5.6M17.8 13.2l-5.6 5.6" />
          {/* Top-right 6-point sparkle */}
          <path d="M25.5 10.5v5M23 13h5M23.7 11.2l3.6 3.6M27.3 11.2l-3.6 3.6" />
          {/* Bottom 4-point sparkle */}
          <path d="M20 22.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
          {/* Tiny star circles */}
          <circle cx="9.5" cy="10.5" r="1.1" />
          <circle cx="27" cy="21" r="1.3" />
          <circle cx="10.5" cy="25.5" r="1.2" />
          <circle cx="20.5" cy="9" r="0.9" />
        </svg>
      );
  }
}

export default function ElementsRoadmap() {
  return (
    <section className="section roadmap-section" id="roadmap">
      <div className="container">
        <div className="section-header centered reveal">
          <h2 className="section-title">Our 5 Elements Roadmap</h2>
        </div>

        <div className="roadmap-track-wrapper reveal">
          <div className="roadmap-road" aria-hidden="true" />
          <div className="roadmap-row">
            {ELEMENTS_ROADMAP.map((item) => (
              <article key={item.id} className="roadmap-step">
                <div className={`element-badge ${item.badgeClass}`} aria-hidden="true">
                  <ElementIcon id={item.id} />
                </div>
                <h3 className="roadmap-step-title">{item.title}</h3>
                <p className="roadmap-step-desc">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
