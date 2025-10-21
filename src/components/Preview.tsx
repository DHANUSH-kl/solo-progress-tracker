import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import dashboardMockup from "@/assets/dashboard-mockup.jpg";
import questBuilder from "@/assets/quest-builder.jpg";

const mockups = [
  {
    image: dashboardMockup,
    alt: "Dashboard view with stats and progress tracking",
  },
  {
    image: questBuilder,
    alt: "Quest builder interface",
  },
];

const Preview = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % mockups.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % mockups.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + mockups.length) % mockups.length);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="container relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold glow-text mb-4">
            Your Dashboard, Your World
          </h2>
          <p className="text-xl text-muted-foreground font-rajdhani max-w-3xl mx-auto">
            Track nutrition, workouts, habits, and daily grind in one immersive dashboard.
            Designed for modern hunters who want control, focus, and growth.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-[2/3] md:aspect-[3/4] rounded-2xl overflow-hidden glow-box-lg">
            {mockups.map((mockup, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0"
                    : index < currentIndex
                    ? "opacity-0 -translate-x-full"
                    : "opacity-0 translate-x-full"
                }`}
              >
                <img
                  src={mockup.image}
                  alt={mockup.alt}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="glow"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2"
            onClick={prevSlide}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="glow"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2"
            onClick={nextSlide}
          >
            <ChevronRight />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {mockups.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-8 glow-box"
                    : "bg-muted hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { label: "Quests", value: "∞" },
            { label: "Stats", value: "6+" },
            { label: "Ranks", value: "5" },
            { label: "Progress", value: "Real-Time" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-card border border-primary/20 rounded-lg glow-box"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary glow-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Preview;
