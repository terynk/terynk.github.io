import { books } from "@/data/books";

export default function BookList({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? "h5" : "h2";

  return (
    <ul className={preview ? "" : "grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"}>
      {books.map((book, index) => (
        <li key={book.title} className="flex min-h-40 items-center gap-4 border-t border-oak/25 py-4">
          <div aria-hidden="true" className={`flex shrink-0 items-end rounded-r-lg border-l-4 border-walnut-900/40 p-2.5 text-plaster ${preview ? "h-20 w-12" : "h-24 w-16"} ${book.cover}`}>
            <span className="w-full border-t border-plaster/60 pt-1 font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="min-w-0">
            <Heading className="font-serif text-lg leading-snug font-bold">{book.title}</Heading>
            <p className="mt-1 text-sm text-walnut-700 dark:text-plaster/80">{book.author}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
