import { Code2, Database, MonitorSmartphone, Workflow } from "lucide-react";

/* ============================================================================
 *  DATA: stack.js
 *  Objetivo: grupos de tecnologías con soporte bilingüe
 * ========================================================================== */

export const stackGroups = [
  {
    id: "frontend",
    title: {
      en: "Frontend",
      es: "Frontend",
    },
    icon: MonitorSmartphone,
    items: ["JavaScript", "React", "Vite", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: {
      en: "Backend",
      es: "Backend",
    },
    icon: Code2,
    items: ["Node.js", "Express", "Symfony", "Flask", "Django"],
  },
  {
    id: "data",
    title: {
      en: "Data Hub",
      es: "Datos",
    },
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Sequelize", "SQL"],
  },
  {
    id: "workflow",
    title: {
      en: "Workflow",
      es: "Flujo de Trabajo",
    },
    icon: Workflow,
    items: ["Git", "GitHub", "Figma", "UX/UI Design"],
  },
];

export const stackSectionContent = {
  en: {
    eyebrow: "Capabilities",
    title: "My",
    highlight: "Tech Stack",
  },
  es: {
    eyebrow: "Capacidades",
    title: "Stack",
    highlight: "Tecnológico",
  },
};
