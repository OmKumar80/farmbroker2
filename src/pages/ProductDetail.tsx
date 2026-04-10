import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, MessageCircle, ShoppingCart, Sparkles, Droplets, Thermometer, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIScoreBadge from "@/components/AIScoreBadge";
import OrderTimeline from "@/components/OrderTimeline";
import { products } from "@/data/products";

const qualityFactors = [
  { icon: Droplets, label: "Moisture Level", value: "Optimal", good: true },
  { icon: Thermometer, label: "Cold Chain", value: "Maintained", good: true },
  { icon: Clock, label: "Harvest Age", value: "< 12 hours", good: true },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <div className="p-8 text-center text-muted-foreground">Product not found</div>;

  return (
    <div className="max-w-md mx-auto pb-8">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
        <Link to="/marketplace" className="absolute top-4 left-4">
          <motion.div whileTap={{ scale: 0.95 }} className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.div>
        </Link>
        <div className="absolute bottom-4 right-4">
          <AIScoreBadge score={product.score} size="lg" />
        </div>
      </div>

      <div className="px-4 space-y-5 mt-5">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">{product.name}</h1>
          <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
            <MapPin className="w-3 h-3" />
            <span>{product.farm} · {product.location}</span>
          </div>
          <p className="font-heading text-3xl font-bold text-primary mt-3">
            ₹{product.price}<span className="text-base font-normal text-muted-foreground">/{product.unit}</span>
          </p>
        </div>

        {/* AI Quality Analysis */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-heading font-semibold text-foreground">AI Quality Analysis</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Our AI analyzed color uniformity, surface texture, and supply chain data to generate this freshness score.
          </p>
          <div className="space-y-3">
            {qualityFactors.map((f, i) => (
              <motion.div key={f.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <f.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm text-foreground">{f.label}</span>
                </div>
                <span className="text-sm font-medium text-primary">{f.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Order Timeline */}
        <div className="glass-card p-5">
          <h2 className="font-heading font-semibold text-foreground mb-4">Order Status</h2>
          <OrderTimeline />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link to={`/chat/${product.id}`} className="flex-1">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="w-full rounded-xl py-5">
                <MessageCircle className="w-4 h-4 mr-2" /> Chat
              </Button>
            </motion.div>
          </Link>
          <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
            <Button className="w-full rounded-xl py-5 bg-primary text-primary-foreground">
              <ShoppingCart className="w-4 h-4 mr-2" /> Order Now
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
