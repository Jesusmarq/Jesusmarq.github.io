import { cn } from "../../lib/utils";

const GlassCard = ({ className = "", children }) => {
  return (
    <div
      className={cn(
        "glass-surface soft-border rounded-[28px] gold-glow",
        className
      )}
    >
      {children}
    </div>
  );
};

export default GlassCard;
