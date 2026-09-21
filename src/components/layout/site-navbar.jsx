import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import useActiveSection from "../../hooks/use-active-section";
import useScrollToSection from "../../hooks/use-scroll-to-section";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/language-context";
import ResumeMenu from "../ui/resume-menu";
import { useAppReady } from "../../context/app-ready-context";
import styles from "./site-navbar.module.css";

const navItems = [
  { id: "hero", en: "Home", es: "Inicio" },
  { id: "about", en: "About", es: "Perfil" },
  { id: "stack", en: "Stack", es: "Stack" },
  { id: "projects", en: "Projects", es: "Proyectos" },
  { id: "timeline", en: "Journey", es: "Trayectoria" },
  { id: "contact", en: "Contact", es: "Contacto" },
];

const Navbar = () => {
  const activeSection = useActiveSection();
  const scrollToSection = useScrollToSection();
  const { language, setLanguage } = useLanguage();
  const appReady = useAppReady();
  const reduceMotion = useReducedMotion();
  const [languagePulse, setLanguagePulse] = useState(false);
  const languageTimer = useRef(null);

  useEffect(() => () => {
    window.clearTimeout(languageTimer.current);
    document.documentElement.classList.remove("language-changing");
  }, []);

  const selectLanguage = (code) => {
    setLanguage(code);
    if (reduceMotion) return;
    document.documentElement.classList.remove("language-changing");
    void document.documentElement.offsetWidth;
    document.documentElement.classList.add("language-changing");
    setLanguagePulse(false);
    requestAnimationFrame(() => setLanguagePulse(true));
    window.clearTimeout(languageTimer.current);
    languageTimer.current = window.setTimeout(() => {
      setLanguagePulse(false);
      document.documentElement.classList.remove("language-changing");
    }, 190);
  };

  return (
    <Motion.header
      initial={{ y: reduceMotion ? 0 : -24, opacity: 0 }}
      animate={appReady ? { y: 0, opacity: 1 } : { y: reduceMotion ? 0 : -24, opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={styles.header}
    >
      <div className={styles.inner}>
        <button type="button" onClick={() => scrollToSection("hero")} className={styles.brand}>
          <span>{siteConfig.name}</span><small>PORTFOLIO / 3.0.26</small>
        </button>
        <nav className={styles.navigation} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollToSection(item.id)} className={activeSection === item.id ? styles.active : ""}>
              {item[language]}
              {activeSection === item.id ? <Motion.i layoutId="nav-active" /> : null}
            </button>
          ))}
        </nav>
        <div className={styles.actions}>
          <div className={`${styles.language} ${languagePulse ? styles.languagePulse : ""}`} aria-label="Language selector">
            {["en", "es"].map((code) => (
              <button key={code} type="button" onClick={() => selectLanguage(code)} className={language === code ? styles.selected : ""} aria-pressed={language === code}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <div className={styles.resume}><ResumeMenu compact /></div>
          <button type="button" onClick={() => scrollToSection("contact")} className={styles.contact}>
            {language === "en" ? "Contact" : "Contacto"}
          </button>
        </div>
      </div>
    </Motion.header>
  );
};

export default Navbar;
