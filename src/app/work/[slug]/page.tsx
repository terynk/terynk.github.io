import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackPlayer from "@/components/TrackPlayer";
import { caseStudies } from "@/data/caseStudies";

type TrackPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

function getStudy(slug: string) {
  const study = caseStudies.find((record) => record.slug === slug);
  if (!study) notFound();
  return study;
}

export async function generateMetadata({ params }: TrackPageProps): Promise<Metadata> {
  const study = getStudy((await params).slug);
  return {
    title: `${study.title} | Teryn Kum`,
    description: study.summary,
  };
}

export default async function TrackPage({ params }: TrackPageProps) {
  const study = getStudy((await params).slug);
  const index = caseStudies.indexOf(study);
  const nextTrack = caseStudies[(index + 1) % caseStudies.length];

  return (
    <div className="portfolio">
      <a className="skip-link" href="#track-content">Skip to case study</a>
      <header className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-10">
        <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-oak/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-plaster-dark dark:hover:bg-walnut-800">
          <span aria-hidden="true">&larr;</span> Back to Work
        </Link>
      </header>
      <main id="track-content" tabIndex={-1} className="mx-auto max-w-6xl px-5 sm:px-8">
        <TrackPlayer key={study.slug} title={study.title} image={study.image} accent={study.accent} volume={index + 1} />

        <div className="grid items-start gap-10 border-t border-oak/30 pt-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <figure className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-oak/30 bg-walnut-900">
              <Image src={study.image} alt={study.imageAlt} fill unoptimized sizes="(max-width: 1024px) 90vw, 460px" className="object-contain p-6" />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-xs text-walnut-700 dark:text-plaster/70">
              <span>{study.category}</span>
              <span>{study.placeholder ? "PLACEHOLDER SLEEVE" : `LP VOL. ${String(index + 1).padStart(2, "0")}`}</span>
            </figcaption>
          </figure>
          <div className="space-y-8">
            <section aria-labelledby="track-brief">
              <p className="mb-3 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">Behind the record</p>
              <h2 id="track-brief" className="mb-4 font-serif text-3xl font-bold">Project Challenge &amp; Brief</h2>
              <p className="leading-relaxed text-walnut-700 dark:text-plaster/80">{study.body}</p>
            </section>
            <section aria-labelledby="track-details" className="rounded-3xl border border-oak/30 bg-plaster-dark p-6 dark:bg-walnut-800">
              <h2 id="track-details" className="mb-5 font-serif text-2xl leading-snug font-bold">{study.subtitle}</h2>
              <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">
                {study.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </section>
            <section aria-labelledby="track-engineering">
              <h2 id="track-engineering" className="mb-4 font-serif text-xl font-bold">Design System &amp; Engineering</h2>
              <ul className="flex flex-wrap gap-2">
                {study.highlights.map((highlight) => <li key={highlight} className="rounded-full border border-oak/30 bg-plaster-dark px-3 py-2 font-mono text-xs dark:bg-walnut-800">{highlight}</li>)}
              </ul>
            </section>
          </div>
        </div>

        <nav aria-label="Case study tracks" className="mt-16 flex justify-end border-t border-oak/30 py-10 sm:mt-24 sm:py-14">
          <Link href={`/work/${nextTrack.slug}`} rel="next" className="group flex max-w-full items-center gap-4 rounded-3xl border border-oak/30 bg-plaster-dark px-6 py-5 text-right transition-colors hover:bg-walnut-800 hover:text-plaster dark:bg-walnut-800 dark:hover:bg-walnut-700">
            <span className="min-w-0">
              <span className="block font-mono text-xs">View next track:</span>
              <span className="mt-1 block font-serif text-xl font-bold sm:text-2xl">{nextTrack.title}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-2xl">&rarr;</span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
