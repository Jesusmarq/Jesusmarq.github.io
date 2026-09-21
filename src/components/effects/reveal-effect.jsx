import { motion as Motion, useReducedMotion } from "framer-motion";

const Reveal = ({ children, delay = 0, className = "", y = 40, enabled = true }) => {
  const reduceMotion = useReducedMotion();
  const hidden = { opacity: 0, y: reduceMotion ? 0 : y };
  const visible = { opacity: 1, y: 0 };

  return (
    <Motion.div
      className={className}
      initial={hidden}
      whileInView={enabled ? visible : hidden}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </Motion.div>
  );
};

export default Reveal;
