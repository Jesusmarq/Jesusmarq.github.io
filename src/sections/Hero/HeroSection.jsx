import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../../components/effects/Reveal";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/LanguageContext";
import heroImg from "../../assets/images/hero2.jpeg";
import styles from "./HeroSection.module.css";

/* ============================================================================
 *  SECCION: HeroSection.jsx
 *  Objetivo: hero bilingüe con animación de escritura y hover en imagen
 * ========================================================================== */

const HeroSection = () => {
  const [isImageHovered, setIsImageHovered] = useState(false);
  const { language } = useLanguage();

  const hero = siteConfig.hero[language] || siteConfig.hero.en;

  const titleBase = hero.titleBase;
  const animatedWord = hero.highlightedWord;

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.gridBackground} />
      <div className={styles.glowCenter} />

      <motion.div
        aria-hidden="true"
        className={styles.orbitOne}
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        aria-hidden="true"
        className={styles.orbitTwo}
        animate={{ rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className={styles.codeCardOne}
        animate={{ y: [0, -12, 0], opacity: [0.72, 1, 0.72] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        const developer = "JAMT";
      </motion.div>

      <motion.div
        className={styles.codeCardTwo}
        animate={{ y: [0, 12, 0], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        build(UI, systems);
      </motion.div>

      <motion.div
        className={styles.codeCardThree}
        animate={{ x: [0, 10, 0], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {"<FullStack />"}
      </motion.div>

      <div className={styles.container}>
        <div className={styles.content}>
          <Reveal>
            <span className={styles.badge}>{hero.badge}</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className={styles.title}>
              <span>{titleBase}</span>

              <span className={styles.typingWord}>
                {animatedWord.split("").map((letter, index) => (
                  <span
                    key={`${letter}-${index}`}
                    className={styles.typingLetter}
                    style={{
                      animationDelay: `${index * 0.13}s`,
                    }}
                  >
                    {letter}
                  </span>
                ))}

                <span
                  className={styles.cursor}
                  style={{
                    animationDelay: `${animatedWord.length * 0.13}s`,
                  }}
                />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className={styles.description}>{hero.description}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className={styles.actions}>
              <a href={hero.primaryCta.href} className={styles.primaryButton}>
                {hero.primaryCta.label}
              </a>

              <a
                href={hero.secondaryCta.href}
                className={styles.secondaryButton}
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <div className={styles.imageWrap}>
            <motion.div
              className={styles.imageCard}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseLeave={() => setIsImageHovered(false)}
            >
              <img
                src={heroImg}
                alt="Jesús Adolfo Márquez Trejo"
                className={styles.heroImage}
                style={{
                  filter: isImageHovered
                    ? "grayscale(0) brightness(1) contrast(1.02) drop-shadow(0 0 28px rgba(251, 191, 36, 0.24))"
                    : "grayscale(1) brightness(0.86) contrast(1.12)",
                  transform: isImageHovered ? "scale(1.035)" : "scale(1)",
                }}
              />
            </motion.div>

            <div className={styles.statusCard}>
              <p>{hero.statusLabel}</p>
              <strong>{hero.statusValue}</strong>

              <div className={styles.progress}>
                <span style={{ width: `${hero.statusProgress}%` }} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default HeroSection;
