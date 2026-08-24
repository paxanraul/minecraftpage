"use client";

import { useEffect, useRef } from "react";

export function BackgroundMusic() {
  const musicRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;

    music.volume = 0.18;

    const stopWaitingForInteraction = () => {
      window.removeEventListener("pointerdown", startMusic, true);
      window.removeEventListener("touchstart", startMusic, true);
      window.removeEventListener("keydown", startMusic, true);
    };

    const startMusic = () => {
      void music.play().then(stopWaitingForInteraction).catch(() => undefined);
    };

    window.addEventListener("pointerdown", startMusic, true);
    window.addEventListener("touchstart", startMusic, { capture: true, passive: true });
    window.addEventListener("keydown", startMusic, true);
    startMusic();

    return stopWaitingForInteraction;
  }, []);

  return <>
    {/* Instrumental background music; no spoken content requires captions. */}
    {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
    <audio
      ref={musicRef}
      data-background-music
      src="/sounds/wet-hands-piano.mp3"
      autoPlay
      loop
      preload="auto"
      aria-hidden="true"
    />
  </>;
}
