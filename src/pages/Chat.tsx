import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, Languages, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";

const initialMessages = [
  { id: 1, from: "vendor", text: "Namaskar! The tomatoes are freshly harvested today.", translated: "Hello! The tomatoes are freshly harvested today.", time: "10:30 AM" },
  { id: 2, from: "buyer", text: "Great! Can you do 500kg at ₹42/kg?", time: "10:32 AM" },
  { id: 3, from: "vendor", text: "Haan ji, 500kg ke liye ₹42/kg theek hai.", translated: "Yes, ₹42/kg is fine for 500kg.", time: "10:33 AM" },
];

const Chat = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [showTranslation, setShowTranslation] = useState(false);

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), from: "buyer", text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-transparent relative pt-24 pb-10">
      <CyberneticGridShader />
      
      <div className="max-w-5xl mx-auto h-[calc(100vh-180px)] flex flex-col glass-card overflow-hidden shadow-2xl relative z-10 bg-card/40 backdrop-blur-xl border-white/20">
        {/* Header */}
        <div className="px-8 py-6 flex items-center gap-6 border-b border-white/10 bg-card/50">
          <Link to="/marketplace">
            <motion.div whileTap={{ scale: 0.9 }} className="w-12 h-12 rounded-2xl bg-background/50 hover:bg-background flex items-center justify-center border border-white/10 shadow-lg transition-all">
              <ArrowLeft className="w-6 h-6 text-foreground" />
            </motion.div>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-heading font-black text-foreground text-xl tracking-tight">Green Valley Farm</p>
              <div className="p-1 rounded-full bg-primary/20 text-primary">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              <p className="text-xs text-primary font-black uppercase tracking-widest">Live Connection</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowTranslation(!showTranslation)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all font-bold text-sm ${
              showTranslation 
                ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30 glow-primary" 
                : "bg-muted/50 text-muted-foreground hover:bg-muted border border-white/10"
            }`}
          >
            <Languages className="w-5 h-5" />
            <span className="hidden sm:inline">Translation: {showTranslation ? "ACTIVE" : "OFF"}</span>
          </motion.button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-8 py-8 space-y-8 no-scrollbar">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: msg.from === "buyer" ? 20 : -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: i * 0.05, type: "spring", damping: 20 }}
              className={`flex ${msg.from === "buyer" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[85%] md:max-w-[70%] rounded-[2rem] px-8 py-5 shadow-xl ${
                msg.from === "buyer"
                  ? "bg-primary text-primary-foreground rounded-br-lg glow-primary"
                  : "bg-background/60 text-foreground border border-white/10 rounded-bl-lg backdrop-blur-md"
              }`}>
                <p className="text-base md:text-lg leading-relaxed font-medium">
                  {showTranslation && msg.translated ? msg.translated : msg.text}
                </p>
                <div className={`flex items-center justify-end gap-2 mt-3 opacity-50`}>
                  <p className="text-[10px] font-black uppercase tracking-widest">{msg.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="px-8 py-8 border-t border-white/10 bg-card/60 backdrop-blur-md">
          <div className="flex gap-4 max-w-4xl mx-auto">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Negotiate prices, ask for quality reports..."
              className="rounded-2xl py-8 px-8 bg-background/40 border-white/10 focus:bg-background focus:border-primary transition-all text-lg shadow-inner outline-none ring-0"
            />
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button onClick={send} className="rounded-2xl bg-primary text-primary-foreground h-16 px-10 font-black text-lg shadow-2xl shadow-primary/20 hover:scale-105 transition-all glow-primary">
                <Send className="w-6 h-6 mr-3" /> SEND
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;

