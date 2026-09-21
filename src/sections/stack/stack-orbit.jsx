import { useEffect, useRef, useState } from "react";
import styles from "./stack-orbit.module.css";

/* ============================================================================
 *  COMPONENTE: StackOrbit
 *  Objetivo: visualización futurista tipo constelación del stack tecnológico
 * ========================================================================== */

const orbitRings = [
  {
    capacity: 8,
    radiusX: "clamp(220px, 15vw, 420px)",
    radiusY: "clamp(145px, 9vw, 215px)",
    offset: -90,
  },
  {
    capacity: 12,
    radiusX: "clamp(360px, 24vw, 690px)",
    radiusY: "clamp(235px, 15vw, 350px)",
    offset: -77,
  },
  {
    capacity: 15,
    radiusX: "clamp(490px, 33vw, 950px)",
    radiusY: "clamp(315px, 21vw, 475px)",
    offset: -98,
  },
  {
    capacity: Number.POSITIVE_INFINITY,
    radiusX: "clamp(590px, calc(50vw - 170px), 1320px)",
    radiusY: "clamp(380px, 26vw, 590px)",
    offset: -50,
  },
];

const getOrbitPosition = (index, total) => {
  let ringStart = 0;

  for (const ring of orbitRings) {
    const remaining = total - ringStart;
    const ringSize = Math.min(ring.capacity, remaining);

    if (index < ringStart + ringSize) {
      const positionInRing = index - ringStart;
      const angle = ring.offset + (360 / ringSize) * positionInRing;

      return {
        angle,
        radiusX: ring.radiusX,
        radiusY: ring.radiusY,
      };
    }

    ringStart += ringSize;
  }

  return { angle: 0, radiusX: "0px", radiusY: "0px" };
};

const laptopOrbitRings = [
  {
    capacity: 9,
    radiusX: "clamp(205px, 17vw, 270px)",
    radiusY: "clamp(125px, 10vw, 150px)",
    offset: 8,
  },
  {
    capacity: 12,
    radiusX: "clamp(325px, 26vw, 410px)",
    radiusY: "clamp(195px, 15.5vw, 230px)",
    offset: 3,
  },
  {
    capacity: 15,
    radiusX: "clamp(435px, 34vw, 545px)",
    radiusY: "clamp(270px, 21.5vw, 320px)",
    offset: -142,
  },
  {
    capacity: Number.POSITIVE_INFINITY,
    radiusX: "clamp(520px, calc(50vw - 115px), 700px)",
    radiusY: "clamp(350px, 28vw, 400px)",
    offset: -179,
  },
];

const getLaptopPosition = (index, total) => {
  let ringStart = 0;

  for (const ring of laptopOrbitRings) {
    const remaining = total - ringStart;
    const ringSize = Math.min(ring.capacity, remaining);

    if (index < ringStart + ringSize) {
      const positionInRing = index - ringStart;

      return {
        angle: ring.offset + (360 / ringSize) * positionInRing,
        radiusX: ring.radiusX,
        radiusY: ring.radiusY,
      };
    }

    ringStart += ringSize;
  }

  return { angle: 0, radiusX: "0px", radiusY: "0px" };
};

const StackOrbit = ({ groups, language }) => {
  const rootRef = useRef(null);
  const [hoverGroup, setHoverGroup] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const activeGroup = hoverGroup || selectedGroup;
  const centerCopy = {
    frontend: { title: "FRONTEND", subtitle: "SPECIALIST", detail: "React ecosystem" },
    backend: { title: "BACKEND", subtitle: "SYSTEMS", detail: "Node & server logic" },
    data: { title: "DATA", subtitle: "LAYER", detail: "Structured persistence" },
    apis: { title: "APIs", subtitle: "INTEGRATIONS", detail: "Connected systems" },
    devops: { title: "DEVOPS", subtitle: "INFRA", detail: "Build to deployment" },
    architecture: { title: "SOFTWARE", subtitle: "ARCHITECTURE", detail: "Modular solutions" },
    design: { title: "UX/UI", subtitle: "DESIGN", detail: "Responsive experiences" },
    security: { title: "WEB", subtitle: "SECURITY", detail: "Protected access" },
    tools: { title: "DEV", subtitle: "TOOLS", detail: "Everyday workflow" },
    automation: { title: "PROCESS", subtitle: "AUTOMATION", detail: "Efficient operations" },
  };
  const current = activeGroup ? centerCopy[activeGroup] : { title: "SYSTEM", subtitle: "ARCHITECT", detail: "Full stack" };
  const technologies = groups.flatMap((group) =>
    group.items.map((item, index) => ({
      label: item,
      groupId: group.id,
      group: group.title[language] || group.title.en,
      delay: index * 0.22,
    }))
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08, rootMargin: "120px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const clearSelection = (event) => {
      if (!rootRef.current?.contains(event.target)) setSelectedGroup(null);
    };
    document.addEventListener("pointerdown", clearSelection);
    return () => document.removeEventListener("pointerdown", clearSelection);
  }, []);

  const toggleGroup = (event, groupId) => {
    event.stopPropagation();
    setSelectedGroup((currentGroup) => currentGroup === groupId ? null : groupId);
  };

  return (
    <div ref={rootRef} className={`${styles.orbitSection} ${isVisible ? "" : styles.paused}`}>
      <div className={styles.constellation} aria-hidden="true">
        {Array.from({ length: 34 }).map((_, index) => (
          <span
            key={`star-${index}`}
            className={`${styles.star} ${styles[`star${index + 1}`]}`}
          />
        ))}
      </div>

      <div className={styles.colorAura} aria-hidden="true" />
      <div className={styles.orbitContainer}>
        <div className={styles.orbitHalo} />
        <div className={styles.ringOne} />
        <div className={styles.ringTwo} />
        <div className={styles.ringThree} />

        <div className={styles.centerCore} aria-live="polite">
          <span className={styles.centerMini}>{current.detail}</span>
          <h3>
            {current.title}
            <span>{current.subtitle}</span>
          </h3>
          <div className={styles.corePulse} />
        </div>

        {technologies.map((tech, index) => {
          const { angle, radiusX, radiusY } = getOrbitPosition(index, technologies.length);
          const laptopPosition = getLaptopPosition(index, technologies.length);

          return (
            <button
              type="button"
              key={`${tech.label}-${index}`}
              className={`${styles.techNode} ${styles[tech.groupId]} ${activeGroup && activeGroup !== tech.groupId ? styles.dimmed : ""}`}
              onMouseEnter={() => setHoverGroup(tech.groupId)}
              onMouseLeave={() => setHoverGroup(null)}
              onFocus={() => setHoverGroup(tech.groupId)}
              onBlur={() => setHoverGroup(null)}
              onClick={(event) => toggleGroup(event, tech.groupId)}
              style={{
                "--angle": `${angle}deg`,
                "--radius-x": radiusX,
                "--radius-y": radiusY,
                "--laptop-angle": `${laptopPosition.angle}deg`,
                "--laptop-radius-x": laptopPosition.radiusX,
                "--laptop-radius-y": laptopPosition.radiusY,
              }}
              aria-label={`${tech.label}, ${tech.group}`}
            >
              <span className={styles.techFloat} style={{ "--delay": `${tech.delay}s` }}>
                <span className={styles.techChip}>{tech.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.categories}>
        {groups.map((group, index) => (
          <button
            type="button"
            key={group.id}
            className={`${styles.category} ${styles[group.id]} ${activeGroup === group.id ? styles.categoryActive : ""}`}
            onMouseEnter={() => setHoverGroup(group.id)}
            onMouseLeave={() => setHoverGroup(null)}
            onFocus={() => setHoverGroup(group.id)}
            onBlur={() => setHoverGroup(null)}
            onClick={(event) => toggleGroup(event, group.id)}
            aria-pressed={selectedGroup === group.id}
          >
            <span className={styles.categoryFloat} style={{ "--delay": `${index * 0.16}s` }}>
              <group.icon size={18} />
              <span>{group.title[language] || group.title.en}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StackOrbit;
