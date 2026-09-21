import {
  Blocks,
  Bot,
  Code2,
  Database,
  MonitorSmartphone,
  Palette,
  PlugZap,
  ServerCog,
  ShieldCheck,
  Wrench,
} from "lucide-react";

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
    items: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Vite",
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend",
      es: "Backend",
    },
    icon: Code2,
    items: ["Node.js", "Express", "Symfony", "Django", "Flask", "PHP", "Python"],
  },
  {
    id: "data",
    title: {
      en: "Data Hub",
      es: "Datos",
    },
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "SQL", "Sequelize", "Modelado de bases de datos"],
  },
  {
    id: "apis",
    title: {
      en: "APIs & Integrations",
      es: "APIs e Integraciones",
    },
    icon: PlugZap,
    items: ["REST APIs", "Axios", "JWT", "Firma electrónica", "QR", "Integraciones externas"],
  },
  {
    id: "devops",
    title: {
      en: "DevOps & Infrastructure",
      es: "DevOps e Infraestructura",
    },
    icon: ServerCog,
    items: ["Git", "GitHub", "Linux", "SSH", "Nginx", "CI/CD", "Deployment", "pnpm", "npm"],
  },
  {
    id: "architecture",
    title: {
      en: "Architecture",
      es: "Arquitectura",
    },
    icon: Blocks,
    items: [
      "Arquitectura de Software",
      "Arquitectura Frontend",
      "Arquitectura Backend",
      "Arquitectura modular",
      "Diseño de APIs",
    ],
  },
  {
    id: "design",
    title: {
      en: "Design",
      es: "Diseño",
    },
    icon: Palette,
    items: ["Figma", "UX/UI Design", "Responsive Design"],
  },
  {
    id: "security",
    title: {
      en: "Security",
      es: "Seguridad",
    },
    icon: ShieldCheck,
    items: ["Seguridad Web", "Autenticación", "MFA / 2FA", "Roles y permisos"],
  },
  {
    id: "tools",
    title: {
      en: "Tools",
      es: "Herramientas",
    },
    icon: Wrench,
    items: ["Postman", "DBeaver", "VS Code", "Chart.js", "DataTables"],
  },
  {
    id: "automation",
    title: {
      en: "Automation",
      es: "Automatización",
    },
    icon: Bot,
    items: ["RPA", "Automatización de procesos"],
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
