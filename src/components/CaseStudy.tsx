import Image from "next/image";
import Link from "next/link";
import type { CaseStudyRecord } from "@/data/caseStudies";

type CaseStudyProps = CaseStudyRecord & { volume: number };

const sleeveStyles = {
  pink: "from-vermilion via-amber-800 to-walnut-900",
  teak: "from-warmblue via-warmblue-dark to-walnut-900",
  red: "from-coral via-amber-900 to-walnut-800",
};

export default function CaseStudy({ volume, ...study }: CaseStudyProps) {
  return (
    <article data-scroll-reveal className="project-card min-w-0">
      <Link href={`/work/${study.slug}`} className="group block w-full rounded-2xl text-left" aria-label={`Play ${study.title} case study`}>
        <span className="sleeve-frame relative block rounded-2xl border border-oak/40 bg-teak p-3.5 transition-all duration-300 group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
          <span className="vinyl-disc absolute top-2 right-2 z-0 flex h-[95%] w-full items-center justify-center rounded-full border-4 border-stone-800 bg-walnut-900 transition-all duration-500 group-hover:translate-x-9 group-focus-visible:translate-x-9" aria-hidden="true">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-walnut-900 bg-vermilion font-mono text-[7px] font-bold text-white">33 RPM</span>
          </span>
          <span className={`relative z-10 flex aspect-square flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-linear-to-br ${sleeveStyles[study.accent]} p-5 text-white`}>
            {study.image && <Image src={study.image} alt="" fill unoptimized sizes="(max-width: 768px) 90vw, 360px" className="object-cover" />}
            <span className="absolute inset-0 bg-linear-to-t from-walnut-900/90 via-walnut-900/20 to-transparent" aria-hidden="true" />
            <span className="relative flex items-start justify-between gap-2">
              <span className="rounded bg-black/40 px-2 py-0.5 font-mono text-[9px] backdrop-blur">LP VOL. {String(volume).padStart(2, "0")}</span>
              {study.placeholder && <span className="font-mono text-xs font-bold text-plaster">PLACEHOLDER</span>}
            </span>
            <span className="relative space-y-1">
              <span className="mb-2 block h-1 w-8 bg-coral-light" />
              <span className="block font-serif text-xl leading-tight font-bold transition-colors group-hover:text-amber-200">{study.title}</span>
              <span className="block text-xs text-plaster/90">{study.category}</span>
            </span>
          </span>
          <span className="mt-3 flex items-center justify-between gap-2 px-1 font-mono text-xs text-plaster">
            <span className="uppercase">{study.category}</span>
            <span className="shrink-0 font-bold text-coral-light group-hover:underline">PLAY TRACK <span aria-hidden="true">&rarr;</span></span>
          </span>
        </span>
      </Link>
    </article>
  );
}
