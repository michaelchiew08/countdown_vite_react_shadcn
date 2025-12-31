import { useState } from 'react';
import CountdownTimer from '@/components/CountdownTimer';
import Fireworks from '@/components/Fireworks';
import PresentationControls from '@/components/PresentationControls';
import { Sparkles } from 'lucide-react';

const Index = () => {
  const [showCelebration, setShowCelebration] = useState(false);

  const handleCountdownComplete = () => {
    setShowCelebration(true);
  };

  const togglePreview = () => {
    setShowCelebration(prev => !prev);
  };

  return (
    <div className="min-h-screen countdown-gradient animate-gradient flex flex-col items-center justify-center px-4 py-8 overflow-hidden relative">
      {/* Fireworks overlay */}
      <Fireworks isActive={showCelebration} />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-chart-1/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-chart-3/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-1.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 md:gap-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gradient animate-pulse-glow mb-4">
            New Year 2026
          </h1>
          <p className="text-primary-foreground/70 text-lg md:text-xl font-medium tracking-wide">
            Countdown to 2026 (MYT – Malaysia Time)
          </p>
        </div>

        <CountdownTimer onComplete={handleCountdownComplete} />

        <div className="mt-4 text-center">
          <p className="text-primary-foreground/50 text-sm md:text-base">
            January 1, 2026 • 00:00:00 • UTC+8
          </p>
        </div>

        {/* Control buttons */}
        <div className="flex flex-col items-center gap-4 mt-4">
          {/* Preview celebration button */}
          <button
            onClick={togglePreview}
            className="flex items-center gap-2 px-6 py-3 bg-primary/20 hover:bg-primary/30 backdrop-blur-md border border-primary/40 rounded-full text-primary-foreground font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            <Sparkles className="w-5 h-5" />
            {showCelebration ? 'Stop Preview' : 'Preview Celebration'}
          </button>

          {/* Presentation controls */}
          <PresentationControls />
        </div>
      </div>

      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary-foreground/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `pulse-glow ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
