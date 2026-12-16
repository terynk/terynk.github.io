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
  const previousTrack = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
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
        <TrackPlayer key={study.slug} title={study.title} date={study.date} accent={study.accent} volume={index + 1} />

        <div className="border-t border-oak/30 pt-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {(study.impact || study.link) && (
              <section aria-labelledby="track-impact">
                <p className="mb-3 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">Overview</p>
                <h2 id="track-impact" className="mb-5 font-serif text-2xl font-bold">Direct Impact</h2>
                {study.impact?.stats && (
                  <dl className="mb-6 grid gap-4 sm:grid-cols-2">
                    {study.impact.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-col-reverse rounded-2xl border border-oak/30 p-5">
                        <dt className="mt-1 text-sm text-walnut-700 dark:text-plaster/80">{stat.label}</dt>
                        <dd className="font-serif text-4xl font-bold text-vermilion-hover dark:text-coral-light">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {study.impact && (
                  <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">
                    {study.impact.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
                {study.link && (
                  <a href={study.link.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-oak/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-plaster-dark dark:hover:bg-walnut-800">
                    {study.link.label} <span aria-hidden="true">&#8599;</span><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </section>
            )}
            <section aria-labelledby="track-brief">
              <h2 id="track-brief" className="mb-4 font-serif text-3xl font-bold">{study.role ? "The Problem" : <>Project Challenge &amp; Brief</>}</h2>
              <p className="leading-relaxed text-walnut-700 dark:text-plaster/80">{study.body}</p>
            </section>
            {study.role && (
              <section aria-labelledby="track-role" className="rounded-3xl border border-oak/30 bg-plaster-dark p-6 dark:bg-walnut-800">
                <h2 id="track-role" className="mb-2 font-serif text-2xl leading-snug font-bold">My Role</h2>
                {study.role.title && (
                  <p className="mb-3 font-mono text-sm font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">{study.role.title}</p>
                )}
                <p className="leading-relaxed">{study.role.summary}</p>
              </section>
            )}
            {study.story ? (
              <section aria-labelledby="track-story" className="space-y-12">
                <h2 id="track-story" className="sr-only">The process</h2>
                {study.story.map((chapter, chapterIndex) => (
                  <article key={chapter.heading} aria-labelledby={`chapter-${chapterIndex}`}>
                    <p className="mb-2 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">{String(chapterIndex + 1).padStart(2, "0")}</p>
                    <h3 id={`chapter-${chapterIndex}`} className="mb-4 font-serif text-2xl font-bold">{chapter.heading}</h3>
                    <div className="space-y-4 leading-relaxed text-walnut-700 dark:text-plaster/80">
                      {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    {chapter.figures?.map((figure) => (
                      <figure key={figure.images[0].src} className={figure.images.length > 1 ? "mt-6 lg:-mx-24" : "mt-6"}>
                        <div className={figure.images.length > 1 ? `grid gap-4 ${figure.columns === 4 ? "grid-cols-2 sm:grid-cols-4" : figure.columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}` : undefined}>
                          {figure.images.map((image) => (
                            <div key={image.src}>
                              {image.label && <p className="mb-2 text-center font-mono text-xs font-bold tracking-widest text-walnut-700 uppercase dark:text-plaster/70">{image.label}</p>}
                              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized={/\.(gif|svg)$/.test(image.src)} sizes={figure.images.length > 1 ? "(max-width: 640px) 90vw, 480px" : "(max-width: 768px) 90vw, 768px"} style={image.displayWidth ? { maxWidth: image.displayWidth } : undefined} className="mx-auto block h-auto w-full rounded-2xl shadow-[0_2px_8px_rgb(0_0_0/0.15)]" />
                            </div>
                          ))}
                        </div>
                        {figure.caption && <figcaption className="mt-3 text-center font-mono text-xs leading-relaxed text-walnut-700 dark:text-plaster/70">{figure.caption}</figcaption>}
                      </figure>
                    ))}
                  </article>
                ))}
              </section>
            ) : (
              <section aria-labelledby="track-details" className="rounded-3xl border border-oak/30 bg-plaster-dark p-6 dark:bg-walnut-800">
                <h2 id="track-details" className="mb-5 font-serif text-2xl leading-snug font-bold">{study.subtitle}</h2>
                <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">
                  {study.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </section>
            )}
            <section aria-labelledby="track-engineering">
              <h2 id="track-engineering" className="mb-4 font-serif text-xl font-bold">Skills &amp; Tools</h2>
              <ul className="flex flex-wrap gap-2">
                {study.highlights.map((highlight) => <li key={highlight} className="rounded-full border border-oak/30 bg-plaster-dark px-3 py-2 font-mono text-xs dark:bg-walnut-800">{highlight}</li>)}
              </ul>
            </section>
          </div>
        </div>

        <nav aria-label="More case studies" className="mt-16 flex flex-col gap-4 border-t border-oak/30 py-10 sm:mt-24 sm:flex-row sm:justify-between sm:py-14">
          <Link href={`/work/${previousTrack.slug}`} rel="prev" className="group flex max-w-full items-center gap-4 rounded-3xl border border-oak/30 bg-plaster-dark px-6 py-5 text-left transition-colors hover:bg-walnut-800 hover:text-plaster dark:bg-walnut-800 dark:hover:bg-walnut-700">
            <span aria-hidden="true" className="shrink-0 text-2xl">&larr;</span>
            <span className="min-w-0">
              <span className="block font-mono text-xs">Previous case study:</span>
              <span className="mt-1 block font-serif text-xl font-bold sm:text-2xl">{previousTrack.title}</span>
            </span>
          </Link>
          <Link href={`/work/${nextTrack.slug}`} rel="next" className="group flex max-w-full items-center justify-end sm:ml-auto gap-4 rounded-3xl border border-oak/30 bg-plaster-dark px-6 py-5 text-right transition-colors hover:bg-walnut-800 hover:text-plaster dark:bg-walnut-800 dark:hover:bg-walnut-700">
            <span className="min-w-0">
              <span className="block font-mono text-xs">Next case study:</span>
              <span className="mt-1 block font-serif text-xl font-bold sm:text-2xl">{nextTrack.title}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-2xl">&rarr;</span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
