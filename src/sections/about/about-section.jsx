import { Code2, Layers3, MonitorSmartphone, Workflow } from "lucide-react";
import Reveal from "../../components/effects/reveal-effect";
import SectionTitle from "../../components/ui/section-title";
import { useLanguage } from "../../context/language-context";
import styles from "./about-section.module.css";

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
    steps: ["Foundation", "Software", "Today"],
    manifesto: ["Think", "Design", "Build", "Iterate"],
    metricsLabel: "System Metrics / Career",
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
    steps: ["Fundamentos", "Software", "Actualidad"],
    manifesto: ["Pensar", "Diseñar", "Construir", "Iterar"],
    metricsLabel: "Métricas del Sistema / Carrera",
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
      <div className={styles.editorialGrid} aria-hidden="true" />

      <div className={styles.container}>
        <Reveal>
          <div className={styles.titleWrap}>
            <SectionTitle
              eyebrow={about.eyebrow}
              title={about.title}
              highlight={about.highlight}
            />
          </div>
        </Reveal>

        <div className={styles.editorialLayout}>
            <div className={styles.statement} aria-hidden="true">SYSTEMS<br />NOT SCREENS</div>
            <div className={styles.textGrid}>
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={`about-paragraph-${index}`} delay={index * 0.08} y={24}>
                  <article className={styles.textBlock}>
                    <span className={styles.index}>0{index + 1}</span>
                    <div><small>{about.steps[index]}</small><p>{paragraph}</p></div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className={styles.method}>
              {about.manifesto.map((step, index) => <span key={step}>{step}{index < about.manifesto.length - 1 ? <i aria-hidden="true">→</i> : null}</span>)}
            </div>
            <div className={styles.bottomRow}>
              <p className={styles.metricsLabel}>{about.metricsLabel}</p>
              <div className={styles.stats}>
                {about.stats.map((stat) => (
                  <div key={stat.label} className={styles.stat}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.chips} aria-label="Professional focus">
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
      </div>
    </section>
  );
};

export default AboutSection;
