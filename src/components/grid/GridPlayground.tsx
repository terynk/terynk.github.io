"use client";

import GridItem from "@/components/grid/GridItem";
import useViewportWidth from "@/components/grid/useViewportWidth";
import { breakpoints, getBreakpoint, GRID_GUTTER, GRID_MARGIN, resolveSpan, type SpanName } from "@/lib/grid";

const demoRows: { span: SpanName; swatch: string }[][] = [
  [
    { span: "fourColumn.firstQuarter", swatch: "bg-vermilion-hover text-white" },
    { span: "fourColumn.secondQuarter", swatch: "bg-coral text-walnut-900" },
    { span: "fourColumn.thirdQuarter", swatch: "bg-oak-soft text-walnut-900" },
    { span: "fourColumn.fourthQuarter", swatch: "bg-plaster-muted text-walnut-900" },
  ],
  [
    { span: "fourColumn.firstThreeQuarters", swatch: "bg-oak text-plaster" },
    { span: "fourColumn.fourthQuarter", swatch: "bg-teak text-plaster" },
  ],
  [
    { span: "fourColumn.firstQuarter", swatch: "bg-fern text-plaster" },
    { span: "fourColumn.middleTwoQuarters", swatch: "bg-warmblue text-white" },
    { span: "fourColumn.fourthQuarter", swatch: "bg-walnut-600 text-plaster" },
  ],
  [
    { span: "fourColumn.firstHalf", swatch: "bg-coral text-walnut-900" },
    { span: "fourColumn.secondHalf", swatch: "bg-vermilion-hover text-white" },
  ],
  [{ span: "fourColumn.full", swatch: "bg-oak-soft text-walnut-900" }],
];

function useCurrentBreakpoint() {
  const width = useViewportWidth();
  return width === null ? null : getBreakpoint(width);
}

function GridAnatomy() {
  const breakpoint = useCurrentBreakpoint();

  return (
    <figure className="mt-6">
      <div className="grid-anatomy" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <div key={index} className="grid-anatomy-column grid-column-cell" />)}
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-walnut-700 dark:text-plaster/80">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-coral" aria-hidden="true" />Columns{breakpoint && `: ${breakpoint.columns} at ${breakpoint.name}`}</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm border border-oak/40" aria-hidden="true" />Gutters: {GRID_GUTTER}px</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-oak/30" aria-hidden="true" />Margins: {GRID_MARGIN}px</span>
      </figcaption>
    </figure>
  );
}

function ColumnSpanDemo() {
  const breakpoint = useCurrentBreakpoint();

  return (
    <ul role="list" aria-label="Column span examples" className="grid-columns mt-6">
      {demoRows.flatMap((row, rowIndex) => row.map(({ span, swatch }) => {
        const resolved = breakpoint ? resolveSpan(span, breakpoint.columns) : null;
        const [prefix, name] = span.split(".");
        return (
          <GridItem key={`${rowIndex}-${span}`} as="li" span={span} className={`flex min-h-24 flex-col justify-between gap-3 rounded-2xl p-4 shadow-[0_2px_8px_rgb(0_0_0/0.15)] ${swatch}`}>
            <span className="font-mono text-sm leading-snug font-bold"><span className="block text-xs font-normal opacity-80">{prefix}.</span>{name}</span>
            {resolved && breakpoint && <span className="font-mono text-xs">{resolved.span} of {breakpoint.columns} columns</span>}
          </GridItem>
        );
      }))}
    </ul>
  );
}

function BreakpointTable() {
  const current = useCurrentBreakpoint();

  return (
    <div role="region" aria-labelledby="breakpoints-caption" tabIndex={0} className="mt-6 overflow-x-auto rounded-2xl border border-oak/30">
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <caption id="breakpoints-caption" className="sr-only">Grid breakpoints, with the current breakpoint highlighted</caption>
        <thead className="bg-plaster-dark font-mono text-xs tracking-widest uppercase dark:bg-walnut-800">
          <tr>
            {["Breakpoint", "Viewport", "Columns", "Gutter", "Margin", "Device mapping"].map((heading) => <th key={heading} scope="col" className="px-4 py-3">{heading}</th>)}
          </tr>
        </thead>
        <tbody>
          {breakpoints.map((breakpoint) => {
            const isCurrent = current?.name === breakpoint.name;
            return (
              <tr key={breakpoint.name} className={`border-t border-oak/20 ${isCurrent ? "bg-coral/20 dark:bg-coral/15" : ""}`}>
                <th scope="row" className="px-4 py-3 font-mono font-bold">
                  {breakpoint.name}
                  {isCurrent && <span className="ml-2 rounded-full bg-vermilion-hover px-2 py-0.5 text-xs text-white">current</span>}
                </th>
                <td className="px-4 py-3">{"max" in breakpoint ? `${breakpoint.min}–${breakpoint.max}px` : `${breakpoint.min}px+`}</td>
                <td className="px-4 py-3">{breakpoint.columns}</td>
                <td className="px-4 py-3">{GRID_GUTTER}px</td>
                <td className="px-4 py-3">{GRID_MARGIN}px</td>
                <td className="px-4 py-3">{breakpoint.device}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const eyebrow = "mb-2 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light";
const bodyText = "space-y-4 leading-relaxed text-walnut-700 dark:text-plaster/80";

export default function GridPlayground() {
  return (
    <section aria-labelledby="grid-playground" className="space-y-12 border-t border-oak/30 pt-10">
      <div>
        <p className={eyebrow}>Interactive</p>
        <h2 id="grid-playground" className="mb-4 font-serif text-3xl font-bold">See the grid in action</h2>
        <div className={bodyText}>
          <p>This page is built on the same grid system. Turn on <strong>Show grid</strong> to see its columns, then resize your browser window to watch the content reflow from 16 columns down to 4.</p>
        </div>
      </div>
      <div>
        <h3 className="mb-4 font-serif text-2xl font-bold">Centered content grid</h3>
        <div className={bodyText}>
          <p>The grid centers content within the viewport, with consistent margins on either side for readability and focus. From the large breakpoint, the content column widens gradually with the viewport and reaches its 800px max width once the viewport passes 1375px, keeping line lengths comfortable for reading. Past that point the columns stay put and the margins grow instead.</p>
        </div>
      </div>
      <div>
        <h3 className="mb-4 font-serif text-2xl font-bold">Grid anatomy</h3>
        <div className={bodyText}>
          <p>Grids are made of three main elements:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Columns</strong> divide the page into equal vertical sections that align and organize content. The system uses 4, 8, 12, or 16 columns depending on screen size.</li>
            <li><strong>Gutters</strong> are the spacing between columns, so content doesn&apos;t touch and stays readable.</li>
            <li><strong>Margins</strong> are the outer spacing on the left and right edges of the container, keeping content from stretching over the viewable regions.</li>
          </ul>
        </div>
        <GridAnatomy />
      </div>
      <div>
        <h3 className="mb-4 font-serif text-2xl font-bold">Column span</h3>
        <div className={bodyText}>
          <p>Column spanning determines how many columns an element occupies. The system uses semantic names for common layout patterns, so content is placed by the section of the row it should cover rather than by a fixed column count.</p>
          <p>The first row below is broken into four quarters, with each container occupying a fourth of the row. The first one is positioned with <code className="rounded-md bg-plaster-dark px-1.5 py-0.5 font-mono text-sm dark:bg-walnut-800">fourColumn.firstQuarter</code>. As the screen narrows, quarters reflow into halves at the medium breakpoint and stack full width at small.</p>
        </div>
        <ColumnSpanDemo />
      </div>
      <div>
        <h3 className="mb-4 font-serif text-2xl font-bold">Breakpoints</h3>
        <div className={bodyText}>
          <p>Each breakpoint is the threshold where the layout changes to give the best experience for the current screen size. Its range defines the number of columns, along with the gutters and margins. The grid aligns to six breakpoints that map to common device types.</p>
        </div>
        <BreakpointTable />
      </div>
    </section>
  );
}
