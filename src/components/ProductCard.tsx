import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import AIScoreBadge from "./AIScoreBadge";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  unit: string;
  quantity: string;
  image: string;
  score: number;
  farm: string;
  location: string;
  index?: number;
}

const ProductCard = ({ id, name, price, unit, quantity, image, score, farm, location, index = 0 }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileTap={{ scale: 0.97 }}
    >
      <Link to={`/product/${id}`} className="block">
        <div className="glass-card overflow-hidden group">
          <div className="relative h-40 overflow-hidden">
            <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute top-3 right-3">
              <AIScoreBadge score={score} />
            </div>
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-heading font-semibold text-foreground">{name}</h3>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <MapPin className="w-3 h-3" />
              <span>{farm} · {location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-primary text-lg">₹{price}<span className="text-sm font-normal text-muted-foreground">/{unit}</span></span>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">{quantity} available</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
