/**
 * useScrollToSection
 * Hook para hacer scroll suave hacia una sección del documento
 * usando el id del elemento destino.
 * @returns {Function} Función para desplazar la vista a una sección
 */
import { useNavigate } from "react-router-dom";

const useScrollToSection = () => {
  const navigate = useNavigate();
  /**
   * Hace scroll hacia el elemento indicado por id
   * @param {string} sectionId - Id de la sección destino
   */
  const scrollToSection = (sectionId) => {
    if (!sectionId) return;

    const element = document.getElementById(sectionId);

    if (!element) {
      navigate(`/#${sectionId}`);
      return;
    }

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return scrollToSection;
};

export default useScrollToSection;
