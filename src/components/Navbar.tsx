import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf, ShoppingCart, User, MessageCircle } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  if (isLanding) return null;

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-navbar sticky top-0 z-50 px-4 py-3"
    >
      <div className="max-w-md mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground">FarmBroker</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/marketplace">
            <motion.div whileTap={{ scale: 0.95 }} className="p-2 rounded-xl hover:bg-muted transition-colors">
              <ShoppingCart className="w-5 h-5 text-foreground" />
            </motion.div>
          </Link>
          <Link to="/chat/1">
            <motion.div whileTap={{ scale: 0.95 }} className="p-2 rounded-xl hover:bg-muted transition-colors">
              <MessageCircle className="w-5 h-5 text-foreground" />
            </motion.div>
          </Link>
          <Link to="/vendor/dashboard">
            <motion.div whileTap={{ scale: 0.95 }} className="p-2 rounded-xl hover:bg-muted transition-colors">
              <User className="w-5 h-5 text-foreground" />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
