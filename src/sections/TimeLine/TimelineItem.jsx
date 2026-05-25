import { motion } from "framer-motion";
import styles from "./TimelineSection.module.css";

/* ============================================================================
 *  COMPONENTE: TimelineItem.jsx
 *  Objetivo: renderizar item de timeline con animación tecnológica
 * ========================================================================== */

const getText = (value, language) => {
  if (!value) return "";

  if (typeof value === "string") return value;

  if (typeof value === "object") {
    return value[language] || value.en || value.es || "";
  }

  return String(value);
};

const TimelineItem = ({ item, language = "en", index = 0 }) => {
  const period = getText(item.period, language);
  const title = getText(item.title, language);
  const description = getText(item.description, language);
  const role = getText(item.role, language);

  return (
    <motion.article
      className={styles.techTimelineItem}
      initial={{ opacity: 0, y: 52, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08,
      }}
    >
      <div className={styles.techMarkerColumn}>
        <motion.span
          className={`${styles.techMarker} ${
            index === 0 ? styles.techMarkerActive : ""
          }`}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{
            duration: 0.45,
            ease: "easeOut",
            delay: index * 0.1,
          }}
        />
      </div>

      <motion.div
        className={styles.techCard}
        whileHover={{
          y: -8,
          scale: 1.015,
        }}
        transition={{
          duration: 0.25,
          ease: "easeOut",
        }}
      >
        <span className={styles.techCardGlow} />
        <span className={styles.techCardSweep} />
        <span className={styles.techCardCornerOne} />
        <span className={styles.techCardCornerTwo} />

        <div className={styles.techMetaRow}>
          <span className={styles.techPeriod}>{period}</span>
          {role ? <span className={styles.techRole}>{role}</span> : null}
        </div>

        <h3 className={styles.techItemTitle}>{title}</h3>

        <p className={styles.techDescription}>{description}</p>

        {item.highlights?.length ? (
          <ul className={styles.techHighlights}>
            {item.highlights.map((highlight, highlightIndex) => (
              <li key={`highlight-${item.id}-${highlightIndex}`}>
                {getText(highlight, language)}
              </li>
            ))}
          </ul>
        ) : null}
      </motion.div>
    </motion.article>
  );
};

export default TimelineItem;