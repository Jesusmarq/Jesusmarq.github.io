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
    id: 3,
    period: {
      en: "Present",
      es: "Actualidad",
    },
    title: {
      en: "Interface specialist",
      es: "Especialista en interfaces de",
    },
    titleAccent: {
      en: "High fidelity",
      es: "Alta fidelidad",
    },
    description: {
      en: "Main focus on modern frontend development, visual architecture, reusable components, user experience, and web systems with real impact.",
      es: "Enfoque principal en frontend moderno, arquitectura visual, componentes reutilizables, experiencia de usuario y sistemas web con impacto real.",
    },
    highlights: [
      { en: "Frontend", es: "Frontend" },
      { en: "UX Architecture", es: "Arquitectura UX" },
      { en: "Reusable Components", es: "Componentes Reutilizables" },
      { en: "User Experience", es: "Experiencia de Usuario" },
      { en: "Figma to Code", es: "Figma a Código" },
      { en: "Design Systems", es: "Sistemas de Diseño" },
    ],
    active: true,
  },
  {
    id: 2,
    period: {
      en: "Consolidation",
      es: "Consolidación",
    },
    title: {
      en: "Platform development",
      es: "Desarrollo de plataformas",
    },
    titleAccent: {
      en: "Institutional",
      es: "Institucionales",
    },
    description: {
      en: "Participation in multiple government systems with complex forms, dashboards, administrative workflows, and specialized modules.",
      es: "Participación en múltiples sistemas para gobierno con formularios complejos, tableros, flujos administrativos y módulos especializados.",
    },
    highlights: [
      { en: "Government Systems", es: "Sistemas de Gobierno" },
      { en: "Dashboards", es: "Tableros" },
      { en: "Complex Forms", es: "Formularios Complejos" },
      { en: "Administrative Flows", es: "Flujos Administrativos" },
      { en: "Specialized Modules", es: "Módulos Especializados" },
      { en: "APIs & Integrations", es: "APIs e Integraciones" },
    ],
  },
  {
    id: 1,
    period: {
      en: "Transition",
      es: "Transición",
    },
    title: {
      en: "From engineering to development",
      es: "De ingeniería a desarrollo de",
    },
    titleAccent: {
      en: "Software",
      es: "Software",
    },
    description: {
      en: "The engineering foundation strengthened structured thinking, problem solving, and the technical approach applied to software.",
      es: "La base de ingeniería fortaleció el pensamiento estructurado, la resolución de problemas y el enfoque técnico aplicado al software.",
    },
    highlights: [
      { en: "Structured Thinking", es: "Pensamiento Estructurado" },
      { en: "Problem Solving", es: "Resolución de Problemas" },
      { en: "Technical Approach", es: "Enfoque Técnico" },
      { en: "Systems Vision", es: "Visión de Sistemas" },
    ],
  },
];
