import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Leaf, ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Zap, title: "AI-Powered Quality", desc: "Real-time freshness scoring using machine learning" },
  { icon: Shield, title: "Verified Farms", desc: "Every vendor is verified for quality standards" },
  { icon: Globe, title: "Multi-Language Voice", desc: "List produce in your local language with Agri-Voice™" },
];

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Hero */}
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="relative max-w-md mx-auto px-6 pt-16 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-20 h-20 rounded-2xl bg-primary mx-auto flex items-center justify-center glow-primary"
          >
            <Leaf className="w-10 h-10 text-primary-foreground" />
          </motion.div>
          <h1 className="font-heading text-4xl font-extrabold text-foreground leading-tight">
            Direct From Farms.<br />
            <span className="text-primary">No Middlemen.</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            AI-powered marketplace connecting farmers directly with restaurants & retailers.
          </p>
          <Link to="/login">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="rounded-full px-8 py-6 text-lg font-heading font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </div>

    {/* Features */}
    <div className="max-w-md mx-auto px-6 pb-16 space-y-4">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.15 }}
          className="glass-card p-5 flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <f.icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Landing;
