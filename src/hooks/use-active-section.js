/**
 * useActiveSection.js
 * Descripción: Hook para detectar la sección activa del landing page
 * usando la sección con mayor visibilidad dentro del viewport.
 */

import { useActiveSectionContext } from "../context/active-section-context";

const useActiveSection = () => {
  return useActiveSectionContext();
};

export default useActiveSection;
