import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AIScoreBadge = ({ score, size = "sm" }: { score: number; size?: "sm" | "lg" }) => {
  const isLarge = size === "lg";

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="relative"
    >
      <div className={`absolute inset-0 rounded-full ai-badge-glow opacity-40 blur-sm`} />
      <div
        className={`relative ai-badge-glow text-primary-foreground font-heading font-bold flex items-center gap-1 rounded-full ${
          isLarge ? "px-4 py-2 text-lg" : "px-2.5 py-1 text-xs"
        }`}
      >
        <Sparkles className={isLarge ? "w-5 h-5" : "w-3 h-3"} />
        <span>{score}/10</span>
      </div>
      <div className="absolute inset-0 rounded-full shimmer" />
    </motion.div>
  );
};

export default AIScoreBadge;
