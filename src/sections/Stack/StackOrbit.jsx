import styles from "./StackOrbit.module.css";

/* ============================================================================
 *  COMPONENTE: StackOrbit
 *  Objetivo: visualización futurista tipo constelación del stack tecnológico
 * ========================================================================== */

const StackOrbit = ({ groups, language }) => {
  const technologies = groups.flatMap((group) =>
    group.items.map((item, index) => ({
      label: item,
      groupId: group.id,
      group: group.title[language] || group.title.en,
      delay: index * 0.22,
    }))
  );

  return (
    <div className={styles.orbitSection}>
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

        <div className={styles.centerCore}>
          <span className={styles.centerMini}>FULL STACK</span>
          <h3>
            SYSTEM
            <span>ARCHITECT</span>
          </h3>
          <div className={styles.corePulse} />
        </div>

        {technologies.map((tech, index) => {
          const angle = (360 / technologies.length) * index;
          const radiusX = index % 2 === 0 ? 460 : 610;
          const radiusY = index % 2 === 0 ? 210 : 300;

          return (
            <div
              key={`${tech.label}-${index}`}
              className={`${styles.techNode} ${styles[tech.groupId]}`}
              style={{
                "--angle": `${angle}deg`,
                "--radius-x": `${radiusX}px`,
                "--radius-y": `${radiusY}px`,
                "--delay": `${tech.delay}s`,
              }}
            >
              <span>{tech.label}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.categories}>
        {groups.map((group, index) => (
          <div
            key={group.id}
            className={`${styles.category} ${styles[group.id]}`}
            style={{ animationDelay: `${index * 0.16}s` }}
          >
            <group.icon size={18} />
            <span>{group.title[language] || group.title.en}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StackOrbit;