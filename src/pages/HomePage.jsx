import MainLayout from "../components/layout/MainLayout";
import HeroSection from "../sections/Hero/HeroSection";
import AboutSection from "../sections/About/AboutSection";
import StackSection from "../sections/Stack/StackSection";
import ProjectsSection from "../sections/Projects/ProjectsSection";
import TimelineSection from "../sections/Timeline/TimelineSection";
import ContactSection from "../sections/Contact/ContactSection";

/* ============================================================================
 *  PAGINA: HomePage.jsx
 *  Objetivo: unir todas las secciones principales del portafolio
 * ========================================================================== */

const HomePage = () => {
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

