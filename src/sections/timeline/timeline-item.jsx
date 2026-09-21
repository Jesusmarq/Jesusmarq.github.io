import { Code2, Layers3, Settings2 } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import styles from "./journey-section.module.css";

const getText = (value, language) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") return value[language] || value.en || value.es || "";
  return String(value);
};

const footerCopy = {
  en: ["Current experience", "Experience in growth", "The beginning of everything"],
  es: ["Experiencia actual", "Experiencia en crecimiento", "El inicio de todo"],
};

const TimelineItem = ({ item, language = "en", index = 0, stepNumber = index + 1, visual, active = false, onEnter }) => {
  const reduceMotion = useReducedMotion();
  const period = getText(item.period, language);
  const title = getText(item.title, language);
  const titleAccent = getText(item.titleAccent, language);
  const description = getText(item.description, language);
  const icons = [Code2, Layers3, Settings2];
  const Icon = icons[index] || Code2;
  const footer = footerCopy[language]?.[index] || footerCopy.en[index];

  return (
    <Motion.li
      className={`${styles.item} ${active ? styles.itemActive : ""}`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onPointerDown={onEnter}
      tabIndex={0}
      transition={{
        duration: reduceMotion ? 0 : 0.72,
        ease: [0.22, 1, 0.36, 1],
        delay: reduceMotion ? 0 : index * 0.1,
      }}
    >
      <div className={styles.stageLabel}>
        <strong>0{stepNumber}</strong>
        <span>/ {period}</span>
      </div>
      <span className={styles.marker} aria-hidden="true">
        <i />
        {active ? (
          <Motion.b
            className={styles.markerGlow}
            layoutId="journey-active-marker"
            transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </span>

      <article className={styles.card}>
        <div className={`${styles.visual} ${styles[`visual${index + 1}`]}`}>
          <img src={visual} alt="" aria-hidden="true" />
          <span className={styles.visualShade} aria-hidden="true" />
          <span className={styles.visualLog}>JOURNEY.LOG() / 0{stepNumber}</span>
        </div>

        <div className={styles.cardBody}>
          <span className={styles.iconBox}><Icon size={20} aria-hidden="true" /></span>
          <h3>{title}{titleAccent ? <strong>{titleAccent}</strong> : null}</h3>
          <p>{description}</p>

          {item.highlights?.length ? (
            <ul className={styles.highlights}>
              {item.highlights.map((highlight, highlightIndex) => (
                <li key={"highlight-" + item.id + "-" + highlightIndex}>
                  <i aria-hidden="true" />{getText(highlight, language)}
                </li>
              ))}
            </ul>
          ) : null}

          <footer>
            <span>{footer}</span>
            <b aria-hidden="true">›</b>
          </footer>
        </div>
      </article>
    </Motion.li>
  );
};

export default TimelineItem;
