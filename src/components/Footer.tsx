import { Instagram, Twitter, MessageCircle, Sword } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "X (Twitter)" },
    { icon: MessageCircle, href: "#", label: "Discord" },
  ];

  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-slate-900 to-black py-12 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo/Title */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Sword className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold font-rajdhani bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                SOLO PROGRESS
              </h3>
            </div>
            <p className="text-gray-400 font-rajdhani italic text-sm">
              Become the Hunter of Your Own Destiny
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 backdrop-blur-sm transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-gray-500 font-rajdhani">
              &copy; {new Date().getFullYear()} Solo Progress Tracker. All rights reserved.
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Made for hunters, by hunters
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Top Border Glow */}
      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
    </footer>
  );
};

export default Footer;