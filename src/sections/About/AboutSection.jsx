import { Code2, Layers3, MonitorSmartphone, Workflow } from "lucide-react";
import Reveal from "../../components/effects/Reveal";
import SectionTitle from "../../components/ui/SectionTitle";
import { useLanguage } from "../../context/LanguageContext";
import styles from "./AboutSection.module.css";

/* ============================================================================
 *  SECCION: AboutSection.jsx
 *  Objetivo: sección bilingüe compacta con fondo PCB animado
 * ========================================================================== */

const content = {
  en: {
    eyebrow: "Profile",
    title: "Systems Thinking",
    highlight: "Software Execution",
    paragraphs: [
      "With more than 3 years of experience, my journey started from an engineering foundation, developing a structured approach to solving problems.",
      "The transition into software development allowed me to connect that logic with interfaces, user experience, and modern web systems.",
      "Today, I specialize mainly in frontend development, while maintaining the ability to work on backend tasks when the project requires it.",
    ],
    stats: [
      { value: "3+", label: "Years Experience" },
      { value: "8+", label: "Systems Built" },
    ],
    chips: [
      { label: "Frontend", icon: MonitorSmartphone },
      { label: "UX/UI", icon: Layers3 },
      { label: "Systems", icon: Workflow },
      { label: "Architecture", icon: Code2 },
    ],
  },

  es: {
    eyebrow: "Perfil",
    title: "Pensamiento de Sistemas",
    highlight: "Ejecución de Software",
    paragraphs: [
      "Con más de 3 años de experiencia, mi camino inició desde una base de ingeniería, desarrollando un enfoque estructurado para resolver problemas.",
      "La transición al desarrollo de software me permitió unir esa lógica con interfaces, experiencia de usuario y sistemas web modernos.",
      "Hoy me especializo principalmente en frontend, sin perder la capacidad de entrar al backend cuando el proyecto lo requiere.",
    ],
    stats: [
      { value: "3+", label: "Años de Experiencia" },
      { value: "8+", label: "Sistemas Construidos" },
    ],
    chips: [
      { label: "Frontend", icon: MonitorSmartphone },
      { label: "UX/UI", icon: Layers3 },
      { label: "Sistemas", icon: Workflow },
      { label: "Arquitectura", icon: Code2 },
    ],
  },
};

const AboutSection = () => {
  const { language } = useLanguage();
  const about = content[language] || content.en;

  return (
    <section id="about" className={styles.about}>
      <div className={styles.circuitBackground} aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={`light-${index}`}
            className={`${styles.light} ${styles[`light${index + 1}`]}`}
          />
        ))}

        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={`node-${index}`}
            className={`${styles.node} ${styles[`node${index + 1}`]}`}
          />
        ))}
      </div>

      <div className={styles.container}>
        <Reveal>
          <div className={styles.titleWrap}>
            <SectionTitle
              eyebrow={about.eyebrow}
              title={about.title}
              highlight={about.highlight}
              centered
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={styles.contentPanel}>
            <div className={styles.textGrid}>
              {about.paragraphs.map((paragraph, index) => (
                <article
                  key={`about-paragraph-${index}`}
                  className={styles.textBlock}
                >
                  <span>0{index + 1}</span>
                  <p>{paragraph}</p>
                </article>
              ))}
            </div>

            <div className={styles.bottomRow}>
              <div className={styles.stats}>
                {about.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={styles.stat}
                    style={{ animationDelay: `${index * 0.18}s` }}
                  >
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.chips}>
                {about.chips.map((chip) => {
                  const Icon = chip.icon;

                  return (
                    <div key={chip.label} className={styles.chip}>
                      <Icon size={15} />
                      <span>{chip.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutSection;