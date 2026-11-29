"use client";

import { useEffect, useRef, useState } from "react";

export default function ReadingNook({ onNotify }: { onNotify: (message: string) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => () => {
    if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close();
  }, []);

  const toggleVinyl = async () => {
    try {
      if (isPlaying) {
        await audioRef.current?.suspend();
        setIsPlaying(false);
        onNotify("Vinyl preview paused.");
        return;
      }

      const audio = audioRef.current ?? new AudioContext();
      audioRef.current = audio;
      await audio.resume();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(440, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, audio.currentTime + .3);
      gain.gain.setValueAtTime(.08, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .4);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + .4);
      setIsPlaying(true);
      onNotify("Turntable chime preview playing.");
    } catch (error) {
      onNotify(`Audio preview could not start: ${error instanceof Error ? error.message : "audio is unavailable"}.`);
    }
  };

  return (
    <div className="space-y-6 lg:col-span-5">
      <div data-scroll-reveal className="relative overflow-hidden rounded-3xl border-4 border-teak bg-walnut-900 p-6 text-plaster shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-walnut-700 pb-3">
          <div className="flex items-center gap-2"><span className="h-3 w-3 animate-pulse rounded-full bg-vermilion" aria-hidden="true" /><h3 className="font-mono text-xs font-bold text-coral-light uppercase">HI-FI TURNTABLE</h3></div>
          <span className="font-mono text-[10px] text-amber-200">ON THE PLATTER</span>
        </div>
        <div className="flex items-center gap-6">
          <div className={`spinning relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-walnut-800 bg-stone-950 shadow-inner${isPlaying ? "" : " record-paused"}`} aria-hidden="true">
            <div className="absolute inset-2 rounded-full border border-stone-800" />
            <div className="absolute inset-4 rounded-full border border-stone-800" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-stone-900 bg-vermilion"><div className="h-2 w-2 rounded-full bg-walnut-900" /></div>
          </div>
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-[10px] font-bold text-coral-light uppercase">ON THE PLATTER</p>
            <h4 className="font-serif text-lg font-bold text-white">&quot;Take Five&quot;</h4>
            <p className="text-xs text-plaster/70">Dave Brubeck Quartet (1959)</p>
            <button type="button" onClick={toggleVinyl} aria-describedby="vinyl-preview-note" className="mt-2.5 flex items-center gap-1.5 rounded-full bg-vermilion px-3.5 py-1.5 text-xs font-bold text-white shadow transition hover:bg-vermilion-hover">
              <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={isPlaying ? "M6 5h4v14H6zm8 0h4v14h-4z" : "M8 5v14l11-7z"} /></svg>
              <span>{isPlaying ? "Pause Vinyl" : "Play Vinyl"}</span>
            </button>
            <p id="vinyl-preview-note" className="sr-only">Plays a short synthesized chime and spins the record, not the original recording.</p>
          </div>
        </div>
      </div>
      <div data-scroll-reveal className="bg-checker-terracotta relative flex min-h-60 flex-col justify-between overflow-hidden rounded-3xl border-4 border-walnut-800 p-6 shadow-warm-frame">
        <blockquote className="relative z-10 rounded-2xl border border-white/10 bg-walnut-900/90 p-5 text-plaster backdrop-blur">
          <p className="font-serif text-sm leading-relaxed font-medium italic">&ldquo;I believe digital space, much like architecture, should be tactile, intuitive, and welcoming.&rdquo;</p>
        </blockquote>
        <div className="z-10 mt-4 flex flex-wrap items-center justify-between gap-2 rounded-full bg-plaster/90 px-3.5 py-2 font-mono text-xs font-bold text-walnut-900 backdrop-blur dark:bg-walnut-900/90 dark:text-plaster"><span>MID-CENTURY READING NOOK</span><span className="text-vermilion">EAMES &amp; BERTOIA</span></div>
      </div>
    </div>
  );
}
