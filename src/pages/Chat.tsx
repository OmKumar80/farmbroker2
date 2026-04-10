import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, Languages } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
    setMessages([...messages, { id: Date.now(), from: "buyer", text: input, time: "Now" }]);
    setInput("");
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col">
      {/* Header */}
      <div className="glass-navbar px-4 py-3 flex items-center gap-3">
        <Link to="/marketplace">
          <motion.div whileTap={{ scale: 0.95 }}>
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.div>
        </Link>
        <div className="flex-1">
          <p className="font-heading font-semibold text-foreground text-sm">Green Valley Farm</p>
          <p className="text-xs text-primary">Online</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowTranslation(!showTranslation)}
          className={`p-2 rounded-xl transition-colors ${showTranslation ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
        >
          <Languages className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex ${msg.from === "buyer" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
              msg.from === "buyer"
                ? "bg-primary text-primary-foreground rounded-br-md"
                : "bg-card text-foreground border border-border rounded-bl-md"
            }`}>
              <p className="text-sm">{showTranslation && msg.translated ? msg.translated : msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.from === "buyer" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border bg-background">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type a message..."
            className="rounded-xl flex-1"
          />
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button size="icon" onClick={send} className="rounded-xl bg-primary text-primary-foreground h-10 w-10">
              <Send className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
