import { Mail, Globe, ArrowUpRight, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { motion } from "framer-motion";
import SectionTitle from "../../components/ui/SectionTitle";
import Reveal from "../../components/effects/Reveal";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/LanguageContext";

/* ============================================================================
 *  SECCION: ContactSection.jsx
 *  Objetivo: sección de contacto bilingüe sin formulario
 * ========================================================================== */

const content = {
  en: {
    eyebrow: "Open Channel",
    title: "Secure",
    highlight: "Communication",
    description:
      "Currently open to high-impact collaborations, premium frontend development, and projects where design, user experience, and architecture truly matter.",
    secondaryDescription:
      "If you have an idea, product, redesign, or platform that needs a stronger visual and technical direction, this is the right channel.",
    availabilityLabel: "Availability",
    availabilityValue: "Open to selected projects",
    contactLabel: "Direct Channels",
    openLabel: "Open",
    socialLinks: {
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      website: "Website",
    },
  },
  es: {
    eyebrow: "Canal Abierto",
    title: "Comunicación",
    highlight: "Directa",
    description:
      "Actualmente abierto a colaboraciones de alto impacto, desarrollo frontend premium y proyectos donde el diseño, la experiencia y la arquitectura importan de verdad.",
    secondaryDescription:
      "Si tienes una idea, producto, rediseño o portal que quieras llevar a un nivel visual y técnico más sólido, este es el canal correcto.",
    availabilityLabel: "Disponibilidad",
    availabilityValue: "Abierto a proyectos seleccionados",
    contactLabel: "Canales Directos",
    openLabel: "Abrir",
    socialLinks: {
      email: "Correo",
      github: "GitHub",
      linkedin: "LinkedIn",
      website: "Sitio Web",
    },
  },
};

const ContactSection = () => {
  const { language } = useLanguage();

  const text = content[language] || content.en;

  const socialLinks = [
    {
      id: "email",
      label: text.socialLinks.email,
      href: siteConfig.contact.emailHref,
      icon: Mail,
    },
    {
      id: "github",
      label: text.socialLinks.github,
      href: siteConfig.contact.github,
      icon: FaGithub,
    },
    {
      id: "linkedin",
      label: text.socialLinks.linkedin,
      href: siteConfig.contact.linkedin,
      icon: FaLinkedinIn,
    },
    {
      id: "website",
      label: text.socialLinks.website,
      href: siteConfig.contact.website,
      icon: Globe,
    },
  ].filter((item) => item.href);

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(180deg,#0a1120_0%,#070b16_100%)] px-6 py-24 md:py-28 lg:px-10 lg:py-32"
    >
      {/* ============================================================================
       *  FONDO DECORATIVO
       * ========================================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-10 h-48 w-48 rounded-full bg-amber-400/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-500/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* ============================================================================
         *  TEXTO PRINCIPAL
         * ========================================================================== */}

        <Reveal>
          <div className="max-w-xl">
            <SectionTitle
              eyebrow={text.eyebrow}
              title={text.title}
              highlight={text.highlight}
            />

            <p className="mt-8 text-lg leading-8 text-white/65">
              {text.description}
            </p>

            <p className="mt-5 text-base leading-7 text-white/50">
              {text.secondaryDescription}
            </p>

            <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-amber-300/15 bg-amber-300/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              <Sparkles className="h-4 w-4" />
              {text.availabilityValue}
            </div>
          </div>
        </Reveal>

        {/* ============================================================================
         *  CARD DE CONTACTO
         * ========================================================================== */}

        <Reveal delay={0.15}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_60px_rgba(212,169,107,0.05)] backdrop-blur-2xl md:p-8"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/35">
                  {text.contactLabel}
                </p>

                <h3 className="mt-3 text-3xl font-semibold uppercase tracking-tight text-white md:text-4xl">
                  {text.highlight}
                </h3>
              </div>

              <div className="rounded-full border border-amber-300/20 bg-amber-300/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300">
                {text.availabilityLabel}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http");

                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5 text-white/70 backdrop-blur-xl transition duration-300 hover:border-amber-300/40 hover:bg-amber-300/10 hover:text-amber-300"
                  >
                    <span className="flex items-center gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition duration-300 group-hover:border-amber-300/30 group-hover:bg-amber-300/10">
                        <Icon className="h-5 w-5 transition group-hover:scale-110" />
                      </span>

                      <span className="text-sm font-semibold uppercase tracking-[0.18em]">
                        {item.label}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35 transition group-hover:text-amber-300">
                      {text.openLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
