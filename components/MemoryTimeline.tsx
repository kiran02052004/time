import React, { useEffect, useRef, useState } from "react";

const logs = [
  "booting friendship.core … ✔",
  "loading shared memories … ✔",
  "initializing laughter.engine … ✔",
  "checking kindness.module … passed 💖",
  "injecting infinite smiles … done 😊",
  "system note: today belongs to you ✨",
  "runtime status: happiness running ♾️",
];

export const MemoryTimeline: React.FC = () => {
  const [output, setOutput] = useState<string[]>([]);
  const [cursor, setCursor] = useState(true);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // replay when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOutput([]);
        }
      },
      { threshold: 0.6 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // stream logs
  useEffect(() => {
    if (output.length >= logs.length) return;

    const timeout = setTimeout(() => {
      setOutput((prev) => [...prev, logs[prev.length]]);
    }, 700);

    return () => clearTimeout(timeout);
  }, [output]);

  // cursor blink
  useEffect(() => {
    const blink = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(blink);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full max-w-3xl mx-auto my-20 px-4"
    >
      {/* Title */}
      <h3 className="text-center text-3xl md:text-4xl font-handwriting mb-10
        text-slate-700 dark:text-slate-200">
        Happiness Console 💫
      </h3>

      {/* Console */}
      <div className="
        bg-black/80 text-green-400
        font-mono text-sm md:text-base
        rounded-3xl
        p-6 md:p-8
        shadow-2xl
        border border-green-500/30
        backdrop-blur-xl
      ">
        <p className="mb-4 text-green-300">
          user@friendship:~$ run birthday.sh
        </p>

        {output.map((line, i) => (
          <p key={i} className="mb-2 animate-fade-in-up">
            {line}
          </p>
        ))}

        {output.length < logs.length && (
          <span className="text-green-400">
            {cursor ? "▌" : " "}
          </span>
        )}
      </div>

      {/* Soft emotional close */}
      {output.length === logs.length && (
        <p className="mt-8 text-center text-slate-600 dark:text-slate-300 leading-relaxed animate-fade-in-up">
          No past logs. No future predictions.  
          Just a system that’s grateful you exist. 💖
        </p>
      )}
    </section>
  );
};
