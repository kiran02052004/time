import React, { useState, useEffect } from 'react';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date();
    // Set target to next year's date (Assuming same month/day as today for demo purposes)
    const target = new Date(now);
    target.setFullYear(now.getFullYear() + 1);
    target.setHours(0, 0, 0, 0);

    const difference = +target - +now;
    
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full text-center mt-12 mb-8 animate-fade-in-up">
      <h3 className="text-lg font-sans font-bold text-slate-600 mb-4 uppercase tracking-wider">
        Time until next party 🎈
      </h3>
      <div className="flex justify-center gap-3 md:gap-6">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-pink-100 flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold text-pink-500 font-mono">
                {String(value).padStart(2, '0')}
              </span>
            </div>
            <span className="text-xs md:text-sm text-slate-500 mt-2 font-semibold uppercase">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};