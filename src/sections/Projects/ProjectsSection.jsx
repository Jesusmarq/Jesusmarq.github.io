import SectionTitle from "../../components/ui/SectionTitle";
import Reveal from "../../components/effects/Reveal";
import ProjectCard from "./ProjectCard";
import { projects, projectsSectionContent } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";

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
    <section
      id="projects"
      className="section-shell border-b border-white/10 py-24"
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

        {featuredProject ? (
          <div className="mt-14">
            <Reveal>
              <ProjectCard
                project={featuredProject}
                featured={featuredProject.featured}
                language={language}
                detailProjectLabel={content.detailProject}
                visitProjectLabel={content.visitProject}
              />
            </Reveal>
          </div>
        ) : null}

        {secondaryProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {secondaryProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <ProjectCard
                  project={project}
                  featured={project.featured}
                  language={language}
                  detailProjectLabel={content.detailProject}
                  visitProjectLabel={content.visitProject}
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