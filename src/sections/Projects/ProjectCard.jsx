import { Link } from "react-router-dom";

/* ============================================================================
 *  COMPONENTE: ProjectCard.jsx
 *  Objetivo: tarjeta visual de proyecto con navegación interna y enlace público
 * ========================================================================== */

const getTranslatedValue = (value, language) => {
  if (!value) return "";

  if (typeof value === "string") return value;

  return value[language] || value.en || value.es || "";
};

const ProjectCard = ({
  project,
  featured = false,
  language = "en",
  detailProjectLabel = "View Details",
  visitProjectLabel = "Visit Website",
}) => {
  const {
    category,
    title,
    description,
    tech = [],
    role,
    externalUrl,
    image,
    slug,
  } = project;

  const translatedCategory = getTranslatedValue(category, language);
  const translatedTitle = getTranslatedValue(title, language);
  const translatedDescription = getTranslatedValue(description, language);

  const detailUrl = `/projects/${slug}`;

  return (
    <article
      className={`group relative overflow-hidden rounded-[10px] border border-white/10 bg-[#121821] transition duration-500 hover:-translate-y-1 hover:border-amber-300/25 hover:shadow-[0_0_42px_rgba(188,149,91,0.12)] ${
        featured ? "min-h-[360px] md:col-span-2" : "min-h-[270px]"
      }`}
    >
      <div className="absolute inset-0">
        {image ? (
          <img
            src={image}
            alt={translatedTitle}
            className="h-full w-full object-cover object-center opacity-80 brightness-110 contrast-110 saturate-125 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
          />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,#17202b,#070b12)]" />
        )}

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,8,22,0.88)_0%,rgba(5,8,22,0.58)_38%,rgba(5,8,22,0.28)_70%,rgba(5,8,22,0.42)_100%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.10)_0%,rgba(5,8,22,0.22)_48%,rgba(5,8,22,0.55)_100%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(188,149,91,0.18),transparent_30%)]" />
      </div>

      <div
        className={`relative z-10 flex h-full flex-col justify-end ${
          featured ? "p-8 md:p-10" : "p-6"
        }`}
      >
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
          {translatedCategory}
        </p>

        <h3
          className={`font-black uppercase leading-none text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] ${
            featured ? "text-4xl md:text-5xl" : "text-2xl"
          }`}
        >
          {translatedTitle}
        </h3>

        <p
          className={`mt-4 text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] ${
            featured ? "max-w-xl text-base leading-7" : "text-sm leading-6"
          }`}
        >
          {translatedDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={detailUrl}
            aria-label={`${detailProjectLabel}: ${translatedTitle}`}
            className="inline-flex rounded-full border border-amber-300/25 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 transition hover:bg-amber-300/10 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
          >
            {detailProjectLabel}
          </Link>

          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${visitProjectLabel}: ${translatedTitle}`}
              className="inline-flex rounded-full border border-white/15 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 transition hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              {visitProjectLabel}
            </a>
          ) : null}
        </div>

        {role ? (
          <span className="absolute right-5 top-5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur">
            {role}
          </span>
        ) : null}
      </div>
    </article>
  );
};

export default ProjectCard;