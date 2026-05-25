/**
 * useActiveSection.js
 * Descripción: Hook para detectar la sección activa del landing page
 * usando la sección con mayor visibilidad dentro del viewport.
 */

import { useEffect, useRef, useState } from "react";

const SECTION_IDS = [
  "hero",
  "about",
  "stack",
  "projects",
  "timeline",
  "contact",
];

const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const visibilityMapRef = useRef(new Map());

  useEffect(() => {
    const sectionElements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean);

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMapRef.current.set(
            entry.target.id,
            entry.intersectionRatio
          );
        });

        let nextActiveSection = "hero";
        let maxRatio = 0;

        SECTION_IDS.forEach((id) => {
          const ratio = visibilityMapRef.current.get(id) || 0;

          if (ratio > maxRatio) {
            maxRatio = ratio;
            nextActiveSection = id;
          }
        });

        if (maxRatio > 0) {
          setActiveSection((prev) =>
            prev !== nextActiveSection ? nextActiveSection : prev
          );
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0.1, 0.2, 0.35, 0.5, 0.65, 0.8],
      }
    );

    sectionElements.forEach((element) => {
      visibilityMapRef.current.set(element.id, 0);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return activeSection;
};

export default useActiveSection;
