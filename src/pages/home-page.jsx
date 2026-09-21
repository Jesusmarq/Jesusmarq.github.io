import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import MainLayout from "../components/layout/main-layout";
import HeroSection from "../sections/hero/hero-section";
import AboutSection from "../sections/about/about-section";
import StackSection from "../sections/stack/stack-section";
import ProjectsSection from "../sections/projects/projects-section";
import TimelineSection from "../sections/timeline/timeline-section";
import ContactSection from "../sections/contact/contact-section";

/* ============================================================================
 *  PAGINA: HomePage.jsx
 *  Objetivo: unir todas las secciones principales del portafolio
 * ========================================================================== */

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;
    const frame = requestAnimationFrame(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <StackSection />
      <ProjectsSection />
      <TimelineSection />
      <ContactSection />
    </MainLayout>
  );
};

export default HomePage;
