import { useEffect, useState, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: 'firework' | 'confetti' | 'sparkle';
  rotation: number;
  rotationSpeed: number;
}

interface FireworkBurst {
  id: number;
  x: number;
  y: number;
  particles: Particle[];
}

const COLORS = [
  'hsl(258, 89%, 66%)',
  'hsl(270, 95%, 75%)',
  'hsl(255, 91%, 76%)',
  'hsl(234, 89%, 73%)',
  'hsl(45, 100%, 60%)',
  'hsl(340, 100%, 70%)',
  'hsl(180, 100%, 60%)',
];

const Fireworks = ({ isActive }: { isActive: boolean }) => {
  const [bursts, setBursts] = useState<FireworkBurst[]>([]);
  const [confetti, setConfetti] = useState<Particle[]>([]);

  const createFireworkBurst = useCallback((x: number, y: number) => {
    const particles: Particle[] = [];
    const particleCount = 30 + Math.random() * 20;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
      const speed = 2 + Math.random() * 4;
      particles.push({
        id: i,
        x: 0,
        y: 0,
        color,
        size: 3 + Math.random() * 3,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        opacity: 1,
        type: 'firework',
        rotation: 0,
        rotationSpeed: 0,
      });
    }

    return {
      id: Date.now() + Math.random(),
      x,
      y,
      particles,
    };
  }, []);

  const createConfetti = useCallback(() => {
    const particles: Particle[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 8 + Math.random() * 8,
        speedX: (Math.random() - 0.5) * 3,
        speedY: 2 + Math.random() * 3,
        opacity: 1,
        type: 'confetti',
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    if (!isActive) {
      setBursts([]);
      setConfetti([]);
      return;
    }

    // Initial confetti burst
    setConfetti(createConfetti());

    // Create firework bursts periodically
    const createBurst = () => {
      const x = 100 + Math.random() * (window.innerWidth - 200);
      const y = 100 + Math.random() * (window.innerHeight / 2);
      setBursts(prev => [...prev.slice(-5), createFireworkBurst(x, y)]);
    };

    createBurst();
    const burstInterval = setInterval(createBurst, 800);

    // Animation loop
    let animationId: number;
    const animate = () => {
      setBursts(prev =>
        prev.map(burst => ({
          ...burst,
          particles: burst.particles
            .map(p => ({
              ...p,
              x: p.x + p.speedX,
              y: p.y + p.speedY,
              speedY: p.speedY + 0.1,
              opacity: p.opacity - 0.015,
            }))
            .filter(p => p.opacity > 0),
        })).filter(burst => burst.particles.length > 0)
      );

      setConfetti(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.speedX,
            y: p.y + p.speedY,
            rotation: p.rotation + p.rotationSpeed,
            opacity: p.opacity - 0.003,
          }))
          .filter(p => p.opacity > 0 && p.y < window.innerHeight + 50)
      );

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Add more confetti waves
    const confettiInterval = setInterval(() => {
      setConfetti(prev => [...prev.slice(-100), ...createConfetti().slice(0, 50)]);
    }, 2000);

    return () => {
      clearInterval(burstInterval);
      clearInterval(confettiInterval);
      cancelAnimationFrame(animationId);
    };
  }, [isActive, createFireworkBurst, createConfetti]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Firework bursts */}
      {bursts.map(burst => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.x, top: burst.y }}
        >
          {burst.particles.map(particle => (
            <div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                opacity: particle.opacity,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>
      ))}

      {/* Confetti */}
      {confetti.map(particle => (
        <div
          key={`confetti-${particle.id}-${particle.x.toFixed(0)}`}
          className="absolute"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size * 0.6,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            transform: `rotate(${particle.rotation}deg)`,
            borderRadius: '2px',
          }}
        />
      ))}

      {/* Celebration text */}
      <div className="absolute inset-0 flex items-center justify-center backdrop-blur-sm">
        <div className="text-center animate-bounce">
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold animate-pulse-glow">
            Happy New Year! 🎉🎉
          </h2>
          <p className="text-2xl md:text-4xl text-primary-foreground mt-4 font-semibold">
            Welcome to 2026!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Fireworks;
