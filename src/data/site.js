/* ============================================================================
 *  DATA: site.js
 *  Objetivo: configuración global del sitio
 * ========================================================================== */

export const siteConfig = {
  hero: {
    en: {
      badge: "Frontend-focused Full Stack Developer",
      titleBase: "Jesús Adolfo",
      highlightedWord: "Márquez",
      description:
        "Full stack developer specialized in frontend, focused on building real web systems, high-quality interfaces, and maintainable solutions that respond to concrete needs.",
      primaryCta: {
        label: "View Projects",
        href: "#projects",
      },
      secondaryCta: {
        label: "Contact",
        href: "#contact",
      },
      statusLabel: "Active Process",
      statusValue: "Building high-quality web experiences",
      statusProgress: 72,
    },

    es: {
      badge: "Desarrollador Full Stack enfocado en Frontend",
      titleBase: "Jesús Adolfo",
      highlightedWord: "Márquez",
      description:
        "Desarrollador full stack con especialización en frontend, enfocado en la construcción de sistemas web reales, interfaces de alta calidad y soluciones mantenibles que responden a necesidades concretas.",
      primaryCta: {
        label: "Ver Proyectos",
        href: "#projects",
      },
      secondaryCta: {
        label: "Contacto",
        href: "#contact",
      },
      statusLabel: "Proceso Activo",
      statusValue: "Construyendo experiencias web de alta calidad",
      statusProgress: 72,
    },
  },

  contact: {
    emailHref: "mailto:jesus.marquez170701@gmail.com",
    github: "https://github.com/Jesusmarq",
    linkedin:
      "https://www.linkedin.com/in/jesus-adolfo-marquez-trejo-47564724b/",
    website: "https://regex-tech.com",
  },

  // Expected paths: /cv/cv-en.pdf and /cv/cv-es.pdf
  resume: {
    en: "/cv/cv-en.pdf",
    es: "/cv/cv-es.pdf",
  },

  name: "JAMT DEV </>",
};
