import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import useViewTransitionNavigate from "../../hooks/use-view-transition-navigate";
import styles from "./projects-section.module.css";

const translated = (value, language) => typeof value === "string" ? value : value?.[language] || value?.en || value?.es || "";

const ProjectCard = ({ project, featured = false, reversed = false, language = "en", detailProjectLabel = "View Details", visitProjectLabel = "Visit Website", number }) => {
  const title = translated(project.title, language);
  const category = translated(project.category, language);
  const description = translated(project.description, language);
  const detailUrl = `/projects/${project.slug}`;
  const navigateWithTransition = useViewTransitionNavigate();
  const preloadDetail = () => import("../../pages/project-detail-page");
  const openDetail = async (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    await preloadDetail();
    navigateWithTransition(detailUrl);
  };

  return (
    <article className={`${styles.project} ${featured ? styles.featured : ""} ${reversed ? styles.reversed : ""}`}>
      <Link to={detailUrl} onClick={openDetail} onPointerEnter={preloadDetail} onFocus={preloadDetail} style={{ viewTransitionName: `project-image-${project.slug}` }} className={styles.media} aria-label={`${detailProjectLabel}: ${title}`}>
        <img src={project.image} alt={`${title} project interface`} loading={featured ? "eager" : "lazy"} />
        <span className={styles.viewLabel}>{language === "en" ? "View" : "Ver"} <ArrowUpRight aria-hidden="true" size={14} /></span>
      </Link>
      <div className={styles.projectContent}>
        <div className={styles.projectTopline}>
          <span>{String(number).padStart(2, "0")} / {featured ? "FEATURED PROJECT" : category}</span>
          <span>{category}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <dl className={styles.facts}>
          <div><dt>{language === "en" ? "Role" : "Rol"}</dt><dd>{project.role}</dd></div>
          <div><dt>Stack</dt><dd>{project.tech.join(" · ")}</dd></div>
        </dl>
        <div className={styles.projectActions}>
          <Link to={detailUrl} onClick={openDetail} onPointerEnter={preloadDetail} onFocus={preloadDetail} className={styles.detail}>{featured ? (language === "en" ? "Explore Case Study" : "Explorar Caso") : detailProjectLabel}<ArrowRight aria-hidden="true" size={15} /></Link>
          {project.externalUrl ? <a href={project.externalUrl} target="_blank" rel="noreferrer" className={styles.external}>{visitProjectLabel}<ArrowUpRight aria-hidden="true" size={14} /></a> : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
