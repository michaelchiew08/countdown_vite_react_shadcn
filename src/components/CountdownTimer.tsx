import { useState, useEffect, useRef } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  onComplete?: () => void;
}

const CountdownTimer = ({ onComplete }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [tickKey, setTickKey] = useState(0);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Target: January 1, 2026, 00:00:00 MYT (UTC+8)
      const targetDate = new Date('2026-01-01T00:00:00+08:00');
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
        setTickKey(prev => prev + 1);
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!hasCompletedRef.current && onComplete) {
          hasCompletedRef.current = true;
          onComplete();
        }
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex flex-col items-center gap-8 md:gap-12">
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        <TimeUnit key={`days-${tickKey}`} value={timeLeft.days} label="Days" />
        <TimeUnit key={`hours-${tickKey}`} value={formatNumber(timeLeft.hours)} label="Hours" />
        <TimeUnit key={`mins-${tickKey}`} value={formatNumber(timeLeft.minutes)} label="Minutes" />
        <TimeUnit key={`secs-${tickKey}`} value={formatNumber(timeLeft.seconds)} label="Seconds" />
      </div>
    </div>
  );
};

interface TimeUnitProps {
  value: number | string;
  label: string;
}

const TimeUnit = ({ value, label }: TimeUnitProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
        <div className="relative bg-card/10 backdrop-blur-md border border-primary/30 rounded-2xl px-4 py-6 md:px-8 md:py-10 min-w-[80px] md:min-w-[140px]">
          <span className="text-4xl md:text-7xl lg:text-8xl font-bold font-mono text-gradient animate-pulse-glow animate-tick">
            {value}
          </span>
        </div>
      </div>
      <span className="mt-3 text-sm md:text-lg font-medium text-primary-foreground/80 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

export default CountdownTimer;
