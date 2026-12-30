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

function BannerIcon({ name }) {
  switch (name) {
    case "soil":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10h18M3 14h18M5 18h14" />
          <path d="M12 3v7M9 7l3-4 3 4" />
        </svg>
      );
    case "lost-rain":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13a4 4 0 0 1 .9-7.9 5.5 5.5 0 0 1 10.6 1.5A3.5 3.5 0 0 1 17.5 13H7z" />
          <path d="M8 16l-1 3M12 16l-1 4M16 16l-1 3" />
          <path d="M18 19l3 2M21 19l-3 2" />
        </svg>
      );
    case "falling-table":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7l6 6 4-4 8 8" />
          <path d="M17 17h4v-4" />
          <path d="M3 20h18" />
        </svg>
      );
    case "percolation":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3s5 5.2 5 8.8a5 5 0 0 1-10 0C7 8.2 12 3 12 3z" />
          <path d="M5 20h14M8 17l4 3 4-3" />
        </svg>
      );
    case "aquifer":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
          <path d="M4 12l8 4.5 8-4.5" />
          <path d="M4 16.5l8 4.5 8-4.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21V9" />
          <path d="M12 13c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6z" />
          <path d="M12 11c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
          <path d="M5 21h14" />
        </svg>
      );
  }
}

const PROBLEM_POINTS = [
  {
    id: "soil",
    title: "Hardened soil",
    text: "Earlier, earthworms burrowed up to 30 feet deep and microorganisms kept soil porous, while native trees like Jamun acted as natural check dams. Today, chemical farming and urban concrete have sealed the earth.",
  },
  {
    id: "lost-rain",
    title: "Lost Rainwater",
    text: "In standard soil, only 6%–6.5% of rainwater percolates (and just 4.5% in black cotton soil). Out of 40 lakh litres of rain that falls on a single acre, barely 2.4 lakh litres seep in. The rest runs off or evaporates between erratic dry spells.",
  },
  {
    id: "falling-table",
    title: "Falling Water Tables",
    text: "Groundwater drops by roughly 10 to 30 metres every year. Regions like Kolar, which once struck water at 50–60 feet, now drill past 2,200 feet.",
  },
];

const SOLUTION_POINTS = [
  {
    id: "percolation",
    title: "5,000 litres per hour",
    text: "Validated across thousands of installations, a single pit percolates about 5,000 litres of rainwater every hour it rains.",
  },
  {
    id: "aquifer",
    title: "10 lakh+ extra litres per acre",
    text: "With an average 90–100 hours of seasonal rainfall, an acre captures roughly 10 lakh additional litres of groundwater each year, compounding year after year.",
  },
  {
    id: "crops",
    title: "Healthier farms, lower costs",
    text: "Higher soil moisture lets farmers grow 2 to 3 crops a year. Within 5 years (approximately), shallow open wells replenish naturally, reducing dependence on ₹8–10 lakh deep borewells and heavy electricity bills.",
  },
];

export default function WaterSolutions() {
  return (
    <section className="section solutions-section" id="solutions">
      <div className="container">
        <div className="why-water-banner reveal">
          <div className="banner-block">
            <div className="why-water-copy">
              <span className="section-eyebrow light">The Problem</span>
              <h2 className="section-title light">Why Our Groundwater Is Disappearing</h2>
              <p>
                Most of us assume water will always come from a borewell, a canal, or municipal
                supply. Those sources are finite. Rain is the only reliable water source we get
                every year, yet almost none of it reaches the ground anymore.
              </p>
            </div>

            <div className="banner-cards-grid">
              {PROBLEM_POINTS.map((item) => (
                <article key={item.id} className="banner-mini-card">
                  <div className="banner-mini-icon" aria-hidden="true">
                    <BannerIcon name={item.id} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <hr className="banner-divider" />

          <div className="banner-block">
            <div className="why-water-copy">
              <span className="section-eyebrow light">Our Solution</span>
              <h2 className="section-title light">The Jala Sanjeevini Pit</h2>
              <p>
                We don&rsquo;t guess where water goes; we map it! By studying local topography, land
                slopes, and underground aquifers, Punarjala designs and builds Jala Sanjeevini Pits
                tailored to each plot of land.
              </p>
            </div>

            <div className="banner-cards-grid">
              {SOLUTION_POINTS.map((item) => (
                <article key={item.id} className="banner-mini-card">
                  <div className="banner-mini-icon" aria-hidden="true">
                    <BannerIcon name={item.id} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="section-header centered reveal">
          <span className="section-eyebrow">What We Deliver</span>
          <h2 className="section-title">Our Water-focused Solutions</h2>
          <p className="section-subtitle">
            Groundwater stress isn&rsquo;t limited to farmlands. At Punarjala, we work with
            apartments, communities, commercial industries, and institutions as well.
          </p>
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
