import React, { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  text,
  speed = 50,
}) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    // Grapheme-safe (handles Unicode, emojis, special chars)
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });

    const characters = Array.from(
      segmenter.segment(text),
      (segment) => segment.segment
    );

    let index = 0;
    setDisplayedText("");

    const intervalId = setInterval(() => {
      if (index >= characters.length) {
        clearInterval(intervalId);
        return;
      }

      setDisplayedText((prev) => prev + characters[index]);
      index++;
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return (
    <div className="font-sans text-lg md:text-xl text-brand-dark whitespace-pre-wrap leading-relaxed">
      {displayedText}
      <span className="animate-pulse text-pink-500">|</span>
    </div>
  );
};
