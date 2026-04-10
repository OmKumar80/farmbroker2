import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, ArrowRight, Tractor, Store, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "signup";
}

const AuthModal = ({ isOpen, onClose, initialMode = "login" }: AuthModalProps) => {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [step, setStep] = useState<"identifier" | "otp">("identifier");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [userRole, setUserRole] = useState<"farmer" | "buyer" | null>(null);
  const { toast } = useToast();

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) return;

    if (mode === "login") {
      if (!password) {
        toast({
          title: "Password required",
          description: "Please enter your password to sign in.",
          variant: "destructive",
        });
        return;
      }
      // Handle Login
      toast({
        title: "Welcome Back!",
        description: "You have successfully signed in.",
      });
      onClose();
    } else {
      // Handle Signup Step 1
      if (!userRole) {
        toast({
          title: "Please select a role",
          description: "Choose whether you are a farmer or a buyer to continue.",
          variant: "destructive",
        });
        return;
      }
      setStep("otp");
      toast({
        title: "OTP Sent!",
        description: `A 6-digit code has been sent to ${identifier}`,
      });
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return;

    toast({
      title: "Account Created!",
      description: "You have successfully authenticated.",
    });
    onClose();
  };

  const resetModal = () => {
    setStep("identifier");
    setOtp(["", "", "", "", "", ""]);
    setUserRole(null);
    setPassword("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center px-4">
          {/* Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/60 backdrop-blur-xl"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-card border border-border/50 rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-muted transition-colors z-10"
            >
              <X className="w-6 h-6 text-muted-foreground" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center space-y-2 mb-10">
                <h2 className="text-3xl font-heading font-extrabold text-foreground tracking-tight">
                  {step === "otp" ? "Verify Identity" : mode === "login" ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {step === "otp" 
                    ? `Enter the 6-digit code sent to ${identifier}`
                    : mode === "login" 
                      ? "Sign in to access your harvest control center"
                      : "Join the network of modern agriculture"}
                </p>
              </div>

              {step === "identifier" ? (
                <form onSubmit={handleAuthSubmit} className="space-y-6">
                  {mode === "signup" && (
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <button
                        type="button"
                        onClick={() => setUserRole("farmer")}
                        className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative ${
                          userRole === "farmer" 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <Tractor className="w-8 h-8" />
                        <span className="font-bold">Farmer</span>
                        {userRole === "farmer" && <CheckCircle2 className="w-5 h-5 absolute top-3 right-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setUserRole("buyer")}
                        className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative ${
                          userRole === "buyer" 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <Store className="w-8 h-8" />
                        <span className="font-bold">Buyer</span>
                        {userRole === "buyer" && <CheckCircle2 className="w-5 h-5 absolute top-3 right-3" />}
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="relative">
                      <Label htmlFor="identifier" className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Input
                          id="identifier"
                          type="email"
                          placeholder="farmer@example.com"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          className="pl-12 py-7 rounded-2xl bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all text-lg"
                        />
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>

                    {mode === "login" && (
                      <div className="relative">
                        <Label htmlFor="password" className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                          Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-12 py-7 rounded-2xl bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all text-lg"
                          />
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        </div>
                      </div>
                    )}
                  </div>

                  <Button type="submit" className="w-full py-8 rounded-2xl text-xl font-heading font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform mt-4">
                    {mode === "login" ? "Sign In" : "Send OTP"} <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>

                  <div className="text-center pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setMode(mode === "login" ? "signup" : "login");
                        resetModal();
                      }}
                      className="text-primary font-bold hover:underline underline-offset-4 transition-all"
                    >
                      {mode === "login" ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-10">
                  <div className="flex justify-between gap-2">
                    {otp.map((digit, i) => (
                      <Input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        className="w-12 h-16 md:w-16 md:h-20 text-center text-2xl font-bold rounded-xl bg-muted/50 border-transparent focus:bg-background focus:border-primary"
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    <Button type="submit" className="w-full py-8 rounded-2xl text-xl font-heading font-bold shadow-xl shadow-primary/20">
                      Verify & Create Account
                    </Button>
                    <button
                      type="button"
                      onClick={() => setStep("identifier")}
                      className="w-full text-muted-foreground font-medium hover:text-foreground transition-colors"
                    >
                      Change Email
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
