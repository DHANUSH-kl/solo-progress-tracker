import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Sword } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import heroOrb from "@/assets/hero-orb.jpg";

const Hero = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Quest Accepted! 🎯",
      description: "You're one step closer to your next rank.",
    });
    
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-black to-blue-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.8)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
        
        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 rounded-full animate-ping opacity-60" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-red-500 rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Rank Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-blue-500/30 rounded-full bg-blue-500/10 backdrop-blur-sm">
            <Sword className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-rajdhani font-semibold text-blue-300 tracking-wide">
              CURRENT RANK: E-RANK
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-rajdhani tracking-tight">
              <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                LEVEL UP
              </span>
              <br />
              <span className="text-white">IN REAL LIFE</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-rajdhani leading-relaxed">
            Your daily goals become{" "}
            <span className="text-cyan-400 font-semibold">epic quests</span>. 
            Track progress, gain EXP, and evolve from <br />{" "}
            <span className="text-red-400 font-bold">E-Rank</span> to{" "}
            <span className="text-yellow-400 font-bold glow-text">S-Rank</span>.
          </p>

          {/* CTA Section */}
          <div className="space-y-6 pt-8">
            {/* Email Form */}
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
              <div className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email to begin..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-black/40 border-blue-500/50 text-white placeholder:text-gray-400 focus:border-blue-400 transition-colors"
                  disabled={isSubmitting}
                />
                <Button 
                  type="submit" 
                  size="lg"
                  disabled={isSubmitting}
                  className="h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 border-0 text-white font-semibold min-w-20"
                >
                  {isSubmitting ? "..." : "START"}
                </Button>
              </div>
              <p className="text-xs text-gray-400 font-rajdhani">
                ↳ System initialized. Your journey awaits, Hunter.
              </p>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="default" 
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 font-rajdhani font-semibold px-8"
              >
                JOIN WAITLIST
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-blue-400 text-blue-300 hover:bg-blue-400/10 font-rajdhani"
              >
                <Play className="mr-2 w-4 h-4" />
                WATCH TRAILER
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 border-t border-blue-500/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">10K+</div>
              <div className="text-sm text-gray-400 font-rajdhani">HUNTERS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">500+</div>
              <div className="text-sm text-gray-400 font-rajdhani">QUESTS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">99%</div>
              <div className="text-sm text-gray-400 font-rajdhani">SUCCESS RATE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Hero;