import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { IndianRupee, Package, ShoppingBag, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";
import Footer from "@/components/Footer";

const stats = [
  { label: "Revenue", value: "₹1,24,500", icon: IndianRupee, change: "+12%" },
  { label: "Orders", value: "48", icon: ShoppingBag, change: "+8%" },
  { label: "Listings", value: "6", icon: Package, change: "+2" },
];

const VendorDashboard = () => (
  <div className="min-h-screen bg-transparent relative overflow-x-hidden">
    <CyberneticGridShader />
    
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-12 text-center">
      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-widest mb-4"
        >
          Farmer Control Center
        </motion.div>
        <h1 className="text-4xl md:text-7xl font-heading font-extrabold text-foreground tracking-tight leading-none">
          Manage Your <br />
          <span className="text-primary underline underline-offset-8">Green Harvest</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto pt-4">
          Real-time analytics, automated listing management, and AI-powered quality tracking at your fingertips.
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 pb-24">
      <div className="p-8 md:p-12 space-y-12 glass-card bg-background/50">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-foreground tracking-tight">Executive Overview</h2>
            <p className="text-sm md:text-lg text-muted-foreground mt-1">Welcome back, Green Valley Farm 👋</p>
          </div>

          <Link to="/vendor/add-product" className="w-full md:w-auto">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="w-full md:w-auto rounded-2xl px-8 py-7 bg-primary text-primary-foreground font-heading font-semibold glow-primary text-lg transition-all hover:scale-105">
                <Plus className="w-6 h-6 mr-2" /> Add New Produce
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col items-center md:items-start space-y-4 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground text-3xl tracking-tight">{s.value}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{s.label}</p>
                  <span className="inline-flex items-center text-xs text-primary font-bold bg-primary/10 px-2 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3 mr-0.5" />{s.change}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 flex flex-col items-center md:items-start space-y-4 bg-primary/5 border-primary/20"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <p className="font-heading font-bold text-foreground text-3xl tracking-tight">98%</p>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-1">Quality Score</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground">Active Listings</h2>
              <Button variant="ghost" className="text-primary hover:text-primary/10 transition-all px-6 rounded-xl font-bold">View All</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.slice(0, 4).map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="glass-card p-6 flex items-center gap-6 hover:border-primary transition-all shadow-lg hover:shadow-primary/5 group"
                >
                  <div className="overflow-hidden rounded-2xl w-24 h-24 shadow-inner">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="font-heading font-bold text-foreground text-xl truncate">{p.name}</p>
                    <p className="text-lg text-muted-foreground font-semibold">₹{p.price}/{p.unit}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] bg-primary text-primary-foreground font-black px-3 py-1 rounded-full uppercase tracking-tighter">Active</span>
                      <span className="text-[10px] bg-muted text-muted-foreground font-black px-3 py-1 rounded-full uppercase tracking-tighter">Verified</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground">Live Intelligence</h2>
            <div className="glass-card p-8 space-y-8 bg-card/30 backdrop-blur-md">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-5 pb-8 border-b border-border/50 last:border-0 last:pb-0 group cursor-pointer hover:translate-x-1 transition-transform">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all">
                    <ShoppingBag className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">New order for Premium Basmati</p>
                    <p className="text-xs text-muted-foreground">2 hours ago · ₹4,500</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full rounded-2xl py-6 border-2 font-bold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                View All Notifications
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <Footer />
  </div>
);

export default VendorDashboard;

