import oficinaVirtualImage from "../assets/images/oficina-virtual-3.png";
import ihfesImage from "../assets/images/ihfes-project.png";
import consultasMedicasImage from "../assets/images/consultas-medicas.png";
import verificentrosImage from "../assets/images/verificentros-project.png";
import requisicionesImage from "../assets/images/requisiciones-project.png";
import servicioSocialImage from "../assets/images/servicio-social.png";
import siritImage from "../assets/images/sirit-project.png";
import regexTechImage from "../assets/images/regex-tech.png";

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
      en: "A modular web ecosystem that digitizes institutional procedures and processes, integrating request management, internal control, electronic signatures, document handling, reporting, and role-based security.",
      es: "Ecosistema web modular que digitaliza trámites y procesos institucionales, integrando gestión de solicitudes, control interno, firma electrónica, documentos, reportes y seguridad basada en roles.",
    },
    detailDescription: {
      en: "Oficina Virtual is a full-stack institutional platform designed to centralize and digitize administrative, operational, and control processes. Its modular architecture makes it possible to integrate specialized solutions within a single ecosystem while sharing authentication, users, permissions, documents, notifications, and traceability, without compromising the functional independence of each module.",
      es: "Oficina Virtual es una plataforma institucional full stack que centraliza y digitaliza procesos administrativos, operativos y de control. Su arquitectura modular permite incorporar soluciones especializadas dentro de un mismo ecosistema, compartiendo autenticación, usuarios, permisos, documentos, notificaciones y trazabilidad, sin perder la independencia funcional de cada módulo.",
    },
    detailOverview: {
      en: [
        "More than a request management portal, Oficina Virtual operates as an ecosystem of institutional solutions. The platform brings together modules for telecommunications, institutional email, technical assessments, workflows, regulatory management, artificial intelligence tools administration, visitor registration, Research and Development, and other institutional processes.",
        "Each module operates as a specialized system with its own forms, business rules, tracking numbers, documents, electronic signatures, status monitoring, supporting evidence, notifications, administrative dashboards, analytics, and report generation. Everything is integrated under a unified user experience and a centralized API, with authentication, MFA, role-based permissions, activity logs, and PostgreSQL persistence.",
      ],
      es: [
        "Más que un portal de solicitudes, Oficina Virtual funciona como un ecosistema de soluciones institucionales. La plataforma reúne módulos para telecomunicaciones, correo institucional, dictámenes técnicos, flujos de trabajo, normatividad, administración de herramientas de inteligencia artificial, registro de visitantes e Investigación y Desarrollo, entre otros procesos.",
        "Cada módulo opera como un sistema especializado con formularios, reglas de negocio, folios, documentos, firma electrónica, seguimiento de estados, evidencias, notificaciones, paneles administrativos, estadísticas y generación de reportes. Todo se integra bajo una misma experiencia de usuario y una API centralizada, con autenticación, MFA, permisos por rol, bitácoras de actividad y persistencia en PostgreSQL.",
      ],
    },
    detailSections: [
      {
        id: "internal-control",
        title: {
          en: "Internal Control",
          es: "Control Interno",
        },
        paragraphs: {
          en: [
            "One of the most robust components integrated into Oficina Virtual is Internal Control, a specialized solution that incorporates the PTAR and PTCI systems. This environment enables the management of risk matrices, controls, improvement actions, assessment forms, responsible personnel, monitoring periods, supporting evidence, and institutional reports.",
            "Internal Control includes its own user profiles and permissions, supervision by administrative unit, information validation, official document generation, and PDF and Excel report exports. Although it operates within Oficina Virtual, its business rules, data structure, and operational workflows are extensive enough for it to function as an independent system.",
          ],
          es: [
            "Uno de los componentes más robustos incorporados a Oficina Virtual es Control Interno, una solución especializada que integra los sistemas PTAR y PTCI. Este entorno permite administrar matrices de riesgos, controles, acciones de mejora, cédulas, responsables, periodos de seguimiento, evidencias y reportes institucionales.",
            "Control Interno cuenta con perfiles y permisos propios, supervisión por unidad administrativa, validación de información, generación de documentos oficiales y exportación de reportes en PDF y Excel. Aunque vive dentro de Oficina Virtual, posee reglas de negocio, estructura de datos y flujos operativos suficientemente amplios para funcionar como un sistema independiente.",
          ],
        },
      },
      {
        id: "security-integrations",
        title: {
          en: "Security and Integrations",
          es: "Seguridad e integraciones",
        },
        paragraphs: {
          en: [
            "The platform protects its different capabilities through secure authentication, multi-factor verification, role-based authorization, and specialized profiles for each module. It also incorporates operational traceability, access control for documents and supporting evidence, frontend and backend validations, and centralized activity logging.",
            "Oficina Virtual integrates with institutional services such as email and payroll information services, while also coordinating file storage, document generation, automated notifications, and verifiable electronic signature processes.",
          ],
          es: [
            "La plataforma protege sus diferentes capacidades mediante autenticación segura, verificación multifactor, autorización basada en roles y perfiles especializados por módulo. También incorpora trazabilidad de operaciones, control de acceso a documentos y evidencias, validaciones tanto en frontend como en backend y bitácoras centralizadas de actividad.",
            "Oficina Virtual se comunica con servicios institucionales como correo electrónico y consulta de nómina, además de coordinar almacenamiento de archivos, generación documental, notificaciones automáticas y procesos de firma electrónica verificable.",
          ],
        },
      },
      {
        id: "contribution",
        title: {
          en: "My Contribution",
          es: "Mi participación",
        },
        paragraphs: {
          en: [
            "I contributed as a Full Stack Developer to the evolution of Oficina Virtual, from interface and user experience design to the implementation of APIs, business rules, data models, and integrations. My work included building and expanding complete modules, automating processes, generating documents and reports, implementing role-based security, integrating electronic signatures, and maintaining contracts between the frontend and backend.",
            "The main challenge was scaling a platform used by multiple departments while continuously incorporating new systems and requirements without sacrificing consistency, security, or traceability.",
          ],
          es: [
            "Participé como desarrollador full stack en la evolución de Oficina Virtual, desde el diseño de interfaces y experiencias de usuario hasta la implementación de APIs, reglas de negocio, modelos de datos e integraciones. Mi trabajo incluyó la construcción y ampliación de módulos completos, automatización de procesos, generación de documentos y reportes, seguridad basada en roles, firma electrónica y mantenimiento de los contratos entre frontend y backend.",
            "El principal reto fue hacer crecer una plataforma utilizada por distintas áreas, incorporando nuevos sistemas y requerimientos sin perder consistencia, seguridad ni trazabilidad.",
          ],
        },
      },
    ],
    impactStatement: {
      en: "One platform, multiple systems: transforming institutional processes into secure, traceable, and scalable digital experiences.",
      es: "Una plataforma, múltiples sistemas: procesos institucionales convertidos en experiencias digitales seguras, trazables y escalables.",
    },
    tech: ["React", "Vite", "Node.js", "Express", "Sequelize", "PostgreSQL"],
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
