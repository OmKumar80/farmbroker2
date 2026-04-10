import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Tractor, Store, ArrowRight } from "lucide-react";

const roles = [
  { label: "I am a Farmer", icon: Tractor, desc: "List & sell your produce directly", to: "/vendor/dashboard", color: "primary" },
  { label: "I am a Buyer", icon: Store, desc: "Source fresh produce at farm prices", to: "/marketplace", color: "secondary" },
];

const Login = () => (
  <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 -z-10" />
    <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-50" />

    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg space-y-10 text-center">
      <div className="space-y-4">
        <div className="w-20 h-20 rounded-3xl bg-primary mx-auto flex items-center justify-center glow-primary mb-6">
          <Tractor className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">Welcome to <span className="text-primary">FarmBroker</span></h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto">Connecting direct from source to your storefront. Choose your path to begin.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {roles.map((role, i) => (
          <motion.div key={role.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.15 }}>
            <Link to={role.to}>
              <motion.div
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.02 }}
                className={`glass-card p-8 md:p-10 flex items-center gap-6 cursor-pointer border-2 border-transparent hover:border-primary/30 transition-all duration-300 group shadow-xl hover:shadow-primary/10`}
              >
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-colors ${role.color === "primary" ? "bg-primary/10 group-hover:bg-primary text-primary group-hover:text-primary-foreground" : "bg-accent/10 group-hover:bg-accent text-accent group-hover:text-accent-foreground"}`}>
                  <role.icon className={`w-8 h-8 md:w-10 md:h-10`} />
                </div>
                <div className="text-left flex-1 space-y-1">
                  <h3 className="font-heading font-bold text-foreground text-xl md:text-2xl">{role.label}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">{role.desc}</p>
                </div>
                <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-2 transition-all" />
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
      
      <p className="text-sm text-muted-foreground pt-4">
        By continuing, you agree to our <span className="text-primary font-semibold cursor-pointer underline underline-offset-4">Terms of Service</span> and <span className="text-primary font-semibold cursor-pointer underline underline-offset-4">Privacy Policy</span>.
      </p>
    </motion.div>
  </div>
);

export default Login;
