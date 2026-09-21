import { motion as Motion } from "framer-motion";

const ParallaxLayer = ({ children, className = "", duration = 8 }) => {
  return (
    <Motion.div
      className={className}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    >
      {children}
    </Motion.div>
  );
};

export default ParallaxLayer;
