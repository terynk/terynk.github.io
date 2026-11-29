"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type CaseStudyProps = {
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  subtitle: string;
  body: string;
  details: string[];
  accent: "pink" | "teak" | "red";
  volume: number;
  placeholder?: boolean;
};

const sleeveStyles = {
  pink: "from-vermilion via-amber-800 to-walnut-900",
  teak: "from-warmblue via-warmblue-dark to-walnut-900",
  red: "from-coral via-amber-900 to-walnut-800",
};

export default function CaseStudy({ volume, ...study }: CaseStudyProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <article data-scroll-reveal className="project-card min-w-0">
      <button type="button" className="group block w-full text-left" onClick={() => setIsOpen(true)} aria-label={`Inspect ${study.title}`} aria-haspopup="dialog">
        <span className="sleeve-frame relative block rounded-2xl border border-oak/40 bg-teak p-3.5 transition-all duration-300 group-hover:-translate-y-2">
          <span className="vinyl-disc absolute top-2 right-2 z-0 flex h-[95%] w-full items-center justify-center rounded-full border-4 border-stone-800 bg-walnut-900 transition-all duration-500 group-hover:translate-x-9" aria-hidden="true">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-walnut-900 bg-vermilion font-mono text-[7px] font-bold text-white">33 RPM</span>
          </span>
          <span className={`relative z-10 flex aspect-square flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-linear-to-br ${sleeveStyles[study.accent]} p-5 text-white`}>
            <span className="flex items-start justify-between gap-2">
              <span className="rounded bg-black/40 px-2 py-0.5 font-mono text-[9px] backdrop-blur">LP VOL. {String(volume).padStart(2, "0")}</span>
              <span className="font-mono text-xs font-bold text-plaster">{study.placeholder ? "PLACEHOLDER" : "TERYN KUM"}</span>
            </span>
            <span className="space-y-1">
              <span className="mb-2 block h-1 w-8 bg-coral-light" />
              <span className="block font-serif text-xl leading-tight font-bold transition-colors group-hover:text-amber-200">{study.title}</span>
              <span className="block text-xs text-plaster/90">{study.category}</span>
            </span>
          </span>
          <span className="mt-3 flex items-center justify-between gap-2 px-1 font-mono text-xs text-plaster">
            <span className="uppercase">{study.category}</span>
            <span className="shrink-0 font-bold text-coral-light group-hover:underline">INSPECT →</span>
          </span>
        </span>
      </button>
      <dialog ref={dialogRef} className="project-drawer" aria-labelledby={titleId} onClose={() => setIsOpen(false)} onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }} onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}>
        <div className="drawer-panel border border-oak/40 shadow-2xl dark:bg-walnut-800">
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-oak/30 bg-plaster-dark/50 p-6 dark:bg-walnut-900/50">
            <div>
              <span className="rounded bg-vermilion px-2 py-0.5 font-mono text-[10px] font-bold text-white uppercase">{study.category}</span>
              <h2 id={titleId} className="mt-1 font-serif text-2xl font-bold">{study.title}</h2>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} autoFocus aria-label="Close case study" title="Close case study" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plaster-dark font-bold text-walnut-900 transition hover:bg-vermilion hover:text-white dark:bg-walnut-700 dark:text-plaster">✕</button>
          </header>
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
            <div className="drawer-visual relative aspect-video overflow-hidden rounded-2xl border border-oak/30 bg-walnut-900 shadow-inner">
              <Image src={study.image} alt={study.imageAlt} fill unoptimized sizes="(max-width: 640px) 90vw, 600px" />
            </div>
            <div>
              <h3 className="mb-2 font-serif text-lg font-bold text-vermilion">Project Challenge &amp; Brief</h3>
              <p className="text-sm leading-relaxed text-walnut-800/80 dark:text-plaster/80">{study.body}</p>
            </div>
            <div className="rounded-2xl border border-oak/30 bg-plaster-dark p-4 dark:bg-walnut-900">
              <h3 className="mb-3 font-serif text-lg font-bold">{study.subtitle}</h3>
              <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-walnut-800/80 dark:text-plaster/80">
                {study.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-serif text-lg font-bold">Design System &amp; Engineering</h3>
              <div className="flex flex-wrap gap-2">
                {study.highlights.map((highlight) => <span key={highlight} className="rounded-full bg-plaster-dark px-3 py-1 font-mono text-xs font-medium dark:bg-walnut-900">{highlight}</span>)}
              </div>
            </div>
          </div>
          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-oak/30 bg-plaster-dark/50 p-4 dark:bg-walnut-900/50">
            <span className="font-mono text-xs text-stone-600 dark:text-stone-400">CASE STUDY SLEEVE</span>
            <button type="button" onClick={() => setIsOpen(false)} className="rounded-xl bg-vermilion px-5 py-2 text-xs font-bold text-white transition hover:bg-vermilion-hover">Close Sleeve</button>
          </footer>
        </div>
      </dialog>
    </article>
  );
}
