import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./portfolio-preloader.module.css";

/* ============================================================================
 *  COMPONENTE: Preloader.jsx
 *  Objetivo: pantalla inicial premium antes de mostrar el portafolio
 * ========================================================================== */

const loadingMessages = [
  "Initializing interface...",
  "Loading portfolio modules...",
  "Rendering visual systems...",
  "System ready",
];

const Preloader = ({ onFinish }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      const readyTimer = window.setTimeout(() => {
        setProgress(100);
        setMessageIndex(loadingMessages.length - 1);
      }, 0);
      return () => window.clearTimeout(readyTimer);
    }

    const progressTimer = setInterval(() => {
      setProgress((current) => {
        if (current >= 100) return 100;
        return current + 2;
      });
    }, 45);

    return () => clearInterval(progressTimer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const messageTimer = setInterval(() => {
      setMessageIndex((current) => {
        if (current >= loadingMessages.length - 1) return current;
        return current + 1;
      });
    }, 650);

    return () => clearInterval(messageTimer);
  }, [reduceMotion]);

  useEffect(() => {
    if (progress < 100) return;

    const leaveTimer = setTimeout(() => {
      setIsLeaving(true);
    }, reduceMotion ? 20 : 450);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, reduceMotion ? 100 : 1050);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(finishTimer);
    };
  }, [progress, onFinish, reduceMotion]);

  return (
    <div className={`${styles.preloader} ${isLeaving ? styles.leaving : ""}`}>
      <div className={styles.circuitLayer}>
        {Array.from({ length: 10 }).map((_, index) => (
          <span
            key={`preloader-light-${index}`}
            className={`${styles.light} ${styles[`light${index + 1}`]}`}
          />
        ))}

        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={`preloader-node-${index}`}
            className={`${styles.node} ${styles[`node${index + 1}`]}`}
          />
        ))}
      </div>

      <div className={styles.panel}>
        <div className={styles.logoWrap}>
          <span className={styles.logo}>JAMT DEV</span>
          <span className={styles.code}>{"</>"}</span>
        </div>

        <div className={styles.scanner}>
          <span />
        </div>

        <p className={styles.message}>{loadingMessages[messageIndex]}</p>

        <div className={styles.progressWrap}>
          <div className={styles.progressTrack}>
            <span style={{ width: `${progress}%` }} />
          </div>

          <span className={styles.percent}>{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
