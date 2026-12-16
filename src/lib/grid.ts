import type { CSSProperties } from "react";

export const GRID_GUTTER = 16;
export const GRID_MARGIN = 16;

// Keep these thresholds in sync with the .content-grid media queries in globals.css.
export const breakpoints = [
  { name: "small", min: 320, max: 479, columns: 4, device: "iOS mobile" },
  { name: "medium", min: 480, max: 767, columns: 8, device: "Android mobile" },
  { name: "large", min: 768, max: 1023, columns: 12, device: "Small tablet" },
  { name: "x-large", min: 1024, max: 1365, columns: 16, device: "Large tablet / small laptop" },
  { name: "xx-large", min: 1366, max: 1919, columns: 16, device: "Desktop" },
  { name: "xxx-large", min: 1920, columns: 16, device: "Ultra-wide desktop" },
] as const;

export type Breakpoint = (typeof breakpoints)[number];

export function getBreakpoint(width: number): Breakpoint {
  return [...breakpoints].reverse().find((breakpoint) => width >= breakpoint.min) ?? breakpoints[0];
}

// Each span is [starting quarter, number of quarters] of a four-quarter row.
export const spans = {
  "fourColumn.full": [0, 4],
  "fourColumn.firstQuarter": [0, 1],
  "fourColumn.secondQuarter": [1, 1],
  "fourColumn.thirdQuarter": [2, 1],
  "fourColumn.fourthQuarter": [3, 1],
  "fourColumn.firstHalf": [0, 2],
  "fourColumn.secondHalf": [2, 2],
  "fourColumn.middleTwoQuarters": [1, 2],
  "fourColumn.firstThreeQuarters": [0, 3],
  "fourColumn.lastThreeQuarters": [1, 3],
} as const satisfies Record<string, readonly [number, number]>;

export type SpanName = keyof typeof spans;

const columnCounts = [4, 8, 12, 16] as const;

/**
 * Resolves a semantic span to grid lines for a column count. At 12 and 16 columns spans map
 * exactly to quarters. At 8 columns single quarters reflow to halves and wider spans fill the
 * row; at 4 columns everything stacks full width.
 */
export function resolveSpan(name: SpanName, columns: number) {
  const [quarter, quarters] = spans[name];
  if (columns <= 4) return { start: 1, span: columns };
  if (columns === 8) {
    if (quarters === 1) return { start: quarter % 2 === 0 ? 1 : 5, span: 4 };
    if (quarters === 2 && quarter % 2 === 0) return { start: quarter * 2 + 1, span: 4 };
    return { start: 1, span: 8 };
  }
  const unit = columns / 4;
  return { start: quarter * unit + 1, span: quarters * unit };
}

export function gridItemStyle(name: SpanName): CSSProperties {
  return Object.fromEntries(
    columnCounts.map((columns) => {
      const { start, span } = resolveSpan(name, columns);
      return [`--col-${columns}`, `${start} / span ${span}`];
    }),
  ) as CSSProperties;
}
