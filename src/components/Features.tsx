import { Target, TrendingUp, Award, BarChart3, Sword, WifiOff, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Target,
    title: "Daily Quests",
    description: "Transform routines into rewarding challenges with EXP rewards and achievement tracking.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
    delay: 0.1
  },
  {
    icon: TrendingUp,
    title: "Stats System",
    description: "Monitor Strength, Intellect, Stamina, and Charisma with detailed analytics.",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    iconColor: "text-green-400",
    delay: 0.2
  },
  {
    icon: Award,
    title: "Ranks & Levels",
    description: "Evolve from E-Rank novice to S-Rank legend through consistent progression.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    iconColor: "text-purple-400",
    delay: 0.3
  },
  {
    icon: BarChart3,
    title: "Smart Dashboard",
    description: "Real-time progress tracking with advanced analytics and performance insights.",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    iconColor: "text-orange-400",
    delay: 0.4
  },
  {
    icon: Sword,
    title: "Quest Builder",
    description: "Create custom challenges and categorize them by difficulty and type.",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    iconColor: "text-cyan-400",
    delay: 0.5
  },
  {
    icon: WifiOff,
    title: "Offline Mode",
    description: "Full functionality anywhere, anytime - no internet connection required.",
    color: "from-gray-500 to-slate-500",
    bgColor: "bg-gray-500/10",
    borderColor: "border-gray-500/20",
    iconColor: "text-gray-400",
    delay: 0.6
  },
];

const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-slate-900 to-black">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        {/* Glow Effects */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-rajdhani font-semibold text-blue-300 uppercase tracking-wide">
              Hunter Features
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-5xl md:text-7xl font-bold font-rajdhani mb-6">
            <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
              Level Up
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Your Journey
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-xl text-gray-300 font-rajdhani max-w-2xl mx-auto leading-relaxed">
            Every quest completed brings you closer to your ultimate form. 
            Track, grow, and evolve like never before.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                
                custom={feature.delay}
                className="group relative"
              >
                {/* Background Glow */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-300`} />
                
                {/* Main Card - Fixed consistent height */}
                <div className={`relative h-full p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-black/90 border ${feature.borderColor} backdrop-blur-xl transition-all duration-500 group-hover:scale-105 group-hover:border-opacity-50 flex flex-col`}>
                  
                  {/* Icon Container */}
                  <div className={`relative mb-4 p-3 rounded-xl ${feature.bgColor} w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                    
                    {/* Icon Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`} />
                  </div>

                  {/* Content */}
                  <h3 className={`text-xl font-bold font-rajdhani mb-3 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 font-rajdhani leading-relaxed text-base flex-grow">
                    {feature.description}
                  </p>

                  {/* Hover Indicator */}
                  <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${feature.color} group-hover:w-full transition-all duration-500 rounded-full`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Redesigned CTA Section */}
        
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Features;