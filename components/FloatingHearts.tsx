import React, { useEffect, useState, memo } from 'react';
import { Heart } from '../types';

// Sub-component for individual floating elements to handle local interaction state
const FloatingEmoji = memo(({ heart, onPop }: { heart: Heart, onPop: (id: number) => void }) => {
  const [isPopping, setIsPopping] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent clicking through to elements behind
    if (isPopping) return;
    
    setIsPopping(true);
    
    // Trigger removal after animation completes (300ms matches duration-300)
    setTimeout(() => {
        onPop(heart.id);
    }, 300); 
  };

  return (
    <div
      className="absolute bottom-0 pointer-events-auto cursor-pointer select-none touch-manipulation will-change-transform"
      style={{
        left: `${heart.left}%`,
        animation: `floatUp ${heart.animationDuration}s linear forwards`,
        zIndex: Math.floor(Math.random() * 10) // Random z-index to vary depth
      }}
      onClick={handleClick}
    >
      <div 
        className={`text-2xl md:text-4xl transition-all duration-300 ease-out transform ${
            isPopping ? 'scale-[2] opacity-0 rotate-12' : 'opacity-70 hover:opacity-100 hover:scale-125 hover:rotate-6'
        }`}
      >
        {heart.icon}
      </div>
    </div>
  );
});

FloatingEmoji.displayName = 'FloatingEmoji';

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const emojis = ['💖', '🎂', '✨', '🌸', '💜', '🎈', '🧁', '🎀'];

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart: Heart = {
        id: Date.now(),
        left: Math.random() * 94 + 3, // Keep within 3-97% width
        animationDuration: Math.random() * 4 + 6, // 6-10 seconds (slower is more peaceful)
        icon: emojis[Math.floor(Math.random() * emojis.length)],
      };

      setHearts(prev => [...prev, newHeart]);

      // Cleanup naturally expiring hearts
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, newHeart.animationDuration * 1000);

    }, 600); // Spawn slightly more frequently

    return () => clearInterval(interval);
  }, []);

  const handleRemove = (id: number) => {
      setHearts(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(heart => (
        <FloatingEmoji key={heart.id} heart={heart} onPop={handleRemove} />
      ))}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(100px) rotate(0deg); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};