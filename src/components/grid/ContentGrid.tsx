"use client";

import { useState, type ReactNode } from "react";
import useViewportWidth from "@/components/grid/useViewportWidth";
import { getBreakpoint } from "@/lib/grid";

export default function ContentGrid({ className, children }: { className?: string; children: ReactNode }) {
  const [isGridVisible, setIsGridVisible] = useState(false);
  const width = useViewportWidth();
  const breakpoint = width === null ? null : getBreakpoint(width);

  return (
    <>
      <div data-grid={isGridVisible ? "visible" : "hidden"} className={className ? `content-grid ${className}` : "content-grid"}>
        <div className="grid-overlay" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <div key={index} className="grid-overlay-column grid-column-cell">
              <span className="grid-overlay-number">{index + 1}</span>
            </div>
          ))}
        </div>
        {children}
      </div>
      <aside aria-label="Grid controls" className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full border border-oak/30 bg-walnut-800 py-1.5 pr-4 pl-1.5 text-plaster shadow-credenza dark:bg-plaster dark:text-walnut-800">
        <button type="button" aria-pressed={isGridVisible} onClick={() => setIsGridVisible((visible) => !visible)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-vermilion-hover px-4 text-sm font-bold text-white transition-colors hover:bg-vermilion aria-pressed:bg-plaster aria-pressed:text-walnut-800 dark:aria-pressed:bg-walnut-800 dark:aria-pressed:text-plaster">
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
            <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="2" />
            <path d="M6 2v12M10 2v12" />
          </svg>
          Show grid
        </button>
        <p className="font-mono text-xs whitespace-nowrap">
          {breakpoint ? <><span className="font-bold">{breakpoint.name}</span> · {breakpoint.columns} columns</> : "Grid"}
        </p>
      </aside>
    </>
  );
}
