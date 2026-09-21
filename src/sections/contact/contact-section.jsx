import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Reveal from "../../components/effects/reveal-effect";
import ResumeMenu from "../../components/ui/resume-menu";
import { siteConfig } from "../../data/site";
import { useLanguage } from "../../context/language-context";
import styles from "./contact-section.module.css";

const content = {
  en: { eyebrow:"CONTACT.open() / Open channel", lineOne:"Have something", lineTwo:"worth building?", action:"Let's make it real.", status:"Open to discussing new collaborations", email:"Email" },
  es: { eyebrow:"CONTACT.open() / Canal abierto", lineOne:"¿Tienes algo", lineTwo:"que vale construir?", action:"Hagámoslo realidad.", status:"Abierto a conversar sobre nuevas colaboraciones", email:"Correo" },
};

const ContactSection = () => {
  const { language } = useLanguage();
  const text = content[language] || content.en;
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  const reduceMotion = useReducedMotion();
  const emailAddress = siteConfig.contact.emailHref.replace("mailto:", "");
  const links = [
    { label:"GitHub", href:siteConfig.contact.github, icon:FaGithub },
    { label:"LinkedIn", href:siteConfig.contact.linkedin, icon:FaLinkedinIn },
    { label:"Website", href:siteConfig.contact.website, icon:null },
  ].filter((item) => item.href);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async (event) => {
    event.preventDefault();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const input = document.createElement("textarea");
        input.value = emailAddress;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
      }
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = siteConfig.contact.emailHref;
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.backdrop} aria-hidden="true">LET&apos;S BUILD.</div>
      <div className={styles.container}>
        <Reveal>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <h2><span>{text.lineOne}</span><span>{text.lineTwo}</span><strong>{text.action}</strong></h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className={styles.contactRow}>
            <a className={styles.email} href={siteConfig.contact.emailHref} onClick={copyEmail}>
              {emailAddress}<ArrowUpRight aria-hidden="true" size={20} />
              <AnimatePresence>
                {copied ? (
                  <Motion.span
                    role="status"
                    className={styles.copyTooltip}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                  >
                    {language === "en" ? "EMAIL COPIED" : "EMAIL COPIADO"}
                  </Motion.span>
                ) : null}
              </AnimatePresence>
            </a>
            <div className={styles.status}><i aria-hidden="true" />{text.status}</div>
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <div className={styles.links}>
            {links.map(({ label, href, icon:Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer">{Icon ? <Icon aria-hidden="true" /> : null}<span>{label}</span><ArrowUpRight aria-hidden="true" size={15} /></a>)}
            <ResumeMenu />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
