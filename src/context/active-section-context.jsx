/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const SECTION_IDS = ["hero", "about", "stack", "projects", "timeline", "contact"];
const ActiveSectionContext = createContext(null);

export const ActiveSectionProvider = ({ children, enabled = true }) => {
  const [activeSection, setActiveSection] = useState(enabled ? "hero" : null);

  useEffect(() => {
    if (!enabled) return undefined;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { root: null, rootMargin: "-30% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <ActiveSectionContext.Provider value={enabled ? activeSection : null}>
      {children}
    </ActiveSectionContext.Provider>
  );
};

export const useActiveSectionContext = () => useContext(ActiveSectionContext);
