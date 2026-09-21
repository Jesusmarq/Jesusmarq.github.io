const GlowOrb = ({ className = "" }) => {
  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-amber-300/10 blur-3xl ${className}`}
    />
  );
};

export default GlowOrb;
