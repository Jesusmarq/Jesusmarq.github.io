import { siteConfig } from "../../data/site";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/25">
      <div className="section-container flex flex-col gap-4 py-8 text-xs uppercase tracking-[0.22em] text-white/35 md:flex-row md:items-center md:justify-between">
        <span>{siteConfig.name}</span>
        <span>Engineered in the interface.</span>
        <div className="flex items-center gap-6">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-amber-300"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-amber-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
