'use client';

import * as React from 'react';

/** A viewport width the design system switches layout at. Each applies from its width up. */
type Breakpoint = 'sm' | 'md' | 'lg';

type ResponsiveValue = string | number | boolean;

/** One value for every viewport, or a value per breakpoint: each key applies from its breakpoint up. */
type Responsive<T extends ResponsiveValue> = T | {
  readonly base: T;
  readonly sm?: T;
  readonly md?: T;
  readonly lg?: T;
};

/**
 * The media query each breakpoint starts to match at, narrowest first. CSS cannot read these, so the stylesheets that
 * switch at a breakpoint repeat the widths: change them together.
 */
const BREAKPOINT_QUERIES = [
  ['sm', '(min-width: 40rem)'],
  ['md', '(min-width: 48rem)'],
  ['lg', '(min-width: 64rem)'],
] as const satisfies readonly (readonly [Breakpoint, string])[];

/** The value of the widest breakpoint that matches and has one, or `base`. A plain value is itself. */
function resolveResponsive<T extends ResponsiveValue>(
  value: Responsive<T>,
  isMatching: (query: string) => boolean
): T {
  if (typeof value !== 'object') return value;
  let resolved = value.base;
  for (const [breakpoint, query] of BREAKPOINT_QUERIES) {
    const candidate = value[breakpoint];
    if (candidate !== undefined && isMatching(query)) resolved = candidate;
  }
  return resolved;
}

/** What is known without a viewport: a plain value, and nothing of a value per breakpoint. */
function resolveWithoutViewport<T extends ResponsiveValue>(value: Responsive<T>): T | undefined {
  return typeof value === 'object' ? undefined : value;
}

/** The wider of two breakpoints: hiding below it hides below both. */
function widerBreakpoint(first: Breakpoint, second: Breakpoint | undefined): Breakpoint {
  if (second === undefined) return first;
  const order = BREAKPOINT_QUERIES.map(([breakpoint]) => breakpoint);
  return order.indexOf(second) > order.indexOf(first) ? second : first;
}

/** The viewports from one breakpoint up to the next; `base` is below `sm`. */
type BreakpointRange = 'base' | Breakpoint;

/** Adjacent ranges that share one value. */
type ResponsiveRun<T extends ResponsiveValue> = {
  readonly value: T;
  readonly ranges: readonly BreakpointRange[];
};

/** A value as the runs of ranges it holds over, narrowest first. A plain value is one run over every range. */
function splitResponsive<T extends ResponsiveValue>(value: Responsive<T>): readonly ResponsiveRun<T>[] {
  let current = typeof value === 'object' ? value.base : value;
  let ranges: BreakpointRange[] = ['base'];
  const runs = [{ value: current, ranges }];
  for (const [breakpoint] of BREAKPOINT_QUERIES) {
    const next = typeof value === 'object' ? value[breakpoint] ?? current : current;
    if (next === current) {
      ranges.push(breakpoint);
    } else {
      current = next;
      ranges = [breakpoint];
      runs.push({ value: current, ranges });
    }
  }
  return runs;
}

/**
 * The ranges of the runs that are not shown, as the value of an attribute that a stylesheet hides by (`~=`), or
 * `undefined` when every run is shown.
 */
function getHiddenRanges<T extends ResponsiveValue>(
  runs: readonly ResponsiveRun<T>[],
  isShown: (run: ResponsiveRun<T>) => boolean
): string | undefined {
  const hidden = runs.filter((run) => !isShown(run)).flatMap((run) => run.ranges);
  return hidden.length > 0 ? hidden.join(' ') : undefined;
}

function matchesQuery(query: string): boolean {
  return window.matchMedia(query).matches;
}

function subscribeToBreakpoints(onChange: () => void): () => void {
  const lists = BREAKPOINT_QUERIES.map(([, query]) => window.matchMedia(query));
  for (const list of lists) list.addEventListener('change', onChange);
  return () => {
    for (const list of lists) list.removeEventListener('change', onChange);
  };
}

/**
 * The value for the current viewport, kept current as it changes. It is `undefined` on the server and during the
 * hydration render, which have to agree and cannot know the viewport: render every variant there and let CSS choose.
 * A plain value resolves to itself at once.
 */
function useResponsive<T extends ResponsiveValue>(value: Responsive<T>): T | undefined {
  return React.useSyncExternalStore(
    subscribeToBreakpoints,
    () => resolveResponsive(value, matchesQuery),
    () => resolveWithoutViewport(value)
  );
}

export { getHiddenRanges, resolveResponsive, resolveWithoutViewport, splitResponsive, useResponsive, widerBreakpoint };
export type { Breakpoint, Responsive, ResponsiveRun };
