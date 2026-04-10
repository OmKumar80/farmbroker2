import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Tractor, Store, ArrowRight } from "lucide-react";

const roles = [
  { label: "I am a Farmer", icon: Tractor, desc: "List & sell your produce directly", to: "/vendor/dashboard", color: "primary" },
  { label: "I am a Buyer", icon: Store, desc: "Source fresh produce at farm prices", to: "/marketplace", color: "secondary" },
];

const Login = () => (
  <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-8 text-center">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground">Welcome to FarmBroker</h1>
        <p className="text-muted-foreground mt-2">Choose your role to continue</p>
      </div>
      <div className="space-y-4">
        {roles.map((role, i) => (
          <motion.div key={role.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.15 }}>
            <Link to={role.to}>
              <motion.div
                whileTap={{ scale: 0.97 }}
                whileHover={{ scale: 1.02 }}
                className={`glass-card p-6 flex items-center gap-4 cursor-pointer border-2 border-transparent hover:border-${role.color} transition-colors`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${role.color === "primary" ? "bg-primary/10" : "bg-accent/10"}`}>
                  <role.icon className={`w-7 h-7 ${role.color === "primary" ? "text-primary" : "text-accent"}`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-heading font-semibold text-foreground text-lg">{role.label}</h3>
                  <p className="text-sm text-muted-foreground">{role.desc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
);

export default Login;
