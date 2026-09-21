import SectionTitle from "../../components/ui/section-title";
import Reveal from "../../components/effects/reveal-effect";
import StackOrbit from "./stack-orbit";
import { stackGroups, stackSectionContent } from "../../data/stack";
import { useLanguage } from "../../context/language-context";

/* ============================================================================
 *  SECCION: StackSection.jsx
 *  Objetivo: stack futurista con visualización orbital de ancho completo
 * ========================================================================== */

const StackSection = () => {
  const { language } = useLanguage();

  const content = stackSectionContent[language] || stackSectionContent.en;

  return (
    <section
      id="stack"
      className="section-shell border-b border-white/10 pt-24 pb-16 overflow-hidden"
    >
      <div className="section-container">
        <Reveal>
          <SectionTitle
            eyebrow={content.eyebrow}
            title={content.title}
            highlight={content.highlight}
            centered
          />
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <StackOrbit groups={stackGroups} language={language} />
      </Reveal>
    </section>
  );
};

export default StackSection;
