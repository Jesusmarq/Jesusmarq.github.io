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
 *  Objetivo: proyectos del portafolio con soporte bilingüe y rutas internas
 * ========================================================================== */

export const projectsSectionContent = {
  en: {
    eyebrow: "Selected Work",
    title: "Projects with",
    highlight: "Impact",
    detailProject: "View Details",
    visitProject: "Visit Website",
  },
  es: {
    eyebrow: "Trabajo Seleccionado",
    title: "Proyectos con",
    highlight: "Impacto",
    detailProject: "Ver Detalle",
    visitProject: "Visitar Sitio",
  },
};

export const projects = [
  {
    id: 1,
    slug: "virtual-office",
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
    detailDescription: {
      en: "Virtual Office is an institutional platform designed to organize internal service requests, automate administrative workflows, and generate official documents with traceability. The project focuses on improving response times, reducing manual work, and keeping information centralized across different operational areas.",
      es: "Oficina Virtual es una plataforma institucional diseñada para organizar solicitudes internas de servicio, automatizar flujos administrativos y generar documentos oficiales con trazabilidad. El proyecto se enfoca en mejorar tiempos de respuesta, reducir trabajo manual y centralizar la información entre diferentes áreas operativas.",
    },
    tech: ["React", "Vite", "Node.js", "Sequelize", "PostgreSQL"],
    role: "Full Stack",
    featured: true,
    externalUrl: "",
    image: oficinaVirtualImage,
  },
  {
    id: 2,
    slug: "ihfes",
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
    detailDescription: {
      en: "IHFES is a platform focused on educational financing management. It supports structured forms, validation flows, and role-based monitoring to improve the control and follow-up of financing requests.",
      es: "IHFES es una plataforma enfocada en la gestión de financiamientos educativos. Integra formularios estructurados, flujos de validación y seguimiento por roles para mejorar el control y la atención de solicitudes de financiamiento.",
    },
    tech: ["Symfony", "Frontend"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: ihfesImage,
  },
  {
    id: 3,
    slug: "medical-appointments",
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
    detailDescription: {
      en: "Medical Appointments is a web system created to manage patient registrations, appointment scheduling, and care flows across multiple health areas. The interface is designed to keep daily operations clear, organized, and easy to follow.",
      es: "Consultas Médicas es un sistema web creado para administrar registros de pacientes, programación de citas y flujos de atención en distintas áreas de salud. La interfaz está diseñada para mantener la operación diaria clara, ordenada y fácil de consultar.",
    },
    tech: ["React", "Vite"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: consultasMedicasImage,
  },
  {
    id: 4,
    slug: "vehicle-verification-system",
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
    detailDescription: {
      en: "Vehicle Verification System is a portal built to simplify appointment scheduling and administrative control for vehicle verification processes. The system focuses on clear appointment management, record synchronization, and a practical user experience.",
      es: "Sistema Verificentros es un portal construido para simplificar la programación de citas y el control administrativo de procesos de verificación vehicular. El sistema se enfoca en una gestión clara de citas, sincronización de registros y una experiencia práctica para el usuario.",
    },
    tech: ["React", "Vite"],
    role: "Full Stack",
    featured: false,
    externalUrl: "",
    image: verificentrosImage,
  },
  {
    id: 5,
    slug: "requisitions-system",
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
    detailDescription: {
      en: "Requisitions System is a platform designed to manage institutional procurement requests. It helps organize suppliers, required documents, request statuses, and internal tracking in a more structured and transparent way.",
      es: "Sistema de Requisiciones es una plataforma diseñada para administrar solicitudes institucionales de adquisición. Permite organizar proveedores, documentos requeridos, estados de solicitud y seguimiento interno de forma más estructurada y transparente.",
    },
    tech: ["React", "Vite"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: requisicionesImage,
  },
  {
    id: 6,
    slug: "social-service",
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
    detailDescription: {
      en: "Social Service is a full stack platform created to manage student registration, hour validation, progress tracking, and official document generation. The project reduces manual processes and improves control over student records.",
      es: "Servicio Social es una plataforma full stack creada para gestionar el registro de estudiantes, validación de horas, seguimiento de avance y generación de documentos oficiales. El proyecto reduce procesos manuales y mejora el control de expedientes estudiantiles.",
    },
    tech: ["React", "Flask", "PDF"],
    role: "Full Stack",
    featured: false,
    externalUrl: "",
    image: servicioSocialImage,
  },
  {
    id: 7,
    slug: "sirit",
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
    detailDescription: {
      en: "SIRIT is an institutional inventory system focused on the control of electronic equipment, devices, accessories, and assigned assets. It supports better visibility of available resources and internal asset tracking.",
      es: "SIRIT es un sistema de inventario institucional enfocado en el control de equipos electrónicos, dispositivos, accesorios y bienes asignados. Permite mejorar la visibilidad de recursos disponibles y el seguimiento interno de activos.",
    },
    tech: ["React", "Frontend"],
    role: "Frontend",
    featured: false,
    externalUrl: "",
    image: siritImage,
  },
  {
    id: 8,
    slug: "regex-tech",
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
    detailDescription: {
      en: "Regex Tech is a public website developed for a technology consulting firm. The project focuses on presenting services, strengthening brand presence, and creating a modern interface with a clean and professional visual direction.",
      es: "Regex Tech es un sitio web público desarrollado para una consultora tecnológica. El proyecto se enfoca en presentar servicios, fortalecer la presencia de marca y crear una interfaz moderna con una dirección visual limpia y profesional.",
    },
    tech: ["React", "Vite", "Tailwind CSS"],
    role: "Frontend",
    featured: false,
    externalUrl: "https://regex-tech.com",
    image: regexTechImage,
  },
];