import { COMPANY_INFO } from "../data/punarjalaData";
import heroDroplet from "../assets/punerjala.png";
import HeroCanvas2D from "./HeroCanvas2D";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 className="hero-title">
            Revive. Recharge. <span className="text-gradient">Secure.</span>
          </h1>

          <p className="hero-subtitle">
            Engineering water solutions that sustain communities and ecosystems.
            <br />
            Every Drop, A Better Tomorrow.
          </p>

          <div className="hero-actions">
            <a href="#solutions" className="btn btn-primary btn-lg">Explore Our Solutions</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="droplet-card">
            <img
              src={heroDroplet}
              alt="Punarjala paper-cut water droplet ecosystem illustration"
              className="hero-droplet-img"
            />
          </div>
        </div>
      </div>
      <HeroCanvas2D />
    </section>
  );
}
