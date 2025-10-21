import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Share2, ArrowRight, Crown } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const FinalCTA = () => {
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
      title: "Welcome, Hunter! ⚔️",
      description: "Quest accepted. Your journey begins now.",
    });
    
    setEmail("");
    setIsSubmitting(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Solo Progress Tracker",
        text: "Join me in leveling up in real life!",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied!",
        description: "Share this with fellow hunters.",
      });
    }
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-slate-900 via-black to-blue-900/20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 max-w-4xl mx-auto">
        <div className="text-center space-y-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl backdrop-blur-sm">
            <Crown className="w-5 h-5 text-blue-400" />
            <span className="text-lg font-rajdhani font-bold text-blue-300 uppercase tracking-wider">
              Your Journey Awaits
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-bold font-rajdhani">
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                Ready to Begin
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Your Journey?
              </span>
            </h2>
            
            {/* Divider */}
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* Description */}
          <p className="text-xl text-gray-300 font-rajdhani max-w-2xl mx-auto leading-relaxed">
            Join the waitlist and be among the first hunters to transform daily routines 
            into legendary quests. Your path from{" "}
            <span className="text-red-400 font-semibold">E-Rank</span> to{" "}
            <span className="text-yellow-400 font-semibold">S-Rank</span> starts here.
          </p>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email to begin..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 bg-black/40 border-blue-500/50 text-white placeholder:text-gray-400 focus:border-blue-400 text-lg transition-colors"
                disabled={isSubmitting}
              />
              <Button 
                type="submit" 
                size="lg"
                disabled={isSubmitting}
                className="h-14 px-8 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 border-0 text-white font-semibold min-w-24"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Join <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-3 font-rajdhani">
              ↳ No spam, just progress. Unsubscribe anytime.
            </p>
          </form>

          {/* CTA Buttons */}
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              variant="default" 
              size="lg"
              className="h-14 px-8 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 font-rajdhani font-semibold text-lg"
            >
              Join Waitlist
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleShare}
              className="h-14 px-8 border-blue-400 text-blue-300 hover:bg-blue-400/10 font-rajdhani text-lg"
            >
              <Share2 className="mr-2 w-5 h-5" />
              Share with Hunters
            </Button>
          </div> */}

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 border-t border-blue-500/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">2K+</div>
              <div className="text-sm text-gray-400 font-rajdhani">HUNTERS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">Early</div>
              <div className="text-sm text-gray-400 font-rajdhani">ACCESS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white font-rajdhani">Free</div>
              <div className="text-sm text-gray-400 font-rajdhani">BETA</div>
            </div>
          </div>

          {/* Motivational Quote */}
          <div className="pt-12 max-w-2xl mx-auto">
            <div className="bg-black/20 border border-blue-500/10 rounded-2xl p-8 backdrop-blur-lg">
              <blockquote className="text-2xl md:text-3xl font-bold text-center font-rajdhani">
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                  "From E-Rank to unstoppable."
                </span>
              </blockquote>
              <div className="text-center mt-4">
                <div className="text-blue-300 font-rajdhani text-lg">- The Hunter's Path</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default FinalCTA;