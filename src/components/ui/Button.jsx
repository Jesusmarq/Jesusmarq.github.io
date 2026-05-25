import { cn } from "../../lib/utils";

const variants = {
  primary:
    "bg-amber-400 text-black hover:bg-amber-300 border border-amber-300/20 shadow-[0_0_30px_rgba(212,169,107,0.18)]",
  secondary:
    "border border-white/12 bg-white/5 text-white hover:bg-white/10 hover:border-amber-300/30",
};

const Button = ({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) => {
  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] transition duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
