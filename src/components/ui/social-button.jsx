const SocialButton = ({ href, children, label }) => {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition duration-300 hover:border-amber-300/40 hover:bg-white/10 hover:text-amber-300"
    >
      {children}
    </a>
  );
};

export default SocialButton;
