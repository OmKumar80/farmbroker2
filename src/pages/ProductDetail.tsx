import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, MessageCircle, ShoppingCart, Sparkles, Droplets, Thermometer, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIScoreBadge from "@/components/AIScoreBadge";
import OrderTimeline from "@/components/OrderTimeline";
import { products } from "@/data/products";
import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";
import Footer from "@/components/Footer";

const qualityFactors = [
  { icon: Droplets, label: "Moisture Level", value: "Optimal", good: true },
  { icon: Thermometer, label: "Cold Chain", value: "Maintained", good: true },
  { icon: Clock, label: "Harvest Age", value: "< 12 hours", good: true },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <div className="p-24 text-center text-muted-foreground">Product not found</div>;

  return (
    <div className="min-h-screen bg-transparent relative pt-24">
      <CyberneticGridShader />
      
      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        <Link to="/marketplace" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-10 transition-all group">
          <div className="p-2 rounded-xl bg-muted/50 group-hover:bg-primary/10 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg">Back to Marketplace</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Image */}
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[400px] md:h-[600px] group border-4 border-white/10">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute top-8 right-8">
              <AIScoreBadge score={product.score} size="lg" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>

          {/* Right Column: Details */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl md:text-7xl font-extrabold text-foreground leading-tight tracking-tight">{product.name}</h1>
              <div className="flex items-center gap-3 text-muted-foreground text-lg">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="font-medium">{product.farm} · {product.location}</span>
              </div>
              <div className="pt-6">
                <span className="text-muted-foreground text-xl font-medium">Direct Farm Price</span>
                <p className="font-heading text-5xl md:text-7xl font-black text-primary mt-2">
                  ₹{product.price}<span className="text-2xl font-normal text-muted-foreground">/{product.unit}</span>
                </p>
              </div>
            </div>

            {/* AI Quality Analysis */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8 md:p-10 space-y-8 bg-card/30 backdrop-blur-xl border-white/20">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-primary/20 text-primary glow-primary">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-foreground">AI Intelligence</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hyper-spectral analysis of texture, color distribution, and moisture retention confirms peak freshness.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {qualityFactors.map((f, i) => (
                  <motion.div 
                    key={f.label} 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    transition={{ delay: 0.3 + i * 0.1 }} 
                    className="bg-background/40 p-6 rounded-[2rem] flex flex-col items-center text-center gap-3 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <f.icon className="w-7 h-7 text-primary" />
                    <span className="text-xs text-muted-foreground uppercase tracking-widest font-black">{f.label}</span>
                    <span className="text-lg font-bold text-foreground">{f.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Actions */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to={`/chat/${product.id}`} className="flex-1">
                  <motion.div whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" size="lg" className="w-full rounded-2xl py-10 text-xl font-heading font-bold border-2 hover:bg-muted transition-all">
                      <MessageCircle className="w-7 h-7 mr-3" /> Chat with Farmer
                    </Button>
                  </motion.div>
                </Link>
                <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button size="lg" className="w-full rounded-2xl py-10 text-xl font-heading font-bold bg-primary text-primary-foreground hover:scale-105 transition-all glow-primary shadow-2xl shadow-primary/30">
                    <ShoppingCart className="w-7 h-7 mr-3" /> Buy Fresh Now
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="glass-card p-10 md:p-16 bg-card/20 backdrop-blur-md">
            <h2 className="font-heading text-3xl md:text-4xl font-black text-foreground mb-10 text-center uppercase tracking-tighter">Supply Chain Visibility</h2>
            <OrderTimeline />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;

