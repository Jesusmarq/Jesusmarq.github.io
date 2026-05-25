const Badge = ({ children }) => {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/70">
      {children}
    </span>
  );
};

export default Badge;
