import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Sprout, TrendingUp, Award, Zap, Shield, Target, Heart, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShaderAnimation } from "@/components/ui/shader-lines";
import { FallingPattern } from "@/components/ui/falling-pattern";

const StatCounter = ({ value, label, icon: Icon, suffix = "+" }: { value: number, label: string, icon: any, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div 
      ref={ref} 
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="glass-card p-8 flex flex-col items-center text-center space-y-4 group hover:border-primary/50 transition-all duration-500 bg-card/30 backdrop-blur-md"
    >
      <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-lg group-hover:shadow-primary/20">
        <Icon className="w-10 h-10" />
      </div>
      <div>
        <h3 className="text-5xl font-heading font-black text-foreground tracking-tighter">
          {count.toLocaleString()}{suffix}
        </h3>
        <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs mt-2">{label}</p>
      </div>
    </motion.div>
  );
};

const ValueCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass-card p-10 space-y-6 hover:translate-y-[-8px] transition-all duration-500 border-white/10 bg-card/30 backdrop-blur-md"
  >
    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary glow-primary">
      <Icon className="w-7 h-7" />
    </div>
    <div className="space-y-3">
      <h3 className="text-2xl font-heading font-bold text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <div className="min-h-screen relative pt-24 overflow-hidden">
      <ShaderAnimation />
      <FallingPattern className="fixed inset-0 z-[1] opacity-60 pointer-events-none" backgroundColor="transparent" />
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 relative z-20"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-black uppercase tracking-widest">
              Our Journey
            </div>
            <h1 className="text-5xl md:text-8xl font-heading font-black text-foreground leading-[0.9] tracking-tighter">
              Revolutionizing <br />
              <span className="text-primary italic">Agriculture</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl font-medium">
              We're building the infrastructure for the next generation of global agriculture, 
              connecting direct from source to storefront with AI-driven intelligence.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="rounded-full px-8 py-7 text-lg font-bold bg-primary glow-primary transition-all">
                Learn More
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 py-7 text-lg font-bold border-2">
                Our Impact
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
            <div className="relative glass-card p-4 rounded-[4rem] border-white/20 overflow-hidden shadow-2xl bg-card/30 backdrop-blur-md">
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Modern Agriculture" 
                className="w-full h-auto rounded-[3.5rem] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          <StatCounter value={5000} label="Farmers Onboarded" icon={Users} />
          <StatCounter value={120} label="Retail Partners" icon={Award} suffix="K" />
          <StatCounter value={25} label="Metric Tons" icon={Sprout} suffix="K+" />
          <StatCounter value={98} label="Quality Score" icon={TrendingUp} suffix="%" />
        </div>

        {/* Values Section */}
        <div className="space-y-20 mb-32">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground tracking-tight">Built on Core Values</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">How we're reshaping the future of food systems globally.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard 
              icon={Target} 
              title="Precision Quality" 
              desc="Advanced AI analysis ensures every piece of produce meets global quality standards before listing." 
              delay={0.1}
            />
            <ValueCard 
              icon={Heart} 
              title="Fair Trade" 
              desc="Removing middlemen ensures farmers get up to 30% higher margins while retailers pay competitive rates." 
              delay={0.2}
            />
            <ValueCard 
              icon={Shield} 
              title="Full Traceability" 
              desc="From seed to shelf, every transaction is logged on our secure network for maximum transparency." 
              delay={0.3}
            />
          </div>
        </div>

        {/* Vision Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full" />
            <div className="relative glass-card p-6 rounded-[3rem] border-white/20 bg-card/30 backdrop-blur-md">
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Vision" 
                className="w-full h-auto rounded-[2.5rem] object-cover"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground tracking-tighter">Our Vision for 2030</h2>
            <div className="space-y-6 text-muted-foreground text-lg font-medium leading-relaxed">
              <p>
                We envision a world where every farmer has equal access to the global market, 
                and where technology serves as a bridge rather than a barrier.
              </p>
              <div className="space-y-4 pt-4">
                {[
                  "Eliminate agricultural waste by 40%",
                  "Onboard 1 million verified small farms",
                  "Integrate carbon credit tracking for sustainable farms",
                  "Launch 24/7 autonomous logistics networks"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Zap className="w-3.5 h-3.5 fill-primary" />
                    </div>
                    <span className="text-foreground font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-[4rem] border border-primary/20 bg-primary/5 p-12 md:p-24 text-center space-y-10 group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-700" />
          <h2 className="text-4xl md:text-7xl font-heading font-black text-foreground leading-[1.1] max-w-3xl mx-auto tracking-tighter">
            Be part of the <span className="text-primary underline underline-offset-8 decoration-4">Revolution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto font-medium">
            Join thousands of visionary farmers and retailers building a more sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
            <Button size="lg" className="rounded-full px-12 py-9 text-xl font-heading font-bold bg-primary text-primary-foreground glow-primary transition-all hover:scale-105">
              Start Your Journey <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
