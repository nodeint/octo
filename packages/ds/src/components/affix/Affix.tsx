'use client';

import * as React from 'react';

import { decideCenter, decideTop, focusCorrection, type Rect, visibleScrollport } from '../../lib/affix';
import { Box } from '../box';

type AffixPlacement = 'top' | 'center'

/** `fixed` is pinned. `local` is `center` only: it stays in its parent, which the scroll container clips. */
type AffixState = 'default' | 'fixed' | 'local'

/**
 * A named distance, or any CSS length. `inset` is the padding the nearest container gives its children;
 * the sizes are the surface space scale.
 */
type AffixOffset = 'inset' | 'xs' | 'sm' | 'md' | 'lg' | (string & {})

const OFFSET_TOKENS: Record<string, string> = {
  inset: 'var(--inset-block-start)',
  xs: 'var(--space-xs)',
  sm: 'var(--space-sm)',
  md: 'var(--space-md)',
  lg: 'var(--space-lg)',
};

const SCROLLING_OVERFLOW = new Set(['auto', 'scroll', 'overlay']);

const INSET_PROPERTY = '--affix-inset-block-start';
const PLACEHOLDER_WIDTH = '--affix-placeholder-width';
const PLACEHOLDER_HEIGHT = '--affix-placeholder-height';

/** The nearest ancestor that scrolls vertically, or `null` for the document scroller. */
function findScrollContainer(element: HTMLElement): HTMLElement | null {
  let ancestor = element.parentElement;
  while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
    if (SCROLLING_OVERFLOW.has(getComputedStyle(ancestor).overflowY)) return ancestor;
    ancestor = ancestor.parentElement;
  }
  return null;
}

function toRect({ top, left, width, height }: DOMRect): Rect {
  return { top, left, width, height };
}

function readScrollport(container: HTMLElement | null): Rect {
  const { clientWidth, clientHeight } = document.documentElement;
  const viewport = { width: clientWidth, height: clientHeight };
  if (!container) return visibleScrollport({ container: { kind: 'document' }, viewport });
  return visibleScrollport({
    container: {
      kind: 'element',
      bounds: toRect(container.getBoundingClientRect()),
      clientTop: container.clientTop,
      clientLeft: container.clientLeft,
      clientWidth: container.clientWidth,
      clientHeight: container.clientHeight,
    },
    viewport,
  });
}

type Parts = Readonly<{
  root: HTMLElement
  content: HTMLElement
  container: HTMLElement | null
}>

/** Reads the geometry of a `top` affix and returns its state, writing the geometry to custom properties. */
function measureTop({ root, content, container }: Parts, isPinnedBefore: boolean): AffixState {
  const scrollport = readScrollport(container);
  const placeholder = toRect(root.getBoundingClientRect());
  const contentRect = toRect(content.getBoundingClientRect());
  const offset = Number.parseFloat(getComputedStyle(content).getPropertyValue('--affix-offset-top')) || 0;
  const scrollOwner = container ?? document.documentElement;

  const pin = decideTop({ placeholder, scrollport, offset });
  if (!pin) {
    scrollOwner.style.removeProperty(INSET_PROPERTY);
    return 'default';
  }

  if (!isPinnedBefore || !root.style.getPropertyValue(PLACEHOLDER_WIDTH)) {
    root.style.setProperty(PLACEHOLDER_WIDTH, `${contentRect.width}px`);
  }
  root.style.setProperty(PLACEHOLDER_HEIGHT, `${contentRect.height}px`);
  content.style.setProperty('--affix-top', `${pin.top}px`);
  content.style.setProperty('--affix-left', `${pin.left}px`);
  content.style.setProperty('--affix-width', `${pin.width}px`);
  scrollOwner.style.setProperty(INSET_PROPERTY, `${pin.top - scrollport.top + contentRect.height}px`);
  return 'fixed';
}

/** Reads the geometry of a `center` affix and returns its state, writing the geometry to custom properties. */
function measureCenter({ root, content, container }: Parts): AffixState {
  const boundary = root.parentElement;
  if (!boundary) return 'default';
  const { width, height } = content.getBoundingClientRect();
  const center = decideCenter({
    boundary: toRect(boundary.getBoundingClientRect()),
    scrollport: readScrollport(container),
    size: { width, height },
  });
  if (center.state === 'default') return 'default';
  // `local` is relative to the border box of the boundary, but the layer starts inside its border.
  const isLocal = center.state === 'local';
  content.style.setProperty('--affix-top', `${isLocal ? center.top - boundary.clientTop : center.top}px`);
  content.style.setProperty('--affix-left', `${isLocal ? center.left - boundary.clientLeft : center.left}px`);
  return center.state;
}

function measure(placement: AffixPlacement, parts: Parts, stateBefore: AffixState): AffixState {
  return placement === 'top' ? measureTop(parts, stateBefore === 'fixed') : measureCenter(parts);
}

type Observed = Readonly<Parts & { placement: AffixPlacement, onMeasure: () => void, isAffixed: () => boolean }>

/**
 * Starts a measurement on each scroll, resize and focus, at most one for each animation frame, and stops all of it
 * when the returned function is called.
 */
function observe(parts: Observed): () => void {
  const { root, content, container, placement, onMeasure, isAffixed } = parts;
  let frame = 0;
  let focusFrame = 0;
  const schedule = (): void => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      onMeasure();
    });
  };

  const scrollTarget: HTMLElement | Window = container ?? window;
  const focusTarget: HTMLElement | Document = container ?? document;
  const correctFocus = (event: Event): void => {
    const focused = event.target;
    if (!(focused instanceof HTMLElement) || content.contains(focused)) return;
    cancelAnimationFrame(focusFrame);
    focusFrame = requestAnimationFrame(() => {
      if (!isAffixed() || !focused.matches(':focus-visible')) return;
      const delta = focusCorrection({
        target: toRect(focused.getBoundingClientRect()),
        pinned: toRect(content.getBoundingClientRect()),
      });
      if (delta > 0) scrollTarget.scrollBy({ top: -delta });
    });
  };

  scrollTarget.addEventListener('scroll', schedule, { passive: true });
  if (container) window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  if (placement === 'top') focusTarget.addEventListener('focusin', correctFocus);
  const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
  for (const element of [root, content, container, placement === 'center' ? root.parentElement : null]) {
    if (element) resize?.observe(element);
  }

  return () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(focusFrame);
    scrollTarget.removeEventListener('scroll', schedule);
    if (container) window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    if (placement === 'top') focusTarget.removeEventListener('focusin', correctFocus);
    resize?.disconnect();
  };
}

/**
 * Keeps an element in view of its scroll container. With `placement="top"` it stays in the flow until it would scroll
 * above `offsetTop` from the top edge of the container, then pins there, keeping its position across and its width.
 * A placeholder holds its place, so the layout around it does not move. It is never pinned on the first render.
 *
 * With `placement="center"` the element stays in the middle of the part of its parent that shows in the container, and
 * never leaves the parent. The placeholder is a layer over the parent that takes no space and ignores the pointer, so
 * the parent must be positioned. Where the visible part is too small for the element, it stays in the parent and the
 * container clips it.
 *
 * A pinned `top` element is below dialogs, menus and popovers. While it is pinned, `Affix` publishes how far it
 * reaches down as `--affix-inset-block-start` on the container, which `AppShell.Main` reads as scroll padding, and it
 * scrolls a control that keyboard focus reaches under it back into view.
 *
 * `target` and `offsetTop` re-measure when they change, so memoize `target` to avoid re-attaching listeners on each
 * render.
 *
 * Known limits: inside a transformed ancestor such as a Drawer, a pinned element is placed relative to that ancestor
 * and is offset; and one pinned `top` affix per container is supported, because a second one overwrites the variable
 * above.
 */
function Affix({
  placement = 'top',
  offsetTop = 'lg',
  target,
  disabled = false,
  onChange,
  children,
  style,
  ...props
}: Affix.Props): React.JSX.Element {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<AffixState>('default');
  const stateRef = React.useRef<AffixState>('default');
  const onChangeRef = React.useRef(onChange);
  React.useEffect(() => {
    onChangeRef.current = onChange;
  });

  React.useEffect(() => {
    const flip = (next: AffixState): void => {
      const before = stateRef.current;
      if (before === next) return;
      stateRef.current = next;
      setState(next);
      if ((before === 'fixed') !== (next === 'fixed')) onChangeRef.current?.(next === 'fixed');
    };

    const root = rootRef.current;
    const content = contentRef.current;
    if (disabled || !root || !content) {
      flip('default');
      return undefined;
    }

    const container = target?.() ?? findScrollContainer(root);
    const parts = { root, content, container };
    const update = (): void => flip(measure(placement, parts, stateRef.current));
    const stop = observe({ ...parts, placement, onMeasure: update, isAffixed: () => stateRef.current === 'fixed' });
    update();

    return () => {
      stop();
      if (placement === 'top') (container ?? document.documentElement).style.removeProperty(INSET_PROPERTY);
    };
  }, [disabled, target, offsetTop, placement]);

  const isAffixed = state === 'fixed' && !disabled;
  const isLocal = state === 'local' && !disabled;

  // The locks go after the commit that returns the content to the flow, so the placeholder never collapses early.
  React.useEffect(() => {
    if (isAffixed) return;
    rootRef.current?.style.removeProperty(PLACEHOLDER_WIDTH);
    rootRef.current?.style.removeProperty(PLACEHOLDER_HEIGHT);
  }, [isAffixed]);

  const offsetStyle: React.CSSProperties & Record<'--affix-offset-top', string> = {
    '--affix-offset-top': OFFSET_TOKENS[offsetTop] ?? offsetTop,
  };

  return (
    <Box
      data-affix="root"
      data-affix-placement={placement}
      data-affixed={isAffixed || undefined}
      ref={rootRef}
      style={style}
      {...props}
    >
      <div
        data-affix="content"
        data-affixed={isAffixed || undefined}
        data-affix-local={isLocal || undefined}
        ref={contentRef}
        style={offsetStyle}
      >
        {children}
      </div>
    </Box>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Affix.Props`
namespace Affix {
  export type Props = Omit<Box.Props, 'ref' | 'onChange'> & {
    /**
     * Where the element is kept. `top` pins it to the top edge of the scroll container. `center` keeps it in the
     * middle of the visible part of its parent. Default `top`.
     */
    placement?: AffixPlacement
    /**
     * `top` only. Distance from the top edge of the container to the pinned element.
     * A named distance or CSS length. Default `lg`.
     */
    offsetTop?: AffixOffset
    /** Returns the scroll container that offsets are measured from. Default: the nearest scrolling ancestor. */
    target?: () => HTMLElement | null
    /** Never pins. Turning it on while pinned unpins the element. Default `false`. */
    disabled?: boolean
    /** Called once each time the element is pinned or released, with whether it is pinned. */
    onChange?: (isAffixed: boolean) => void
  };
  export type Placement = AffixPlacement;
  export type Offset = AffixOffset;
}

export { Affix };
