import SectionTitle from "../../components/ui/SectionTitle";
import Reveal from "../../components/effects/Reveal";
import TimelineItem from "./TimelineItem";
import { timeline, timelineSectionContent } from "../../data/timeline";
import { useLanguage } from "../../context/LanguageContext";
import styles from "./TimelineSection.module.css";

/* ============================================================================
 *  SECCION: TimelineSection.jsx
 *  Objetivo: timeline profesional con fondo tecnológico animado
 * ========================================================================== */

const TimelineSection = () => {
  const { language } = useLanguage();

  const content = timelineSectionContent[language] || timelineSectionContent.en;

  return (
    <section id="timeline" className={styles.techTimelineSection}>
      <div className={styles.techBackground} aria-hidden="true">
        <div className={styles.techGrid} />
        <div className={styles.techScanline} />
        <div className={styles.techGlowOne} />
        <div className={styles.techGlowTwo} />
        <div className={styles.techGlowThree} />

        <span className={`${styles.techOrb} ${styles.techOrbOne}`} />
        <span className={`${styles.techOrb} ${styles.techOrbTwo}`} />
        <span className={`${styles.techOrb} ${styles.techOrbThree}`} />

        {Array.from({ length: 22 }).map((_, index) => (
          <span
            key={`timeline-particle-${index}`}
            className={`${styles.techParticle} ${
              styles[`techParticle${index + 1}`]
            }`}
          />
        ))}
      </div>

      <div className={styles.techContainer}>
        <Reveal>
          <div className={styles.techTitleWrap}>
            <SectionTitle
              eyebrow={content.eyebrow}
              title={content.title}
              highlight={content.highlight}
              centered
            />
          </div>
        </Reveal>

        <div className={styles.techTimelineLayout}>
          <div className={styles.techRail} aria-hidden="true">
            <span className={styles.techRailLine} />
            <span className={styles.techRailPulse} />
          </div>

          <div className={styles.techItems}>
            {timeline.map((item, index) => (
              <TimelineItem
                key={item.id}
                item={item}
                language={language}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;