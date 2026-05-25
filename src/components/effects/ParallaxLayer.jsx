import { motion } from "framer-motion";

const ParallaxLayer = ({ children, className = "", duration = 8 }) => {
  return (
    <motion.div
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
    </motion.div>
  );
};

export default ParallaxLayer;
