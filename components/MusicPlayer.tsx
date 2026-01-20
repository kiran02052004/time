import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

// Single background track
const TRACK_URL =
  "public\\happy-birthday-467864.mp3";

export const MusicPlayer = forwardRef<HTMLAudioElement>((props, ref) => {
  const internalAudioRef = useRef<HTMLAudioElement>(null);

  // Expose audio element via ref (keeps compatibility)
  useImperativeHandle(ref, () => internalAudioRef.current as HTMLAudioElement);

  useEffect(() => {
    const audio = internalAudioRef.current;
    if (!audio) return;

    audio.volume = 0.6;
    audio.loop = true;

    // Try autoplay
    audio.play().catch(() => {
      // If blocked, play on first user interaction
      const unlock = () => {
        audio.play();
        document.removeEventListener("click", unlock);
      };
      document.addEventListener("click", unlock);
    });
  }, []);

  // 🔇 No UI, background only
  return (
    <audio
      ref={internalAudioRef}
      src={TRACK_URL}
      autoPlay
      loop
      hidden
    />
  );
});

MusicPlayer.displayName = "MusicPlayer";
