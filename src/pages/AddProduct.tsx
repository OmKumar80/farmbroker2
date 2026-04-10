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
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/vendor/dashboard">
          <motion.div whileTap={{ scale: 0.95 }} className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.div>
        </Link>
        <h1 className="font-heading text-xl font-bold text-foreground">Add Produce</h1>
      </div>

      {/* Voice Input */}
      <div className="glass-card p-8">
        <VoiceInput />
      </div>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or fill manually</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Image Upload */}
      <motion.label
        whileTap={{ scale: 0.98 }}
        className="glass-card p-8 flex flex-col items-center gap-3 cursor-pointer border-2 border-dashed border-primary/30 hover:border-primary transition-colors"
      >
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
        ) : (
          <>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <ImageIcon className="w-8 h-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Tap to upload produce photo</p>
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

      {/* Manual Fields */}
      <div className="space-y-3">
        <Input placeholder="Produce name" className="rounded-xl" />
        <div className="grid grid-cols-2 gap-3">
          <Input placeholder="Price (₹)" type="number" className="rounded-xl" />
          <Input placeholder="Quantity" className="rounded-xl" />
        </div>
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button className="w-full rounded-xl py-5 bg-primary text-primary-foreground font-heading font-semibold">
            <Upload className="w-4 h-4 mr-2" /> Publish Listing
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default AddProduct;
