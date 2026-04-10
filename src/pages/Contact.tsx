import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";
import { ShaderAnimation } from "@/components/ui/shader-lines";

const Contact = () => {
  return (
    <div className="min-h-screen relative pt-24 overflow-hidden">
      <ShaderAnimation />
      <div className="absolute inset-0 backdrop-blur-[8px] pointer-events-none" style={{ zIndex: 0 }} />
      
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-6 mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-black uppercase tracking-widest">
            Contact Support
          </div>
          <h1 className="text-5xl md:text-8xl font-heading font-black text-foreground tracking-tighter leading-none">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-medium">
            Have questions about our platform or want to partner with us? 
            Our team is here to support you every step of the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-start">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <h2 className="text-4xl font-heading font-black text-foreground tracking-tight">Contact Information</h2>
              <div className="grid grid-cols-1 gap-6">
                <div className="glass-card p-8 flex items-start gap-6 bg-card/30 backdrop-blur-md border-white/10 hover:border-primary/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-lg">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-xl">Email Us</h3>
                    <p className="text-muted-foreground font-medium mt-1">support@farmbroker.com</p>
                    <p className="text-muted-foreground font-medium">partners@farmbroker.com</p>
                  </div>
                </div>

                <div className="glass-card p-8 flex items-start gap-6 bg-card/30 backdrop-blur-md border-white/10 hover:border-primary/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-lg">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-xl">Call Us</h3>
                    <p className="text-muted-foreground font-medium mt-1">+1 (555) 123-4567</p>
                    <p className="text-muted-foreground font-medium">Mon-Fri: 9am - 6pm EST</p>
                  </div>
                </div>

                <div className="glass-card p-8 flex items-start gap-6 bg-card/30 backdrop-blur-md border-white/10 hover:border-primary/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-lg">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-xl">Visit Us</h3>
                    <p className="text-muted-foreground font-medium mt-1">123 Agri-Tech Lane, Suite 100</p>
                    <p className="text-muted-foreground font-medium">Green Valley, IN 45678</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 bg-primary/5 border-primary/20 space-y-6 backdrop-blur-md">
              <h3 className="font-heading font-black text-foreground text-2xl tracking-tight uppercase">Quick Support</h3>
              <p className="text-muted-foreground text-lg font-medium leading-relaxed">
                Check our FAQ for instant answers to common questions about quality scoring and delivery.
              </p>
              <Button variant="outline" className="rounded-full px-8 py-6 font-bold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                Visit Help Center
              </Button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-10 md:p-12 space-y-8 shadow-2xl bg-card/40 backdrop-blur-xl border-white/20"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">First Name</label>
                  <Input placeholder="John" className="rounded-2xl py-7 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all text-lg shadow-inner outline-none ring-0" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Last Name</label>
                  <Input placeholder="Doe" className="rounded-2xl py-7 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all text-lg shadow-inner outline-none ring-0" />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Email Address</label>
                <Input placeholder="john@example.com" type="email" className="rounded-2xl py-7 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all text-lg shadow-inner outline-none ring-0" />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Subject</label>
                <Input placeholder="How can we help?" className="rounded-2xl py-7 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all text-lg shadow-inner outline-none ring-0" />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-muted-foreground uppercase tracking-widest ml-1">Message</label>
                <Textarea placeholder="Tell us more about your inquiry..." className="min-h-[180px] rounded-2xl p-6 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all resize-none text-lg shadow-inner outline-none ring-0" />
              </div>

              <motion.div whileTap={{ scale: 0.98 }}>
                <Button className="w-full rounded-2xl py-10 text-xl font-heading font-black shadow-2xl shadow-primary/20 bg-primary text-primary-foreground hover:scale-[1.02] transition-all glow-primary">
                  <Send className="w-6 h-6 mr-3" /> SEND MESSAGE
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
