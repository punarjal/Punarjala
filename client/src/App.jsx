import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import ElementsRoadmap from "./components/ElementsRoadmap";
import WaterSolutions from "./components/WaterSolutions";
import HeroCanvas2D from "./components/HeroCanvas2D";
import PartnerCta from "./components/PartnerCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }

    revealEls.forEach((el) => el.classList.add("is-visible"));
    return undefined;
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <ElementsRoadmap />
        <WaterSolutions />
        <PartnerCta />
        <div className="wave-divider-wrap" aria-hidden="true">
          <HeroCanvas2D className="section-wave-divider" />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
