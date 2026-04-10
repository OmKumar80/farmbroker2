import { motion } from "framer-motion";
import { Sprout, Package, CheckCircle2 } from "lucide-react";

const steps = [
  { label: "Harvesting", icon: Sprout, done: true },
  { label: "Ready for Pickup", icon: Package, done: true },
  { label: "Delivered", icon: CheckCircle2, done: false },
];

const OrderTimeline = () => (
  <div className="space-y-0">
    {steps.map((step, i) => (
      <motion.div
        key={step.label}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.2 }}
        className="flex items-start gap-4"
      >
        <div className="flex flex-col items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            <step.icon className="w-5 h-5" />
          </div>
          {i < steps.length - 1 && (
            <div className={`w-0.5 h-10 ${step.done ? "bg-primary" : "bg-muted"}`} />
          )}
        </div>
        <div className="pt-2">
          <p className={`font-heading font-semibold ${step.done ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</p>
          <p className="text-xs text-muted-foreground">{step.done ? "Completed" : "Pending"}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

export default OrderTimeline;
