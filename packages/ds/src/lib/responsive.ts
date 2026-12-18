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

export { resolveResponsive, resolveWithoutViewport, useResponsive, widerBreakpoint };
export type { Breakpoint };
