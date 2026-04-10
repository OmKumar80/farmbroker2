import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff } from "lucide-react";

const VoiceInput = () => {
  const [isListening, setIsListening] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsListening(!isListening)}
        className="relative w-32 h-32 rounded-full bg-primary flex items-center justify-center glow-primary"
      >
        <AnimatePresence>
          {isListening && (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                  className="absolute inset-0 rounded-full border-2 border-primary"
                />
              ))}
            </>
          )}
        </AnimatePresence>
        {isListening ? (
          <MicOff className="w-10 h-10 text-primary-foreground relative z-10" />
        ) : (
          <Mic className="w-10 h-10 text-primary-foreground relative z-10" />
        )}
      </motion.button>
      <AnimatePresence mode="wait">
        {isListening ? (
          <motion.div
            key="listening"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-2"
          >
            <p className="font-heading font-semibold text-primary text-lg">Listening...</p>
            <p className="text-sm text-muted-foreground">Speak naturally about your produce</p>
            <div className="flex items-center justify-center gap-1 h-8">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [8, Math.random() * 28 + 8, 8] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.05 }}
                  className="w-1 bg-primary rounded-full"
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <p className="font-heading font-semibold text-foreground">Agri-Voice™</p>
            <p className="text-sm text-muted-foreground">Tap to list your produce by voice</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VoiceInput;
