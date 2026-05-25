import oficinaVirtualImage from "../assets/images/OficinaVirtual3.png";
import ihfesImage from "../assets/images/IHFES.png";
import consultasMedicasImage from "../assets/images/ConsultasMedicas.png";
import verificentrosImage from "../assets/images/Verificentros.png";
import requisicionesImage from "../assets/images/Requisiciones.png";
import servicioSocialImage from "../assets/images/ServicioSocial.png";
import siritImage from "../assets/images/SIRIT.png";
import regexTechImage from "../assets/images/RegexTech.png";

/* ============================================================================
 *  DATA: projects.js
 *  Objetivo: proyectos del portafolio con soporte bilingüe
 * ========================================================================== */

export const projectsSectionContent = {
  en: {
    eyebrow: "Selected Work",
    title: "Projects with",
    highlight: "Impact",
    visitProject: "Visit Project",
  },
  es: {
    eyebrow: "Trabajo Seleccionado",
    title: "Proyectos con",
    highlight: "Impacto",
    visitProject: "Ver Proyecto",
  },
};

export const projects = [
  {
    id: 1,
    category: {
      en: "Infrastructure",
      es: "Infraestructura",
    },
    title: {
      en: "Virtual Office",
      es: "Oficina Virtual",
    },
    description: {
      en: "Institutional management web system that centralizes requests, service workflows, and document generation with advanced electronic signature.",
      es: "Sistema web de gestión institucional que centraliza solicitudes, flujos de atención y generación de documentos con firma electrónica avanzada.",
    },
    tech: ["React", "Vite", "Node.js", "Sequelize", "PostgreSQL"],
    role: "Full Stack",
    featured: true,
    externalUrl: "",
    image: oficinaVirtualImage,
  },
  {
    id: 2,
    category: {
      en: "Financing",
      es: "Financiamiento",
    },
    title: {
      en: "IHFES",
      es: "IHFES",
    },
    description: {
      en: "System for managing educational financing processes with forms, validations, and role-based tracking.",
      es: "Sistema para gestión de financiamientos educativos con formularios, validaciones y seguimiento por roles.",
    },
    tech: ["Symfony", "Frontend"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: ihfesImage,
  },
  {
    id: 3,
    category: {
      en: "Health",
      es: "Salud",
    },
    title: {
      en: "Medical Appointments",
      es: "Consultas Médicas",
    },
    description: {
      en: "System for registering and managing appointments with modules for medical care, nursing, psychology, and nutrition.",
      es: "Sistema de registro y control de consultas con módulos médicos, enfermería, psicología y nutrición.",
    },
    tech: ["React", "Vite"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: consultasMedicasImage,
  },
  {
    id: 4,
    category: {
      en: "Mobility",
      es: "Movilidad",
    },
    title: {
      en: "Vehicle Verification System",
      es: "Sistema Verificentros",
    },
    description: {
      en: "Portal for scheduling and managing vehicle verification appointments with synchronization of existing records.",
      es: "Portal para agendar y administrar citas de verificación vehicular con sincronización de registros existentes.",
    },
    tech: ["React", "Vite"],
    role: "Full Stack",
    featured: false,
    externalUrl: "",
    image: verificentrosImage,
  },
  {
    id: 5,
    category: {
      en: "Procurement",
      es: "Adquisiciones",
    },
    title: {
      en: "Requisitions System",
      es: "Sistema de Requisiciones",
    },
    description: {
      en: "Platform to organize, centralize, and track institutional requisitions.",
      es: "Plataforma para organizar, centralizar y dar seguimiento a requisiciones institucionales.",
    },
    tech: ["React", "Vite"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: requisicionesImage,
  },
  {
    id: 6,
    category: {
      en: "Education",
      es: "Educación",
    },
    title: {
      en: "Social Service",
      es: "Servicio Social",
    },
    description: {
      en: "Full stack system for student registration, hour validation, and official document generation.",
      es: "Sistema full stack para registro de estudiantes, validación de horas y generación documental oficial.",
    },
    tech: ["React", "Flask", "PDF"],
    role: "Full Stack",
    featured: false,
    externalUrl: "",
    image: servicioSocialImage,
  },
  {
    id: 7,
    category: {
      en: "Inventory",
      es: "Inventario",
    },
    title: {
      en: "SIRIT",
      es: "SIRIT",
    },
    description: {
      en: "Institutional inventory for electronic equipment, devices, accessories, and asset control.",
      es: "Inventario institucional de equipos electrónicos, dispositivos, accesorios y control de activos.",
    },
    tech: ["React", "Frontend"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: siritImage,
  },
  {
    id: 8,
    category: {
      en: "Public Website",
      es: "Sitio Público",
    },
    title: {
      en: "Regex Tech",
      es: "Regex Tech",
    },
    description: {
      en: "Website for a technology consulting firm built with a modern visual approach and professional presence.",
      es: "Sitio web para consultora tecnológica construido con enfoque visual moderno y presencia profesional.",
    },
    tech: ["React", "Vite", "Tailwind CSS"],
    role: "Frontend",
    featured: false,
    externalUrl: "https://regex-tech.com",
    image: regexTechImage,
  },
];
