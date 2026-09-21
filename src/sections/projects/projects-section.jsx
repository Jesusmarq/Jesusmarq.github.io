import SectionTitle from "../../components/ui/section-title";
import Reveal from "../../components/effects/reveal-effect";
import ProjectCard from "./project-card";
import { projects, projectsSectionContent } from "../../data/projects";
import { useLanguage } from "../../context/language-context";
import styles from "./projects-section.module.css";

/* ============================================================================
 *  SECCION: ProjectsSection.jsx
 *  Objetivo: sección de proyectos con soporte bilingüe y rutas internas
 * ========================================================================== */

const ProjectsSection = () => {
  const { language } = useLanguage();

  const content = projectsSectionContent[language] || projectsSectionContent.en;

  const featuredProject = projects.find((project) => project.featured);
  const secondaryProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <SectionTitle
            eyebrow={content.eyebrow}
            title={content.title}
            highlight={content.highlight}
          />
        </Reveal>

        {featuredProject ? (
          <div className={styles.featuredWrap}>
            <Reveal>
              <ProjectCard
                project={featuredProject}
                featured={featuredProject.featured}
                language={language}
                detailProjectLabel={content.detailProject}
                visitProjectLabel={content.visitProject}
                number={1}
              />
            </Reveal>
          </div>
        ) : null}

        {secondaryProjects.length > 0 ? (
          <div className={styles.projectList}>
            {secondaryProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <ProjectCard
                  project={project}
                  featured={project.featured}
                  language={language}
                  detailProjectLabel={content.detailProject}
                  visitProjectLabel={content.visitProject}
                  number={index + 2}
                  reversed={index % 2 === 1}
                />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default ProjectsSection;
