import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Leaf, ArrowRight, Zap, Shield, Globe, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { useState } from "react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const features = [
  { icon: Zap, title: "AI-Powered Quality", desc: "Real-time freshness scoring using machine learning" },
  { icon: Shield, title: "Verified Farms", desc: "Every vendor is verified for quality standards" },
  { icon: Globe, title: "Multi-Language Voice", desc: "List produce in your local language with Agri-Voice™" },
];

const Landing = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent relative overflow-x-hidden">
      <CyberneticGridShader />
      
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-52 text-center md:text-left grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-24 h-24 rounded-[2rem] bg-primary mx-auto md:mx-0 flex items-center justify-center glow-primary shadow-2xl shadow-primary/20"
            >
              <Leaf className="w-12 h-12 text-primary-foreground" />
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold text-foreground leading-[1.1]">
              Direct From Farms.<br />
              <span className="text-primary">No Middlemen.</span>
            </h1>
            <p className="text-muted-foreground text-xl md:text-2xl leading-relaxed max-w-xl">
              AI-powered marketplace connecting farmers directly with restaurants & retailers.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button onClick={() => openAuth("signup")} className="w-full sm:w-auto">
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="w-full sm:w-auto rounded-full px-10 py-8 text-xl font-heading font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all shadow-xl shadow-primary/20">
                    Get Started <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </motion.div>
              </button>
              <Link to="/marketplace" className="w-full sm:w-auto">
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-10 py-8 text-xl font-heading font-semibold border-2">
                    Browse Marketplace
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
            <div className="relative glass-card overflow-hidden rounded-[3rem] border-primary/20 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Farm Fresh" 
                className="w-full h-auto object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 py-32 space-y-20">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">Empowering the Modern Farmer</h2>
          <p className="text-muted-foreground text-lg">We provide the tools and technology to make agriculture more profitable and sustainable.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-10 flex flex-col items-center md:items-start text-center md:text-left gap-8 hover:border-primary/50 transition-all duration-500 group"
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                <f.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Testimonials Section */}
      <AnimatedTestimonials
        title="What People Say"
        subtitle="Real stories from our network of farmers and retail partners across the globe."
        badgeText="Trusted by 5,000+ Farmers"
        testimonials={[
          {
            id: 1,
            name: "Rajesh Kumar",
            role: "Organic Farmer",
            company: "Green Valley Farms",
            content: "FarmBroker changed my life. I now get 30% more for my tomatoes without dealing with middlemen. The AI quality score is a game changer for transparency.",
            rating: 5,
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
          },
          {
            id: 2,
            name: "Sarah Chen",
            role: "Supply Chain Manager",
            company: "FreshMart Retail",
            content: "The AI quality score is incredibly accurate. I've reduced my inventory waste by nearly 40%. Sourcing direct from farms has never been this efficient.",
            rating: 5,
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
          },
          {
            id: 3,
            name: "Vikram Singh",
            role: "Restaurant Owner",
            company: "The Spice Garden",
            content: "Our customers can taste the difference. FarmBroker helps us source the highest quality spices and produce with full traceability and fair pricing.",
            rating: 5,
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
          },
        ]}
        trustedCompanies={["Whole Foods", "BigBasket", "Reliance Fresh", "Walmart", "Zomato"]}
      />

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-32 mb-32 text-center space-y-12">
        <h2 className="text-5xl md:text-7xl font-heading font-bold text-foreground leading-tight max-w-4xl mx-auto">
          Ready to SOW the seeds of <span className="text-primary underline underline-offset-8">success</span>?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Join the 5,000+ members already transforming their agricultural businesses.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button onClick={() => openAuth("signup")}>
            <Button size="lg" className="rounded-full px-12 py-8 text-xl font-heading font-bold bg-primary text-primary-foreground hover:scale-105 transition-transform">
              Join as Farmer
            </Button>
          </button>
          <button onClick={() => openAuth("signup")}>
            <Button size="lg" variant="outline" className="rounded-full px-12 py-8 text-xl font-heading font-bold border-2 hover:bg-muted transition-colors">
              Join as Retailer
            </Button>
          </button>
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode}
      />

      <Footer />
    </div>
  );
};

export default Landing;
