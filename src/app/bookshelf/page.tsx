import type { Metadata } from "next";
import Link from "next/link";
import BookList from "@/components/BookList";

export const metadata: Metadata = {
  title: "Bookshelf | Teryn Kum",
  description: "A few books I've spent time with.",
};

export default function BookshelfPage() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#bookshelf-content">Skip to bookshelf</a>
      <header className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-10">
        <Link href="/#about" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-oak/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-plaster-dark dark:hover:bg-walnut-800">
          <span aria-hidden="true">&larr;</span> Back to About
        </Link>
      </header>
      <main id="bookshelf-content" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">On my bookshelf</p>
          <h1 className="font-serif text-5xl font-bold sm:text-6xl">Bookshelf</h1>
          <p className="mt-4 leading-relaxed text-walnut-700 dark:text-plaster/80">A few books I&apos;ve spent time with.</p>
        </div>
        <BookList />
      </main>
    </div>
  );
}
