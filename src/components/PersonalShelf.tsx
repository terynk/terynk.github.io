import Link from "next/link";
import BookList from "@/components/BookList";
import { books } from "@/data/books";

const shows = ["Modern Family", "New Girl", "This Is Us", "Suits"];

function HandmadeIllustration() {
  return (
    <svg className="h-44 w-full" viewBox="0 0 280 180" fill="none" aria-hidden="true" focusable="false">
      <path d="m101 34 71 116M174 34l-73 116" stroke="var(--color-oak)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="101" cy="34" r="4" fill="var(--color-oak-soft)" />
      <circle cx="174" cy="34" r="4" fill="var(--color-oak-soft)" />
      <rect x="103" y="77" width="69" height="69" rx="7" fill="var(--color-coral)" />
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row} stroke="var(--color-vermilion-hover)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".65">
          {[0, 1, 2, 3, 4, 5].map((column) => <path key={column} d={`m${109 + column * 10} ${85 + row * 12} 3.5 5 3.5-5`} />)}
        </g>
      ))}
      <path d="M105 136c-10 20-26 22-36 8" stroke="var(--color-warmblue)" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(2 9) scale(.9)">
        <circle cx="67" cy="117" r="32" fill="var(--color-warmblue)" />
        <g stroke="var(--color-warmblue-soft)" strokeWidth="2" opacity=".7">
          <path d="M43 96c26 1 43 16 48 41M37 106c23 0 44 14 49 37M36 117c19-1 35 9 44 28M52 88c-3 15 5 34 29 55M66 86c-9 12-10 34 4 62M78 88c-11 13-15 26-11 60" />
        </g>
        <path d="M43 140c-17 1-29 8-24 18 5 9 23 7 28-1" stroke="var(--color-warmblue)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(181 49) scale(.78)">
        <path d="m14 2 17 61 17 9L14 2Z" fill="var(--color-vermilion)" />
        <path d="m31 63 19-17 15 20 12-43 10-4 24 15-27-9-9 63-10 14-34-39Z" fill="var(--color-vermilion-hover)" />
        <path d="m31 63 19-17 15 34-34-17Z" fill="var(--color-vermilion)" />
        <path d="m65 80 12-57 10-4-7 9-5 60-10 14V80Z" fill="var(--color-vermilion)" />
        <path d="m31 63 34 17-7 22-58 12 14-33 17-18Z" fill="var(--color-vermilion)" />
        <path d="m31 63 34 17-7 22m-8-56 15 34m12-57 10-4 24 15" stroke="var(--color-coral-light)" strokeWidth="1.2" strokeLinejoin="round" opacity=".7" />
      </g>
    </svg>
  );
}

export default function PersonalShelf() {
  return (
    <section aria-labelledby="personal-shelf-title" className="mt-16 border-t border-oak/30 pt-12">
      <div data-scroll-reveal className="mb-8 max-w-2xl">
        <p className="mb-3 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">A little life outside of work</p>
        <h3 id="personal-shelf-title" className="font-serif text-3xl font-bold text-walnut-800 sm:text-4xl dark:text-plaster">Off the clock, still curious.</h3>
        <p className="mt-3 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">A few things I make, read, and watch.</p>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        <Link href="/handmade" data-scroll-reveal aria-labelledby="handmade-title handmade-gallery-link" className="group flex flex-col rounded-3xl border border-oak/80 bg-plaster-dark/40 p-6 hover:border-vermilion-hover dark:border-oak-soft/80 dark:bg-walnut-800/50 dark:hover:border-coral-light">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h4 id="handmade-title" className="font-serif text-2xl font-bold">Handmade</h4>
            <span className="font-mono text-[10px] font-bold tracking-widest text-walnut-700 uppercase dark:text-plaster/70">Yarn &amp; paper</span>
          </div>
          <div className="mb-6 rounded-2xl bg-plaster-dark dark:bg-walnut-900">
            <HandmadeIllustration />
          </div>
          <h5 className="font-serif text-xl font-bold">Crochet, knitting &amp; origami</h5>
          <p className="mt-2 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">A different kind of building. Made by hand, with yarn and paper instead of code.</p>
          <span id="handmade-gallery-link" className="mt-auto flex items-center justify-between gap-3 pt-6 font-mono text-xs font-bold text-vermilion-hover group-hover:underline group-focus-visible:underline dark:text-coral-light">
            View gallery <span aria-hidden="true">&rarr;</span>
          </span>
        </Link>

        <Link href="/bookshelf" data-scroll-reveal aria-labelledby="read-title bookshelf-link" className="group flex flex-col rounded-3xl border border-oak/80 bg-plaster-dark/40 p-6 hover:border-vermilion-hover dark:border-oak-soft/80 dark:bg-walnut-800/50 dark:hover:border-coral-light">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h4 id="read-title" className="font-serif text-2xl font-bold">Read</h4>
            <span className="font-mono text-[10px] font-bold tracking-widest text-walnut-700 uppercase dark:text-plaster/70">On my bookshelf</span>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">A few books I&apos;ve spent time with.</p>
          <p id="books-scroll-hint" className="mb-3 font-mono text-[10px] text-walnut-700 dark:text-plaster/70">Scroll to browse all {books.length} books</p>
          <div role="region" aria-label="Bookshelf preview" aria-describedby="books-scroll-hint" className="max-h-80 overflow-y-auto overscroll-y-contain pr-2 [scrollbar-gutter:stable]">
            <BookList preview />
          </div>
          <span id="bookshelf-link" className="mt-auto flex min-h-11 items-center justify-between gap-3 pt-6 font-mono text-xs font-bold text-vermilion-hover group-hover:underline group-focus-visible:underline dark:text-coral-light">
            View entire bookshelf <span aria-hidden="true">&rarr;</span>
          </span>
        </Link>

        <section data-scroll-reveal aria-labelledby="watched-title" className="rounded-3xl border border-oak/80 bg-plaster-dark/40 p-6 dark:border-oak-soft/80 dark:bg-walnut-800/50">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h4 id="watched-title" className="font-serif text-2xl font-bold">Watched</h4>
            <span className="font-mono text-[10px] font-bold tracking-widest text-walnut-700 uppercase dark:text-plaster/70">On the TV</span>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">A few shows I enjoy settling in with.</p>
          <ul className="space-y-3">
            {shows.map((show) => (
              <li key={show} className="flex items-center gap-3 rounded-2xl bg-plaster-dark p-3 dark:bg-walnut-900">
                <svg className="h-9 w-10 shrink-0 text-warmblue dark:text-warmblue-light" viewBox="0 0 40 36" fill="none" aria-hidden="true" focusable="false">
                  <path d="m13 3 7 5 7-5M13 32h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <rect x="3" y="9" width="34" height="21" rx="5" stroke="currentColor" strokeWidth="2" />
                  <rect x="7" y="13" width="20" height="13" rx="2" fill="currentColor" opacity=".2" />
                  <circle cx="32" cy="16" r="1.5" fill="currentColor" />
                  <circle cx="32" cy="23" r="1.5" fill="currentColor" />
                </svg>
                <h5 className="font-serif text-lg font-bold">{show}</h5>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

