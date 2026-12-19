"use client";

import { Children, type ReactNode, useEffect, useId, useRef, useState } from "react";

export default function WorkCarousel({ children, stacked = false }: { children: ReactNode; stacked?: boolean }) {
  const items = Children.toArray(children);
  const pages = Array.from({ length: Math.ceil(items.length / 3) }, (_, index) => items.slice(index * 3, index * 3 + 3));
  const [activePage, setActivePage] = useState(0);
  const activePageRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const lastPage = pages.length - 1;
  const navigationClass = "rounded-xl border border-oak/30 bg-plaster-dark px-4 py-2 text-xs font-bold text-walnut-800 transition hover:bg-vermilion hover:text-white aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-plaster-dark aria-disabled:hover:text-walnut-800 dark:bg-walnut-700 dark:text-plaster dark:aria-disabled:hover:bg-walnut-700 dark:aria-disabled:hover:text-plaster";

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      track.scrollTo({ left: activePageRef.current * track.clientWidth, behavior: "instant" });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const navigate = (page: number) => {
    trackRef.current?.scrollTo({ left: Math.max(0, Math.min(lastPage, page)) * trackRef.current.clientWidth });
  };

  if (stacked) {
    return (
      <div role="region" aria-label="Case study collection" className="work-stacked-list">
        {items}
      </div>
    );
  }

  return (
    <div role="region" aria-label="Case study collection" aria-roledescription="carousel">
      <div data-scroll-reveal className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p role="status" aria-atomic="true" className="font-mono text-xs text-walnut-700/80 dark:text-plaster/80">
          Case studies {activePage * 3 + 1}–{Math.min((activePage + 1) * 3, items.length)} of {items.length}
        </p>
        {pages.length > 1 && <div className="flex gap-2">
          <button type="button" className={navigationClass} aria-controls={trackId} aria-disabled={activePage === 0} onClick={() => {
            if (activePage > 0) navigate(activePage - 1);
          }}><span aria-hidden="true">←</span> Previous</button>
          <button type="button" className={navigationClass} aria-controls={trackId} aria-disabled={activePage === lastPage} onClick={() => {
            if (activePage < lastPage) navigate(activePage + 1);
          }}>Next <span aria-hidden="true">→</span></button>
        </div>}
      </div>
      <div
        ref={trackRef}
        id={trackId}
        className="work-carousel-track"
        role="group"
        aria-label="Case study pages"
        tabIndex={0}
        onScroll={(event) => {
          const track = event.currentTarget;
          const page = Math.max(0, Math.min(lastPage, Math.round(track.scrollLeft / track.clientWidth)));
          activePageRef.current = page;
          setActivePage(page);
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "Home" || event.key === "End") {
            event.preventDefault();
            navigate(event.key === "Home" ? 0 : event.key === "End" ? lastPage : activePage + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        {pages.map((page, index) => <div key={index} className="work-carousel-page" role="group" aria-roledescription="slide" aria-label={`Case studies ${index * 3 + 1}–${Math.min((index + 1) * 3, items.length)} of ${items.length}`} inert={index !== activePage} aria-hidden={index !== activePage}>
          {page}
        </div>)}
      </div>
    </div>
  );
}
