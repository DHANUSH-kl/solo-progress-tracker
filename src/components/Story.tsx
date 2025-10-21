import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const Story = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [expProgress, setExpProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            setExpProgress(78);
          }, 800);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const rankStages = [
    { rank: "E", color: "from-gray-400 to-gray-600", level: "Novice", progress: 15 },
    { rank: "D", color: "from-green-400 to-green-600", level: "Apprentice", progress: 30 },
    { rank: "C", color: "from-blue-400 to-cyan-500", level: "Skilled", progress: 50 },
    { rank: "B", color: "from-purple-400 to-purple-600", level: "Expert", progress: 70 },
    { rank: "A", color: "from-orange-400 to-red-500", level: "Master", progress: 85 },
    { rank: "S", color: "from-yellow-300 to-red-500", level: "Legend", progress: 100 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-900 via-black to-blue-900/30">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
        
        {/* Animated Glow Spots */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-16"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Rank Indicator */}
          <motion.div
            
            className="inline-flex items-center gap-4 px-8 py-4 border border-blue-500/30 rounded-2xl bg-blue-500/5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-xl font-rajdhani font-bold text-blue-300 tracking-widest uppercase">
                Current Status: E-Rank Hunter
              </span>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div className="space-y-8">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold font-rajdhani leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                FROM E-RANK
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                TO LEGEND
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
          </motion.div>

          {/* Single Story Text */}
          <motion.div 
            
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 font-rajdhani leading-relaxed"
          >
            <p>
              Every legendary hunter begins their journey at the bottom. Transform daily routines 
              into epic quests, earn EXP, unlock achievements, and climb the ranks toward your{" "}
              <span className="text-yellow-400 font-semibold">ultimate form</span>.
            </p>
          </motion.div>

          {/* Enhanced Rank Progression - Card Style */}
          <motion.div  className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {rankStages.map((stage, index) => (
                <motion.div
                  key={stage.rank}
                  className={`relative p-6 rounded-2xl border-2 backdrop-blur-lg transition-all duration-300 group hover:scale-105 ${
                    index === 0 
                      ? "border-blue-500 bg-gradient-to-br from-blue-500/20 to-blue-600/10 shadow-2xl shadow-blue-500/20" 
                      : "border-gray-600/50 bg-gray-500/5 hover:border-cyan-400/50 hover:bg-cyan-500/5"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                >
                  {/* Rank Badge */}
                  <div className="text-center space-y-3">
                    <div className={`w-16 h-16 mx-auto rounded-full border-2 flex items-center justify-center ${
                      index === 0 
                        ? "border-blue-400 bg-blue-500/20 shadow-lg shadow-blue-500/30" 
                        : `border-gray-500 bg-gradient-to-br ${stage.color} shadow-lg shadow-gray-500/20`
                    }`}>
                      <span className={`text-2xl font-bold ${
                        index === 0 ? "text-blue-300" : "text-white"
                      }`}>
                        {stage.rank}
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      <div className={`text-sm font-bold uppercase tracking-wider ${
                        index === 0 ? "text-blue-300" : "text-gray-300"
                      }`}>
                        {stage.rank}-Rank
                      </div>
                      <div className="text-xs text-gray-400 font-rajdhani">
                        {stage.level}
                      </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="w-full bg-gray-700/50 rounded-full h-1.5">
                      <motion.div 
                        className={`h-1.5 rounded-full bg-gradient-to-r ${stage.color}`}
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${stage.progress}%` } : {}}
                        transition={{ duration: 1, delay: 2 + index * 0.1 }}
                      />
                    </div>
                  </div>

                  {/* Active Indicator */}
                  {index === 0 && (
                    <motion.div 
                      className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* EXP Progress Section */}
          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="bg-black/40 border border-blue-500/30 rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-blue-500/10">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-rajdhani font-semibold text-blue-300 uppercase tracking-wide">
                    Journey Progress
                  </span>
                  <motion.span 
                    className="text-2xl font-bold text-cyan-400 font-rajdhani"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 2.5 }}
                  >
                    {expProgress}%
                  </motion.span>
                </div>
                
                {/* Main Progress Bar */}
                <div className="space-y-2">
                  <div className="relative h-4 bg-gray-800/50 rounded-full overflow-hidden border border-gray-600/30">
                    <motion.div 
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-green-400 rounded-full shadow-lg shadow-cyan-500/25"
                      initial={{ width: 0 }}
                      animate={{ width: `${expProgress}%` }}
                      transition={{ duration: 2, delay: 1.8, ease: "easeOut" }}
                    />
                    {/* Animated Shine */}
                    <motion.div 
                      className="absolute inset-y-0 w-20 bg-white/20 skew-x-12"
                      animate={{ x: [-100, 400] }}
                      transition={{ duration: 2, delay: 3, repeat: Infinity, repeatDelay: 3 }}
                    />
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-400 font-rajdhani">
                    <span>E-Rank Beginner</span>
                    <span>D-Rank Apprentice</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-700/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white font-rajdhani">12</div>
                    <div className="text-xs text-gray-400 uppercase">Quests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400 font-rajdhani">1,250</div>
                    <div className="text-xs text-gray-400 uppercase">EXP</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 font-rajdhani">78%</div>
                    <div className="text-xs text-gray-400 uppercase">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Story;