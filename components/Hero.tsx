import React from 'react';

interface HeroProps {
  started: boolean;
}

export const Hero: React.FC<HeroProps> = ({ started }) => {
  return (
    <div className={`text-center transition-all duration-1000 ${started ? 'mt-8' : 'mt-0'}`}>
      <div className="relative inline-block">
        <h1 className="font-handwriting text-6xl md:text-8xl bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500 animate-float drop-shadow-sm pb-4">
          Happy BDay Bhumi.. 
        </h1>
        {/* Decorative elements around name */}
        <span className="absolute -top-4 -right-4 text-4xl animate-bounce-slow delay-100">✨</span>
        <span className="absolute -bottom-2 -left-4 text-3xl animate-bounce-slow delay-700">🎉</span>
      </div>
      
      {!started && (
        <p className="mt-4 text-slate-500 font-sans text-lg animate-pulse-slow">
          It's your special day...
        </p>
      )}
    </div>
  );
};
