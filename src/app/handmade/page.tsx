import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { handmadePhotos } from "@/data/handmadeGallery";

export const metadata: Metadata = {
  title: "Handmade | Teryn Kum",
  description: "Crochet, knitting, and origami. A gallery for work made by hand.",
};

export default function HandmadePage() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#handmade-content">Skip to gallery</a>
      <header className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-10">
        <Link href="/#about" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-oak/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-plaster-dark dark:hover:bg-walnut-800">
          <span aria-hidden="true">&larr;</span> Back to About
        </Link>
      </header>
      <main id="handmade-content" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">Yarn, paper, and a little patience</p>
          <h1 className="font-serif text-5xl font-bold sm:text-6xl">Handmade</h1>
          <p className="mt-4 leading-relaxed text-walnut-700 dark:text-plaster/80">Crochet, knitting, and origami. Made by hand.</p>
        </div>
        <ul aria-label="Handmade photo gallery" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {handmadePhotos.map((photo) => (
            <li key={photo.id}>
              <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-oak/40 bg-plaster-dark dark:border-oak-soft/40 dark:bg-walnut-800">
                {photo.src ? (
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                ) : (
                  <div role="img" aria-label={`${photo.craft} photo placeholder`} className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-walnut-700 dark:text-plaster/70">
                    <svg className="h-12 w-12 opacity-60" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
                      <rect x="5" y="7" width="38" height="34" rx="5" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="16" cy="18" r="4" stroke="currentColor" strokeWidth="1.5" />
                      <path d="m6 34 10-10 8 8 8-12 10 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-serif text-xl font-bold">Photo coming soon</span>
                    <span className="font-mono text-xs">{photo.craft}</span>
                  </div>
                )}
                <figcaption className="sr-only">{photo.craft}{photo.src ? "" : " photo placeholder"}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
