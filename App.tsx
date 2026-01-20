import React, { useState, useRef, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Confetti } from './components/Confetti';
import { FloatingHearts } from './components/FloatingHearts';
import { Typewriter } from './components/Typewriter';
import { Gallery } from './components/Gallery';
import { MusicPlayer } from './components/MusicPlayer';
import { Cake } from './components/Cake';
import { CodeCard } from './components/CodeCard';
import { Countdown } from './components/Countdown';
import { MemoryTimeline } from './components/MemoryTimeline';

export default function App() {
  const [started, setStarted] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  
  // Audio reference to control playback
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = () => {
    setStarted(true);
    // Play music
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
    }
    
    // Delay gallery reveal for dramatic effect
    setTimeout(() => {
      setShowGallery(true);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 text-slate-800 relative overflow-hidden transition-colors duration-1000">
      
      {/* Background Music Component - Visible Widget */}
      <MusicPlayer ref={audioRef} />

      {/* Confetti & Hearts (Only active after start) */}
      {started && <Confetti />}
      {started && <FloatingHearts />}

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center">
        
        {/* Hero Section: Always visible but changes state */}
        <Hero started={started} />

        {/* Initial Call to Action */}
        {!started && (
          <button
            onClick={handleStart}
            className="mt-12 group relative px-8 py-4 bg-white text-pink-500 font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 text-xl flex items-center gap-2">
              Tap for Surprise 🎁
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        )}

        {/* Content revealed after start */}
        {started && (
          <div className="w-full max-w-2xl flex flex-col items-center animate-fade-in-up">
            
            {/* Typed Message */}
            <div className="mt-8 mb-8 min-h-[120px] w-full bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/50">
              <Typewriter 
                text={`\n Happy Birthday Bhumi! 🎂\n Compiling another year of joy...\n  0 bugs found in your smile today 😁\n Running infinite loops of happiness...♾️\nMay your day be filled with joy, laughter, and all the happiness you deserve 💖`}
                speed={50}
              />
            </div>

            {/* Memory Timeline - Story of friendship */}
            <MemoryTimeline />

            {/* If Bhumi Were Code - Geeky Personality Card */}
            <CodeCard />

            {/* Interactive Cake Section */}
            <div className="w-full flex justify-center mb-12">
               <Cake />
            </div>

            {/* Gallery Section */}
            <div className={`transition-opacity duration-1000 ease-in-out w-full ${showGallery ? 'opacity-100' : 'opacity-0'}`}>
              <Gallery />
            </div>
            
            {/* Countdown to Next Birthday */}
            <div className={`transition-opacity duration-1000 delay-500 ease-in-out w-full ${showGallery ? 'opacity-100' : 'opacity-0'}`}>
               <Countdown />
            </div>

          </div>
        )}
      </main>
      
      {/* Decorative footer */}
      <footer className="relative z-10 py-6 text-center w-full text-pink-400/50 text-sm font-sans">
        Made with ❤️ for Bhumi
      </footer>
    </div>
  );
}