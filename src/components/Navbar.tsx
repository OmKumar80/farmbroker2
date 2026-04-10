import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, User, MessageCircle, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import AuthModal from "./AuthModal";

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 py-4 ${
          isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50 py-3" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-2xl text-foreground tracking-tight">FarmBroker</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/about" className={`font-medium hover:text-primary transition-colors ${location.pathname === '/about' ? 'text-primary' : 'text-foreground/70'}`}>About</Link>
            <Link to="/marketplace" className={`font-medium hover:text-primary transition-colors ${location.pathname === '/marketplace' ? 'text-primary' : 'text-foreground/70'}`}>Marketplace</Link>
            <Link to="/contact" className={`font-medium hover:text-primary transition-colors ${location.pathname === '/contact' ? 'text-primary' : 'text-foreground/70'}`}>Contact</Link>
            
            <div className="h-6 w-px bg-border/50 mx-2" />
            
            <div className="flex items-center gap-3">
              <Link to="/chat/1">
                <motion.div 
                  whileTap={{ scale: 0.95 }} 
                  whileHover={{ scale: 1.05 }}
                  className="p-3 rounded-xl bg-muted/50 hover:bg-primary/10 hover:text-primary transition-all relative"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                </motion.div>
              </Link>
              <button onClick={() => openAuth("login")}>
                <motion.div 
                  whileTap={{ scale: 0.95 }} 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                >
                  <User className="w-5 h-5" />
                  <span>Account</span>
                </motion.div>
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b border-border p-6 lg:hidden flex flex-col gap-6 shadow-2xl"
            >
              <Link to="/about" className="text-xl font-bold">About</Link>
              <Link to="/marketplace" className="text-xl font-bold">Marketplace</Link>
              <Link to="/contact" className="text-xl font-bold">Contact</Link>
              <hr className="border-border" />
              <button onClick={() => openAuth("login")} className="flex items-center gap-3 text-xl font-bold text-primary">
                <User className="w-6 h-6" />
                <span>Account</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode}
      />
    </>
  );
};

export default Navbar;
