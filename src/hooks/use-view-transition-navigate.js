import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "framer-motion";

const useViewTransitionNavigate = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  return (to, options) => {
    if (reduceMotion || typeof document.startViewTransition !== "function") {
      navigate(to, options);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => navigate(to, options));
    });
  };
};

export default useViewTransitionNavigate;
