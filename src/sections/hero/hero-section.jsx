import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../../components/effects/reveal-effect";
import ResumeMenu from "../../components/ui/resume-menu";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/language-context";
import heroImg from "../../assets/images/hero2.jpeg";
import styles from "./hero-section.module.css";
import { useAppReady } from "../../context/app-ready-context";

const microDetails = ["status.available = true;", "<Frontend />", '{ focus: "interfaces" }', "npm run build"];

const HeroSection = () => {
  const visualRef = useRef(null);
  const pointerFrame = useRef(null);
  const reduceMotion = useReducedMotion();
  const appReady = useAppReady();
  const { language } = useLanguage();
  const hero = siteConfig.hero[language] || siteConfig.hero.en;
  const handlePointerMove = (event) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      visualRef.current?.style.setProperty("--rotate-x", `${rotateX}deg`);
      visualRef.current?.style.setProperty("--rotate-y", `${rotateY}deg`);
    });
  };

  const resetPointer = () => {
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      visualRef.current?.style.setProperty("--rotate-x", "0deg");
      visualRef.current?.style.setProperty("--rotate-y", "0deg");
    });
  };

  useEffect(() => () => cancelAnimationFrame(pointerFrame.current), []);

  return (
    <section id="hero" className={`${styles.hero} ${appReady ? styles.ready : ""}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.topMeta}><span>JAMT.OS / PORTFOLIO</span><span>VERSION 3.0.26</span></div>
      <div className={styles.layout}>
        <div className={styles.content}>
          <Reveal enabled={appReady}><p className={styles.eyebrow}>PROFILE.init() / {hero.badge}</p></Reveal>
          <Reveal enabled={appReady} delay={0.08}>
            <h1 className={styles.title}>
              <span>Jesús</span>
              <span>Adolfo</span>
              <span className={styles.gold}>
                {"Márquez".split("").map((letter, index) => (
                  <i key={`${letter}-${index}`} className={styles.letter} style={{ "--letter-delay": `${index * 90}ms` }}>{letter}</i>
                ))}
                <i className={styles.typingCursor} aria-hidden="true" />
              </span>
            </h1>
          </Reveal>
          <Reveal enabled={appReady} delay={0.16}><p className={styles.statement}>{language === "en" ? "Building digital systems that actually work." : "Construyendo sistemas digitales que realmente funcionan."}</p></Reveal>
          <Reveal enabled={appReady} delay={0.22}><p className={styles.description}>{hero.description}</p></Reveal>
          <Reveal enabled={appReady} delay={0.28}>
            <div className={styles.actions}>
              <a href="#projects" className={styles.primary}>{hero.primaryCta.label}<ArrowRight aria-hidden="true" size={17} /></a>
              <ResumeMenu />
            </div>
          </Reveal>
        </div>

        <Reveal enabled={appReady} delay={0.18} className={styles.visualReveal}>
          <div ref={visualRef} className={styles.visual}>
            <div className={styles.frameLabel}>FULL STACK DEVELOPER / 001</div>
            <img src={heroImg} alt="Jesús Adolfo Márquez Trejo" className={styles.image} />
            <div className={styles.imageShade} aria-hidden="true" />
            <div className={styles.status}><i aria-hidden="true" /><span>{language === "en" ? "Open to discussing new collaborations" : "Abierto a conversar sobre nuevas colaboraciones"}</span></div>
          </div>
        </Reveal>
      </div>

      <div className={styles.microDetails} aria-hidden="true">
        {microDetails.map((detail) => <span key={detail}>{detail}</span>)}
      </div>
      <div className={styles.metadata}>
        {["React", "Node.js", "PostgreSQL", language === "en" ? "3+ Years" : "3+ Años", language === "en" ? "8+ Systems" : "8+ Sistemas"].map((item) => <span key={item}>{item}</span>)}
      </div>
    </section>
  );
};

export default HeroSection;
