import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mic, Square } from "lucide-react";

/**
 * 🎨 GLOBAL STYLES & ANIMATIONS
 */
const VoiceStyles = () => (
  <style>{`
    @keyframes voicePulse {
      0%, 100% { box-shadow: 0 0 18px var(--glowColor); }
      50% { box-shadow: 0 0 46px var(--glowColor), 0 0 80px var(--glowColor); }
    }
    
    @keyframes pulseRing {
      0% { transform: scale(.8); opacity: .8; }
      100% { transform: scale(1.9); opacity: 0; }
    }
  `}</style>
);

/* ── CANVAS VOICE VISUALIZER ── */
interface VoiceVizProps {
  listening: boolean;
  accent: string;
}

function VoiceViz({ listening, accent }: VoiceVizProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const t = useRef(0);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const updateSize = () => {
      cv.width = cv.offsetWidth * dpr;
      cv.height = cv.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    updateSize();

    const W = cv.offsetWidth;
    const H = cv.offsetHeight;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t.current += 0.048;
      const amp = listening ? 16 + Math.sin(t.current * 1.8) * 7 : 4;
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const a = listening ? 0.62 - w * 0.17 : 0.15 - w * 0.04;
        ctx.strokeStyle = listening
          ? `rgba(34, 197, 94, ${Math.max(.04, a)})`
          : `rgba(100, 180, 120, ${Math.max(.04, a)})`;
        ctx.lineWidth = listening ? 2 - w * 0.5 : 1;
        for (let x = 0; x <= W; x++) {
          const y = H / 2 + amp * Math.sin(x * (0.024 + w * 0.009) + t.current + w * 1.3) * (1 - w * 0.22);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [listening, accent]);

  return (
    <canvas 
      ref={ref} 
      className="w-full h-20 rounded-xl bg-black/30"
    />
  );
}

/* ── THE VOICE OVERLAY COMPONENT ── */
interface AgriVoiceProcessorProps {
  onClose: () => void;
}

export default function AgriVoiceProcessor({ onClose }: AgriVoiceProcessorProps) {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  
  // Theme Variables (Matching your green farmer theme)
  const accent = "#22c55e";
  const glow = "rgba(34,197,94,.28)";

  const handleToggle = () => {
    setListening(!listening);
    if (!listening) {
        setText("Listening to your produce details...");
        // Mocking voice processing
        setTimeout(() => {
          if (listening) setText("Recognizing: 500kg Organic Roma Tomatoes...");
        }, 2000);
    } else {
        setText("");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#070b10]/98 backdrop-blur-[40px] flex flex-col items-center justify-center gap-8 px-8"
    >
      <VoiceStyles />

      {/* Close Button */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        onClick={onClose} 
        className="absolute top-10 right-10 bg-white/10 border border-white/10 rounded-xl w-12 h-12 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6" />
      </motion.button>

      {/* Header Area */}
      <div className="text-center space-y-2">
        <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-bold">
          AGRI-VOICE PROCESSOR
        </p>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl bg-gradient-to-br from-[#22c55e] to-[#a78bfa] bg-clip-text text-transparent">
          List Your Produce
        </h2>
      </div>

      {/* Wave Visualizer */}
      <div className="w-full max-w-sm">
        <VoiceViz listening={listening} accent={accent} />
      </div>

      {/* Pulsing Microphone Button */}
      <div className="relative">
        <AnimatePresence>
          {listening && (
            <>
              <motion.span 
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border-2 border-[#22c55e]" 
              />
              <motion.span 
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                className="absolute inset-0 rounded-full border-2 border-[#22c55e]" 
              />
            </>
          )}
        </AnimatePresence>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggle} 
          style={{ 
            "--glowColor": glow 
          } as React.CSSProperties}
          className={`w-24 h-24 rounded-full flex items-center justify-center relative z-10 transition-all duration-300 ${
            listening 
              ? "bg-[#22c55e] shadow-[0_0_18px_var(--glowColor)] animate-[voicePulse_1.6s_ease-in-out_infinite]" 
              : "bg-[#22c55e] hover:brightness-110"
          }`}
        >
          {listening ? (
            <Square className="w-10 h-10 text-black/80 fill-current" />
          ) : (
            <Mic className="w-10 h-10 text-black/80 fill-current" />
          )}
        </motion.button>
      </div>

      {/* Status Text */}
      <div className="text-center max-w-xs space-y-3">
        <p className="font-heading font-bold text-xl md:text-2xl text-white min-h-[1.5em]">
          {text || (listening ? "..." : "Tap to describe produce")}
        </p>
        <p className="text-sm md:text-base text-white/40 leading-relaxed">
          {listening ? "AI is processing your voice..." : "Speak naturally in Hindi or English"}
        </p>
      </div>
    </motion.div>
  );
}
