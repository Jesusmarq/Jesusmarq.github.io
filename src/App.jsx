import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import Preloader from "./components/Preloader/Preloader";
import HeroSection from "./sections/Hero/HeroSection";
import AboutSection from "./sections/About/AboutSection";
import StackSection from "./sections/Stack/StackSection";
import ProjectsSection from "./sections/Projects/ProjectsSection";
import TimelineSection from "./sections/Timeline/TimelineSection";
import ContactSection from "./sections/Contact/ContactSection";


function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? <Preloader onFinish={() => setLoading(false)} /> : null}

      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.7s ease",
        }}
      >
        <MainLayout>
          <HeroSection />
          <AboutSection />
          <StackSection />
          <ProjectsSection />
          <TimelineSection />
          <ContactSection />
        </MainLayout>
      </div>
    </>
  );
}

export default App;