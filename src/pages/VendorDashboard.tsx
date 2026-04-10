import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { IndianRupee, Package, ShoppingBag, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const stats = [
  { label: "Revenue", value: "₹1,24,500", icon: IndianRupee, change: "+12%" },
  { label: "Orders", value: "48", icon: ShoppingBag, change: "+8%" },
  { label: "Listings", value: "6", icon: Package, change: "+2" },
];

const VendorDashboard = () => (
  <div className="max-w-md mx-auto px-4 py-6 space-y-6">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-sm text-muted-foreground">Welcome back, Farmer 👋</p>
    </motion.div>

    <div className="grid grid-cols-3 gap-3">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-4 text-center space-y-1"
        >
          <s.icon className="w-5 h-5 mx-auto text-primary" />
          <p className="font-heading font-bold text-foreground text-lg">{s.value}</p>
          <p className="text-xs text-muted-foreground">{s.label}</p>
          <span className="inline-flex items-center text-xs text-primary font-medium">
            <TrendingUp className="w-3 h-3 mr-0.5" />{s.change}
          </span>
        </motion.div>
      ))}
    </div>

    <Link to="/vendor/add-product">
      <motion.div whileTap={{ scale: 0.95 }}>
        <Button className="w-full rounded-xl py-5 bg-primary text-primary-foreground font-heading font-semibold">
          <Plus className="w-5 h-5 mr-2" /> Add New Produce
        </Button>
      </motion.div>
    </Link>

    <div className="space-y-3">
      <h2 className="font-heading font-semibold text-foreground">Active Listings</h2>
      {products.slice(0, 3).map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + i * 0.1 }}
          className="glass-card p-4 flex items-center gap-4"
        >
          <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover" />
          <div className="flex-1 min-w-0">
            <p className="font-heading font-semibold text-foreground truncate">{p.name}</p>
            <p className="text-sm text-muted-foreground">₹{p.price}/{p.unit}</p>
          </div>
          <span className="text-xs bg-primary/10 text-primary font-medium px-2 py-1 rounded-full">Active</span>
        </motion.div>
      ))}
    </div>
  </div>
);

export default VendorDashboard;
