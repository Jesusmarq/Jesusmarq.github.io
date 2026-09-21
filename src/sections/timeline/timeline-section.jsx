import { useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import transitionImage from "../../assets/linea/1.png";
import consolidationImage from "../../assets/linea/2.png";
import currentImage from "../../assets/linea/3.png";
import { timeline, timelineSectionContent } from "../../data/timeline";
import { useLanguage } from "../../context/language-context";
import TimelineItem from "./timeline-item";
import styles from "./journey-section.module.css";

const detailCopy = {
  en: {
    intro: "A path of learning, challenges, and achievements that has led me to build solutions with real impact.",
    values: ["Discipline", "Technology", "Results"],
    noteTop: ["My experiences", "build", "a better tomorrow"],
    noteBottom: ["Experiences", "are also part", "of the project"],
    next: ["Next chapter", "Always under construction"],
    micro: ["Ideas", "Code", "Impact"],
  },
  es: {
    intro: "Una ruta de aprendizaje, desafíos y logros que me ha llevado a construir soluciones con impacto real.",
    values: ["Disciplina", "Tecnología", "Resultados"],
    noteTop: ["Mis experiencias", "construyen", "un mejor mañana"],
    noteBottom: ["Las experiencias", "también son parte", "del proyecto"],
    next: ["Siguiente capítulo", "Siempre en construcción"],
    micro: ["Ideas", "Código", "Impacto"],
  },
};

const TimelineSection = () => {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(2);
  const reduceMotion = useReducedMotion();
  const content = timelineSectionContent[language] || timelineSectionContent.en;
  const details = detailCopy[language] || detailCopy.en;
  const stages = [
    { item: timeline[2], originalIndex: 2, visual: transitionImage },
    { item: timeline[1], originalIndex: 1, visual: consolidationImage },
    { item: timeline[0], originalIndex: 0, visual: currentImage },
  ];

  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.background} aria-hidden="true">
        <span className={styles.orbitOne} />
        <span className={styles.orbitTwo} />
        <span className={styles.orbitThree} />
        <i className={styles.starOne} />
        <i className={styles.starTwo} />
        <i className={styles.starThree} />
      </div>

      <div className={styles.stage}>
        <Motion.header
          className={styles.intro}
          initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2>{content.title} <strong>{content.highlight}</strong></h2>
          <span className={styles.titleRule} aria-hidden="true" />
          <p className={styles.introCopy}>{details.intro}</p>
          <div className={styles.values}>
            {details.values.map((value) => <span key={value}>{value}</span>)}
          </div>
        </Motion.header>

        <Motion.svg
          className={styles.route}
          viewBox="0 0 1200 230"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <Motion.path
            d="M 8 196 C 165 194, 210 205, 345 143 S 535 122, 642 125 S 818 60, 930 45 S 1070 30, 1192 26"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </Motion.svg>

        <div className={styles.timelineWrap}>
          <ol className={styles.timelineList}>
            {stages.map(({ item, originalIndex, visual }, stageIndex) => (
              <TimelineItem
                key={item.id}
                item={item}
                language={language}
                index={originalIndex}
                stepNumber={stageIndex + 1}
                visual={visual}
                active={stageIndex === activeIndex}
                onEnter={() => setActiveIndex(stageIndex)}
              />
            ))}
          </ol>
        </div>

        <div className={styles.topNote} aria-hidden="true">
          {details.noteTop.map((line) => <span key={line}>{line}</span>)}
        </div>
        <div className={styles.bottomNote} aria-hidden="true">
          {details.noteBottom.map((line) => <span key={line}>{line}</span>)}
        </div>
        <div className={styles.nextNote} aria-hidden="true">
          {details.next.map((line) => <span key={line}>{line}</span>)}
        </div>
        <div className={styles.microNote} aria-hidden="true">
          {details.micro.map((line) => <span key={line}>{line}</span>)}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
