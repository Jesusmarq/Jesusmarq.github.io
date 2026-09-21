import { Link, useParams } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import MainLayout from "../components/layout/main-layout";
import ProjectGallery from "../components/ui/project-gallery";
import { projects } from "../data/projects";
import { useLanguage } from "../context/language-context";

/* ============================================================================
 *  PAGINA: ProjectDetailPage.jsx
 *  Objetivo: mostrar una vista individual para explicar cada proyecto
 * ========================================================================== */

const getTranslatedValue = (value, language) => {
  if (!value) return "";

  if (typeof value === "string") return value;

  return value[language] || value.en || value.es || "";
};

const normalizeSlug = (value) => {
  return String(value || "")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const asParagraphs = (value) => {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
};

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const { language, isEnglish } = useLanguage();
  const reduceMotion = useReducedMotion();
  const entry = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  const project = projects.find((item) => {
    const projectSlug = item.slug || normalizeSlug(getTranslatedValue(item.title, "en"));
    return projectSlug === slug;
  });

  if (!project) {
    return (
      <MainLayout showScrollRail={false} trackSections={false}>
        <section className="section-container flex min-h-[70vh] items-center justify-center py-24">
          <div className="max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
              {isEnglish ? "Project not found" : "Proyecto no encontrado"}
            </p>

            <h1 className="text-4xl font-black uppercase leading-tight text-white md:text-6xl">
              {isEnglish ? "This project does not exist" : "Este proyecto no existe"}
            </h1>

            <p className="mt-6 text-base leading-7 text-white/60">
              {isEnglish
                ? "The project you are looking for may have changed or is no longer available."
                : "El proyecto que buscas pudo cambiar o ya no está disponible."}
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex rounded-full border border-amber-300/25 bg-black/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300 transition hover:bg-amber-300/10"
            >
              {isEnglish ? "Back to home" : "Volver al inicio"}
            </Link>
          </div>
        </section>
      </MainLayout>
    );
  }

  const title = getTranslatedValue(project.title, language);
  const category = getTranslatedValue(project.category, language);
  const description = getTranslatedValue(project.description, language);
  const detailDescription = getTranslatedValue(
    project.detailDescription || project.longDescription || project.description,
    language,
  );
  const overviewParagraphs = asParagraphs(
    getTranslatedValue(project.detailOverview, language) || description,
  );
  const detailSections = project.detailSections || [];
  const impactStatement = getTranslatedValue(project.impactStatement, language);
  const projectImages = project.images?.length ? project.images : project.image ? [project.image] : [];
  const supportsViewTransitions = typeof document.startViewTransition === "function" && !reduceMotion;

  return (
    <MainLayout showScrollRail={false} trackSections={false}>
      <section className="section-container py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Link
              to="/#projects"
              className="mb-8 inline-flex text-xs font-bold uppercase tracking-[0.22em] text-white/45 transition hover:text-amber-300"
            >
              {isEnglish ? "Back to projects" : "Volver a proyectos"}
            </Link>

            <Motion.p {...entry(0.04)} className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
              {category}
            </Motion.p>

            <Motion.h1 {...entry(0.1)} className="max-w-4xl text-5xl font-black uppercase leading-none text-white md:text-7xl">
              {title}
            </Motion.h1>

            <Motion.p {...entry(0.16)} className="mt-6 max-w-2xl text-base leading-8 text-white/70">
              {detailDescription}
            </Motion.p>

            <Motion.div {...entry(0.22)} className="mt-8 flex flex-wrap gap-2">
              {(project.tech || []).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </Motion.div>

            <Motion.div {...entry(0.28)} className="mt-10 flex flex-wrap gap-4">
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300 transition hover:bg-amber-300/15"
                >
                  {isEnglish ? "Visit public project" : "Visitar proyecto público"}
                </a>
              ) : null}

              <Link
                to="/"
                className="inline-flex rounded-full border border-white/10 bg-black/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-white/60 transition hover:border-white/20 hover:text-white"
              >
                {isEnglish ? "Home" : "Inicio"}
              </Link>
            </Motion.div>
          </div>

          <Motion.div {...entry(0.12)} initial={supportsViewTransitions ? false : entry(0.12).initial} className="relative">
            <ProjectGallery images={projectImages} title={title} transitionName={`project-image-${project.slug}`} />
            {project.role ? (
              <span className="pointer-events-none absolute right-5 top-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur">
                {project.role}
              </span>
            ) : null}
          </Motion.div>
        </div>

        <Motion.div {...entry(0.34)} className="mt-16 rounded-[14px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
            {isEnglish ? "Project overview" : "Resumen del proyecto"}
          </p>

          <div className="grid max-w-5xl gap-5">
            {overviewParagraphs.map((paragraph, index) => (
              <p key={`overview-${project.id}-${index}`} className="text-base leading-8 text-white/65">
                {paragraph}
              </p>
            ))}
          </div>
        </Motion.div>

        {detailSections.length ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {detailSections.map((section, index) => (
              <Motion.article
                key={section.id || `detail-section-${index}`}
                {...entry(0.4 + index * 0.06)}
                className={`${index === detailSections.length - 1 && detailSections.length % 2 ? "lg:col-span-2" : ""} rounded-[14px] border border-white/10 bg-white/[0.025] p-6 md:p-8`}
              >
                <h2 className="mb-5 text-xl font-black uppercase tracking-[-0.02em] text-white md:text-2xl">
                  {getTranslatedValue(section.title, language)}
                </h2>

                <div className="grid gap-5">
                  {asParagraphs(getTranslatedValue(section.paragraphs, language)).map((paragraph, paragraphIndex) => (
                    <p key={`${section.id || index}-${paragraphIndex}`} className="text-base leading-8 text-white/65">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Motion.article>
            ))}
          </div>
        ) : null}

        {impactStatement ? (
          <Motion.blockquote
            {...entry(0.4 + detailSections.length * 0.06)}
            className="mt-6 border-l-2 border-amber-300 bg-amber-300/[0.055] px-6 py-7 text-xl font-bold leading-8 text-white/90 md:px-8 md:text-2xl md:leading-9"
          >
            {impactStatement}
          </Motion.blockquote>
        ) : null}
      </section>
    </MainLayout>
  );
};

export default ProjectDetailPage;
