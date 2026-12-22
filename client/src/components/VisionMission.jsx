export default function VisionMission() {
  return (
    <section className="section vision-mission-section" id="vision-mission">
      <div className="container">
        <div className="vm-grid">
          <article className="vm-card reveal">
            <div className="vm-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h2>Our Vision</h2>
            <p>
              To create a sustainable future in which the five fundamental elements of nature
              (Water, Earth, Fire, Air and Space) are protected and maintained in harmony. We begin
              with water, the foundation of life, and work towards environmental resilience for
              generations to come.
            </p>
          </article>

          <article className="vm-card reveal">
            <div className="vm-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h2>Our Mission</h2>
            <p>
              To conserve, rejuvenate, treat, recycle and responsibly manage water through practical
              engineering, innovation and community participation, while progressively extending our
              commitment to the other elements of nature.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
