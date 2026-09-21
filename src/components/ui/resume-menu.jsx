import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/language-context";
import styles from "./resume-menu.module.css";

const labels = {
  en: { button: "Download CV" },
  es: { button: "Descargar CV" },
};

const ResumeMenu = ({ compact = false }) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const text = labels[language] || labels.en;

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={`${styles.trigger} ${compact ? styles.compact : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <Download aria-hidden="true" size={15} />
        <span>{text.button}</span>
        <ChevronDown
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
          size={14}
        />
      </button>
      <AnimatePresence>
        {isOpen ? (
          <Motion.div
            className={styles.menu}
            role="menu"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -6,
              scale: reduceMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -4,
              scale: reduceMotion ? 1 : 0.98,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {[
              { code: "en", label: "English" },
              { code: "es", label: "Español" },
            ].map((option) => {
              const href = siteConfig.resume[option.code];
              return href ? (
                <a
                  key={option.code}
                  href={href}
                  download
                  role="menuitem"
                  className={styles.option}
                  onClick={() => setIsOpen(false)}
                >
                  {option.label} <Download aria-hidden="true" size={14} />
                </a>
              ) : (
                <span
                  key={option.code}
                  role="menuitem"
                  aria-disabled="true"
                  title={text.unavailable}
                  className={`${styles.option} ${styles.disabled}`}
                >
                  {option.label} <span>—</span>
                </span>
              );
            })}
            <p>{text.unavailable}</p>
          </Motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default ResumeMenu;
