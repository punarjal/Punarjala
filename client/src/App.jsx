import { useCallback, useEffect, useState } from "react";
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
import CsrPartnershipPage from "./components/CsrPartnershipPage";

const normalizePath = (pathname) => (pathname === "/csr-partnership" ? "/csr-partnership" : "/");

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));

  const navigate = useCallback((path, hash = "") => {
    const targetPath = normalizePath(path);
    const nextUrl = hash ? `${targetPath}${hash}` : targetPath;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }
    setCurrentPath(targetPath);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (currentPath !== "/") return undefined;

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
  }, [currentPath]);

  return (
    <>
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main>
        {currentPath === "/csr-partnership" ? (
          <CsrPartnershipPage onNavigateHome={(hash = "") => navigate("/", hash)} />
        ) : (
          <>
            <Hero />
            <About />
            <VisionMission />
            <ElementsRoadmap />
            <WaterSolutions />
            <PartnerCta onOpenCsr={() => navigate("/csr-partnership")} />
            <div className="wave-divider-wrap" aria-hidden="true">
              <HeroCanvas2D className="section-wave-divider" />
            </div>
            <Contact />
          </>
        )}
      </main>
      <Footer variant={currentPath === "/csr-partnership" ? "soft" : "white"} />
    </>
  );
}
