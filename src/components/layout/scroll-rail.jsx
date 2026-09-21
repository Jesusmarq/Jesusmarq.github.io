import useActiveSection from "../../hooks/use-active-section";
import useScrollToSection from "../../hooks/use-scroll-to-section";
import styles from "./scroll-rail.module.css";

const sections = ["hero", "about", "stack", "projects", "timeline", "contact"];

const ScrollRail = () => {
  const activeSection = useActiveSection();
  const scrollToSection = useScrollToSection();
  return (
    <nav className={styles.rail} aria-label="Section navigation">
      {sections.map((section, index) => (
        <button key={section} type="button" className={activeSection === section ? styles.active : ""} onClick={() => scrollToSection(section)} aria-label={`Go to ${section}`} aria-current={activeSection === section ? "location" : undefined}>
          <span>{String(index + 1).padStart(2, "0")}</span><i aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
};

export default ScrollRail;
