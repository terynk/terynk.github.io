import Link from "next/link";
import type { CaseStudyRecord } from "@/data/caseStudies";

export default function CaseStudyNav({ previous, next, className = "" }: { previous: CaseStudyRecord; next: CaseStudyRecord; className?: string }) {
  return (
    <nav aria-label="More case studies" className={`flex flex-col gap-4 border-t border-oak/30 py-10 sm:flex-row sm:justify-between sm:py-14 ${className}`}>
      <Link href={`/work/${previous.slug}`} rel="prev" className="group flex max-w-full items-center gap-4 rounded-3xl border border-oak/30 bg-plaster-dark px-6 py-5 text-left transition-colors hover:bg-walnut-800 hover:text-plaster dark:bg-walnut-800 dark:hover:bg-walnut-700">
        <span aria-hidden="true" className="shrink-0 text-2xl">&larr;</span>
        <span className="min-w-0">
          <span className="block font-mono text-xs">Previous case study:</span>
          <span className="mt-1 block font-serif text-xl font-bold sm:text-2xl">{previous.title}</span>
        </span>
      </Link>
      <Link href={`/work/${next.slug}`} rel="next" className="group flex max-w-full items-center justify-end sm:ml-auto gap-4 rounded-3xl border border-oak/30 bg-plaster-dark px-6 py-5 text-right transition-colors hover:bg-walnut-800 hover:text-plaster dark:bg-walnut-800 dark:hover:bg-walnut-700">
        <span className="min-w-0">
          <span className="block font-mono text-xs">Next case study:</span>
          <span className="mt-1 block font-serif text-xl font-bold sm:text-2xl">{next.title}</span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-2xl">&rarr;</span>
      </Link>
    </nav>
  );
}
