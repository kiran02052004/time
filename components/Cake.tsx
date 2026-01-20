import React, { useState, useEffect, useRef } from 'react';

export const Cake: React.FC = () => {
  const [candles, setCandles] = useState([true, true, true]); // true = lit
  const [timeLeft, setTimeLeft] = useState(10);
  const [showCake, setShowCake] = useState(false);
  const [audioListening, setAudioListening] = useState(false);

  const allOut = candles.every(c => !c);

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setShowCake(true);
    }
  }, [timeLeft]);

  // Microphone Logic to detect "blowing" sound
  useEffect(() => {
    if (showCake && !allOut) {
      let audioContext: AudioContext;
      let analyser: AnalyserNode;
      let microphone: MediaStreamAudioSourceNode;
      let rafId: number;
      let mediaStream: MediaStream | null = null;

      const startListening = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStream = stream;
          setAudioListening(true);
          
          audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          analyser = audioContext.createAnalyser();
          microphone = audioContext.createMediaStreamSource(stream);
          microphone.connect(analyser);
          
          analyser.fftSize = 256;
          const bufferLength = analyser.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);

          const checkVolume = () => {
            if (!analyser) return;
            
            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            // Focus on lower frequencies where breath/wind noise often lives
            for(let i = 0; i < bufferLength; i++) {
              sum += dataArray[i];
            }
            const average = sum / bufferLength;

            // Threshold for blowing (adjust based on testing, ~30-40 usually good for breath close to mic)
            if (average > 35) {
              blowOutRandomCandle();
            }
            
            if (!allOut) {
               rafId = requestAnimationFrame(checkVolume);
            }
          };

          checkVolume();

        } catch (err) {
          console.log("Microphone access denied or error", err);
          setAudioListening(false);
        }
      };

      // Slight delay to allow UI to settle before asking permissions
      const timeoutId = setTimeout(startListening, 500);

      return () => {
        clearTimeout(timeoutId);
        if (audioContext) audioContext.close();
        if (rafId) cancelAnimationFrame(rafId);
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
        }
      };
    }
  }, [showCake, allOut]);

  // Helper to blow candles one by one or randomly when blowing
  const blowOutRandomCandle = () => {
    setCandles(prev => {
        const litIndices = prev.map((lit, i) => lit ? i : -1).filter(i => i !== -1);
        if (litIndices.length === 0) return prev;
        
        // Randomly pick one lit candle to extinguish
        const newCandles = [...prev];
        const randomIndex = litIndices[Math.floor(Math.random() * litIndices.length)];
        newCandles[randomIndex] = false;
        return newCandles;
    });
  };

  const blowCandle = (index: number) => {
    const newCandles = [...candles];
    newCandles[index] = false;
    setCandles(newCandles);
  };

  return (
    <div className="flex flex-col items-center justify-center my-12 animate-fade-in-up min-h-[350px]">
      {!showCake ? (
        <div className="flex flex-col items-center justify-center">
            <h3 className="text-2xl font-bold text-pink-400 font-handwriting mb-6 animate-pulse">
                Surprise arriving in...
            </h3>
            {/* Circular Progress Timer */}
            <div className="relative flex items-center justify-center w-32 h-32 bg-white/50 backdrop-blur-sm rounded-full shadow-xl border-4 border-pink-100">
                <span className="text-5xl font-bold text-slate-700 font-mono relative z-10">
                    {timeLeft}
                </span>
                <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                     <circle 
                        cx="50" cy="50" r="46" 
                        fill="none" 
                        stroke="#fbcfe8" 
                        strokeWidth="4"
                     />
                     <circle 
                        cx="50" cy="50" r="46" 
                        fill="none" 
                        stroke="#ec4899" 
                        strokeWidth="4"
                        strokeDasharray="289"
                        strokeDashoffset={289 - (289 * timeLeft) / 10}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-linear"
                     />
                </svg>
            </div>
            <p className="mt-4 text-slate-500 font-sans text-sm animate-bounce">Get ready to make a wish!</p>
        </div>
      ) : (
        <div className="animate-scale-in flex flex-col items-center">
             <div className="relative group cursor-pointer" onClick={() => !allOut && blowOutRandomCandle()}>
                {/* Cake Base */}
                <div className="relative w-64 h-32 bg-pink-200 rounded-b-lg rounded-t-sm shadow-xl flex items-end justify-center transform hover:scale-105 transition-transform duration-300">
                    {/* Icing Drips */}
                    <div className="absolute top-0 left-0 w-full h-8 bg-pink-300 rounded-full transform -translate-y-1/2 flex justify-around">
                       <div className="w-8 h-8 bg-pink-300 rounded-full translate-y-2"></div>
                       <div className="w-8 h-8 bg-pink-300 rounded-full translate-y-1"></div>
                       <div className="w-8 h-8 bg-pink-300 rounded-full translate-y-3"></div>
                       <div className="w-8 h-8 bg-pink-300 rounded-full translate-y-1"></div>
                       <div className="w-8 h-8 bg-pink-300 rounded-full translate-y-2"></div>
                    </div>
                    
                    {/* Cake Layer Detail */}
                    <div className="w-full h-2 bg-pink-300/50 absolute bottom-12"></div>
                    
                    {/* Candles */}
                    <div className="absolute -top-6 flex gap-8 z-10">
                      {candles.map((isLit, i) => (
                        <div 
                          key={i} 
                          className="relative flex flex-col items-center group/candle" 
                          onClick={(e) => { e.stopPropagation(); blowCandle(i); }}
                        >
                          {isLit ? (
                            /* Lit Candle Flame */
                            <div 
                              className="w-4 h-6 bg-orange-400 rounded-full blur-[1px] animate-flicker relative"
                              style={{ 
                                  boxShadow: '0 0 10px 2px orange',
                                  transformOrigin: 'bottom center',
                                  animationDelay: `-${i * 0.5}s`
                              }}
                            >
                              {/* Inner flame core with independent pulse */}
                              <div className="w-2 h-3 bg-yellow-200 rounded-full mx-auto mt-2 animate-pulse"></div>
                            </div>
                          ) : (
                            /* Blown Out Smoke Effect */
                            <div 
                                className="w-3 h-3 bg-gray-400 rounded-full blur-[2px] animate-smoke absolute -top-2 opacity-0"
                            ></div>
                          )}
                          
                          {/* Candle Stick */}
                          <div className="w-4 h-8 bg-gradient-to-b from-blue-200 to-blue-400 rounded-sm border-b border-blue-500 shadow-sm mt-1"></div>
                        </div>
                      ))}
                    </div>
                </div>

                {/* Plate */}
                <div className="w-72 h-4 bg-white/80 rounded-full shadow-lg mt-1 mx-auto backdrop-blur-sm"></div>
             </div>

             <div className={`mt-8 text-center transition-all duration-700 min-h-[80px] ${allOut ? 'opacity-100 transform translate-y-0' : 'opacity-100'}`}>
                {allOut ? (
                    <div className="animate-fade-in-up">
                         <h3 className="text-3xl font-bold font-handwriting text-pink-600 mb-2 drop-shadow-sm">Yay! Make a wish! ✨</h3>
                         <p className="text-slate-500 text-sm">Wishing you happiness, success, and a wonderful year ahead, Bhumi! 💖 🐛❤️</p>
                    </div>
                ) : (
                    <div>
                        <p className="text-xl font-handwriting text-slate-500">
                           {audioListening ? "Blow on your screen! 🎤💨" : "Tap the candles to blow! 🕯️"}
                        </p>
                        {audioListening && <p className="text-xs text-pink-400 mt-1 font-semibold animate-pulse">(Microphone Active)</p>}
                    </div>
                )}
             </div>
        </div>
      )}
    </div>
  );
};