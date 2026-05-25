import { motion } from "framer-motion";
import useActiveSection from "../../hooks/useActiveSection";
import useScrollToSection from "../../hooks/useScrollToSection";
import { siteConfig } from "../../data/site";
import { cn } from "../../lib/utils";
import { useLanguage } from "../../context/LanguageContext";

/* ============================================================================
 *  NAVBAR: Navbar.jsx
 *  Objetivo: conservar estilo original, agregar animación e idioma global
 * ========================================================================== */

const navItems = [
  {
    id: "hero",
    label: {
      en: "Home",
      es: "Inicio",
    },
  },
  {
    id: "about",
    label: {
      en: "About",
      es: "Perfil",
    },
  },
  {
    id: "stack",
    label: {
      en: "Stack",
      es: "Stack",
    },
  },
  {
    id: "projects",
    label: {
      en: "Projects",
      es: "Proyectos",
    },
  },
  {
    id: "timeline",
    label: {
      en: "Journey",
      es: "Trayectoria",
    },
  },
  {
    id: "contact",
    label: {
      en: "Contact",
      es: "Contacto",
    },
  },
];

const Navbar = () => {
  const activeSection = useActiveSection();
  const scrollToSection = useScrollToSection();
  const { language, isEnglish, toggleLanguage } = useLanguage();

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/75 backdrop-blur-xl"
    >
      <div className="section-container flex items-center justify-between py-5">
        <motion.button
          type="button"
          onClick={() => scrollToSection("hero")}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="text-lg font-semibold uppercase tracking-[0.12em] text-gradient-gold"
        >
          {siteConfig.name}
        </motion.button>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  "relative text-xs font-semibold uppercase tracking-[0.28em] transition",
                  isActive
                    ? "text-amber-300"
                    : "text-white/45 hover:text-white/80",
                )}
              >
                {item.label[language]}

                {isActive ? (
                  <motion.span
                    layoutId="navbarActiveLine"
                    className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-amber-300"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 30,
                    }}
                  />
                ) : null}
              </motion.button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            onClick={toggleLanguage}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/60 transition hover:border-amber-300/30 hover:text-amber-300"
            title={isEnglish ? "Change language" : "Cambiar idioma"}
          >
            {isEnglish ? "ES" : "EN"}
          </motion.button>

          <motion.button
            type="button"
            onClick={() => scrollToSection("contact")}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full border border-amber-300/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300 transition hover:bg-amber-300/10"
          >
            {isEnglish ? "Contact" : "Contacto"}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
