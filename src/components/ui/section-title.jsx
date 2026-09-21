const SectionTitle = ({ eyebrow, title, highlight, centered = false }) => {
  return (
    <div className={centered ? "text-center" : "text-left"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.34em] text-amber-300/80">
          {eyebrow}
        </p>
      ) : null}

      <h2 className="text-4xl font-semibold uppercase tracking-tight text-white md:text-5xl">
        {title}{" "}
        {highlight ? (
          <span className="text-gradient-gold">{highlight}</span>
        ) : null}
      </h2>
    </div>
  );
};

export default SectionTitle;
