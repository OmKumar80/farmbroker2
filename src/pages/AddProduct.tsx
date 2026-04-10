import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import VoiceInput from "@/components/VoiceInput";

const AddProduct = () => {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-12 space-y-8 md:space-y-12">
      <div className="flex items-center gap-4">
        <Link to="/vendor/dashboard">
          <motion.div whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </motion.div>
        </Link>
        <div>
          <h1 className="font-heading text-2xl md:text-4xl font-bold text-foreground">Add Produce</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">List your fresh harvest on the marketplace</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Column: Voice & Image */}
        <div className="space-y-6 md:space-y-8">
          <div className="glass-card p-8 md:p-10 bg-primary/5 border-primary/20">
            <h2 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">1</span>
              Agri-Voice™ Input
            </h2>
            <VoiceInput />
            <p className="text-xs text-muted-foreground mt-4 text-center italic">Speak in your local language to auto-fill details</p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">or upload manually</span>
            </div>
          </div>

          <motion.label
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="glass-card p-10 flex flex-col items-center justify-center gap-4 cursor-pointer border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-300 min-h-[300px]"
          >
            {preview ? (
              <div className="relative w-full h-full">
                <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-2xl shadow-xl" />
                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                  <p className="text-white font-bold">Change Image</p>
                </div>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="w-10 h-10 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-foreground">Upload Produce Photo</p>
                  <p className="text-sm text-muted-foreground mt-1">Drag and drop or click to browse</p>
                </div>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setPreview(URL.createObjectURL(file));
              }}
            />
          </motion.label>
        </div>

        {/* Right Column: Manual Fields */}
        <div className="glass-card p-8 md:p-10 space-y-8">
          <h2 className="font-heading font-bold text-lg flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">2</span>
            Listing Details
          </h2>
          
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground ml-1">Produce Name</label>
              <Input placeholder="e.g. Organic Roma Tomatoes" className="rounded-2xl py-6 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground ml-1">Price (₹)</label>
                <Input placeholder="0.00" type="number" className="rounded-2xl py-6 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground ml-1">Unit</label>
                <Input placeholder="kg / quintal" className="rounded-2xl py-6 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground ml-1">Description (Optional)</label>
              <textarea 
                placeholder="Tell buyers about your farming practices..." 
                className="w-full h-32 rounded-2xl p-4 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all resize-none text-sm outline-none"
              />
            </div>

            <motion.div whileTap={{ scale: 0.95 }} className="pt-4">
              <Button size="lg" className="w-full rounded-2xl py-8 text-xl bg-primary text-primary-foreground font-heading font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform">
                <Upload className="w-6 h-6 mr-2" /> Publish Listing
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
