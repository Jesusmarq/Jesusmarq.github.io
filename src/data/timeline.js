/* ============================================================================
 *  DATA: timeline.js
 *  Objetivo: línea de tiempo profesional con soporte bilingüe
 * ========================================================================== */

export const timelineSectionContent = {
  en: {
    eyebrow: "Career Evolution",
    title: "Chronicle of",
    highlight: "Growth",
  },
  es: {
    eyebrow: "Evolución Profesional",
    title: "Trayectoria de",
    highlight: "Crecimiento",
  },
};

export const timeline = [
  {
    id: 1,
    period: {
      en: "Present",
      es: "Actualidad",
    },
    title: {
      en: "High-fidelity interface specialist",
      es: "Especialista en interfaces de alta fidelidad",
    },
    description: {
      en: "Main focus on modern frontend development, visual architecture, reusable components, user experience, and web systems with real impact.",
      es: "Enfoque principal en frontend moderno, arquitectura visual, componentes reutilizables, experiencia de usuario y sistemas web con impacto real.",
    },
    active: true,
  },
  {
    id: 2,
    period: {
      en: "Consolidation Stage",
      es: "Etapa de consolidación",
    },
    title: {
      en: "Development of institutional platforms",
      es: "Desarrollo de plataformas institucionales",
    },
    description: {
      en: "Participation in multiple government systems with complex forms, dashboards, administrative workflows, and specialized modules.",
      es: "Participación en múltiples sistemas para gobierno con formularios complejos, tableros, flujos administrativos y módulos especializados.",
    },
  },
  {
    id: 3,
    period: {
      en: "Professional Transition",
      es: "Transición profesional",
    },
    title: {
      en: "From engineering to software development",
      es: "De ingeniería a desarrollo de software",
    },
    description: {
      en: "The engineering foundation strengthened structured thinking, problem solving, and the technical approach applied to software.",
      es: "La base de ingeniería fortaleció el pensamiento estructurado, la resolución de problemas y el enfoque técnico aplicado al software.",
    },
  },
];
