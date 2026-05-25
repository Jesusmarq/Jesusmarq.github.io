/**
 * useScrollToSection
 * Hook para hacer scroll suave hacia una sección del documento
 * usando el id del elemento destino.
 * @returns {Function} Función para desplazar la vista a una sección
 */
const useScrollToSection = () => {
  /**
   * Hace scroll hacia el elemento indicado por id
   * @param {string} sectionId - Id de la sección destino
   */
  const scrollToSection = (sectionId) => {
    if (!sectionId) return;

    const element = document.getElementById(sectionId);

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return scrollToSection;
};

export default useScrollToSection;
