import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import Footer from "@/components/Footer";

const Marketplace = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = products.filter(
    (p) =>
      (activeCategory === "All" || p.category === activeCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background relative pt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-foreground tracking-tight">Marketplace</h1>
            <p className="text-lg text-muted-foreground max-w-xl">Fresh produce, direct from verified farms with AI-backed quality scoring.</p>
          </div>

          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search produce..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 py-7 rounded-2xl bg-card/50 backdrop-blur-md border-border focus:bg-background transition-all text-lg shadow-xl"
            />
          </div>
        </motion.div>

        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-2xl text-base font-bold whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20 border-2 border-primary"
                  : "bg-card/50 backdrop-blur-md text-muted-foreground hover:bg-card border-2 border-transparent"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} {...p} index={i} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Marketplace;


