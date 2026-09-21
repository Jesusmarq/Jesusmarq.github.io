import { useMemo, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import styles from "./project-gallery.module.css";

const ProjectGallery = ({ images = [], title, transitionName }) => {
  const reduceMotion = useReducedMotion();
  const gallery = useMemo(
    () => images.filter(Boolean).map((image, index) => (
      typeof image === "string" ? { src: image, alt: `${title} ${index + 1}` } : image
    )),
    [images, title],
  );
  const [activeIndex, setActiveIndex] = useState(0);

  if (!gallery.length) return <div className={styles.fallback} />;
  const safeIndex = Math.min(activeIndex, gallery.length - 1);

  const selectRelative = (direction) => {
    setActiveIndex((current) => (current + direction + gallery.length) % gallery.length);
  };

  return (
    <div
      className={styles.gallery}
      style={{ viewTransitionName: transitionName }}
      tabIndex={gallery.length > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") selectRelative(-1);
        if (event.key === "ArrowRight") selectRelative(1);
      }}
      aria-label={`${title} gallery`}
    >
      <div className={styles.stage}>
        <AnimatePresence mode="wait" initial={false}>
          <Motion.img
            key={gallery[safeIndex].src}
            src={gallery[safeIndex].src}
            alt={gallery[safeIndex].alt || title}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.005 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
          />
        </AnimatePresence>
      </div>

      {gallery.length > 1 ? (
        <div className={styles.thumbnails} aria-label="Gallery images">
          {gallery.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              className={index === safeIndex ? styles.active : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === safeIndex}
            >
              <img src={image.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ProjectGallery;
