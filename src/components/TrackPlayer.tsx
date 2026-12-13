"use client";

import { useState } from "react";
import type { CaseStudyRecord } from "@/data/caseStudies";

type TrackPlayerProps = Pick<CaseStudyRecord, "title" | "accent" | "date"> & { volume: number };

export default function TrackPlayer({ title, accent, date, volume }: TrackPlayerProps) {
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const trackNumber = String(volume).padStart(2, "0");

  return (
    <section className="track-presentation pt-4 pb-8 sm:pt-6 sm:pb-10" data-track-accent={accent} data-motion-paused={isMotionPaused} aria-labelledby="track-title">
      <div className="mx-auto max-w-4xl text-center">
        <div className="track-notes mb-2 flex h-10 justify-center gap-5" aria-hidden="true">
          {[0, 1, 2].map((note) => (
            <svg key={note} className="track-note" style={{ animationDelay: `${2 + note * .45}s` }} viewBox="0 0 24 28" fill="none" focusable="false">
              <path d="M8 21V7l12-3v14M8 11l12-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="5" cy="21" rx="4" ry="3" fill="currentColor" />
              <ellipse cx="17" cy="18" rx="4" ry="3" fill="currentColor" />
            </svg>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-xs sm:max-w-sm">
        <svg className="track-player-art block h-auto w-full overflow-visible" viewBox="182 80 442 262" fill="none" aria-hidden="true" focusable="false">
          <ellipse cx="398" cy="329" rx="197" ry="12" fill="var(--color-walnut-900)" opacity=".1" />
          <rect x="232" y="310" width="38" height="18" rx="5" fill="var(--color-walnut-900)" />
          <rect x="541" y="310" width="38" height="18" rx="5" fill="var(--color-walnut-900)" />
          <rect x="202" y="103" width="402" height="216" rx="24" fill="var(--color-oak)" />
          <rect x="213" y="112" width="380" height="194" rx="16" fill="var(--color-teak)" />
          <path d="M228 125h346M225 290h353M236 297h326" stroke="var(--color-oak-soft)" strokeWidth="2" opacity=".3" />
          <circle cx="348" cy="204" r="90" fill="var(--color-plaster-muted)" />
          <circle cx="348" cy="204" r="85" fill="var(--color-walnut-900)" />

          <g className="track-record-drop">
            <g className="track-record-spin">
              <circle cx="348" cy="204" r="80" fill="#171513" stroke="#0c0b0a" strokeWidth="3" />
              {[72, 65, 58, 51, 44, 37].map((radius) => <circle key={radius} cx="348" cy="204" r={radius} stroke="#45403b" strokeWidth=".8" />)}
              <path d="M293 161a70 70 0 0 1 36-24m33 136a70 70 0 0 0 37-24" stroke="var(--color-plaster)" strokeWidth="8" opacity=".1" />
              <circle cx="348" cy="204" r="29" fill="var(--track-accent)" />
              <text x="348" y="196" textAnchor="middle" fill="var(--color-plaster)" fontSize="7" fontFamily="var(--font-jakarta), sans-serif" fontWeight="700">TERYN KUM</text>
              <text x="348" y="219" textAnchor="middle" fill="var(--color-plaster)" fontSize="7" fontFamily="var(--font-jakarta), sans-serif">VOL. {trackNumber}</text>
              <circle cx="348" cy="204" r="5" fill="var(--color-plaster)" />
            </g>
          </g>

          <circle cx="540" cy="144" r="15" fill="var(--color-walnut-900)" />
          <circle cx="540" cy="144" r="10" fill="var(--color-plaster-muted)" />
          <g className="track-tonearm">
            <path d="M540 144v36l-116 58" stroke="var(--color-walnut-900)" strokeWidth="10" strokeLinecap="round" />
            <path d="M540 144v36l-116 58" stroke="var(--color-plaster-muted)" strokeWidth="6" strokeLinecap="round" />
            <rect x="414" y="230" width="25" height="13" rx="3" transform="rotate(-27 426 236)" fill="var(--color-walnut-900)" />
            <path d="m418 242-3 4" stroke="var(--color-coral-light)" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="552" cy="271" r="9" fill="var(--track-accent)" />
          <text x="491" y="281" fill="var(--color-plaster-muted)" fontSize="10" fontFamily="var(--font-jakarta), sans-serif" letterSpacing="2">33 RPM</text>
        </svg>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-walnut-700 dark:text-plaster/70">
          {date ? <p>{date}</p> : <span />}
          <button type="button" aria-pressed={isMotionPaused} onClick={() => setIsMotionPaused((paused) => !paused)} className="track-motion-toggle min-h-11 rounded-full border border-oak/30 px-4 py-2 transition-colors hover:bg-plaster-dark motion-reduce:hidden dark:hover:bg-walnut-800">
            Pause motion
          </button>
        </div>
      </div>

      <div className="mx-auto mt-4 max-w-3xl text-center">
        <h1 id="track-title" className="font-serif text-4xl leading-tight font-bold text-balance sm:text-5xl">{title}</h1>
      </div>
    </section>
  );
}
