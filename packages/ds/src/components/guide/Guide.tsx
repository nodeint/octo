'use client';

import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { inlineCenterOffset } from '../../lib/tree';
import { Box } from '../box';

const PANEL_SELECTOR = '[data-disclosure="panel"]';
const OWNER_SELECTOR = '[data-guide="owner"]';

/**
 * Reports where the center of the returned ref's element is, so the guide line of its owner runs through it. Put the
 * ref on the leading mark of a row, such as a status icon. The owner is the nearest element with
 * `data-guide="owner"`. A mark inside the owner's own panel belongs to a row of the content, so it does not move
 * the line. A mark outside any owner does nothing.
 */
function useAnchor<Anchor extends Element>(): React.RefObject<Anchor | null> {
  const ref = React.useRef<Anchor>(null);

  React.useLayoutEffect(() => {
    const anchor = ref.current;
    const owner = anchor?.closest(OWNER_SELECTOR);
    if (anchor === null || !(owner instanceof HTMLElement)) {
      return undefined;
    }
    const panel = anchor.closest(PANEL_SELECTOR);
    if (panel !== null && owner.contains(panel)) {
      return undefined;
    }
    const publish = (): void => {
      const direction = getComputedStyle(owner).direction === 'rtl' ? 'rtl' : 'ltr';
      const offset = inlineCenterOffset(owner.getBoundingClientRect(), anchor.getBoundingClientRect(), direction);
      owner.style.setProperty('--guide-x', `${offset}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(anchor);
    observer.observe(owner);
    return () => {
      observer.disconnect();
      owner.style.removeProperty('--guide-x');
    };
  }, []);

  return ref;
}

/**
 * The guide line, at `--guide-x` from the inline-start edge of its containing block. Put it in a `Guide.Content`, or in
 * a parent that is positioned and indents its content, such as `Tree.Group`.
 */
function Line(props: Line.Props): React.JSX.Element {
  return <span aria-hidden data-guide="line" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Guide.Line.Props`
namespace Line {
  export type Props = React.ComponentProps<'span'>;
}

/**
 * Wraps the mark that the guide line runs through: an icon, a spinner or any element of the owner's row. It is an
 * inline box the size of what it wraps, and `useAnchor` reports its center. Use `render` for another element.
 */
function Anchor({ render, ...props }: Anchor.Props): React.JSX.Element {
  const ref = useAnchor<HTMLElement>();
  return useRender({
    defaultTagName: 'span',
    render,
    ref,
    props: { 'data-guide': 'anchor', ...props },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Guide.Anchor.Props`
namespace Anchor {
  export type Props = useRender.ComponentProps<'span'>;
}

/**
 * A relative `Box` that holds a `Guide.Line` and the content it guides: put the line in it, and the content beside the
 * line. It is the line's containing block, so the line runs the height of the content. It sets no padding: indent the
 * content with `Box` props such as `ps`. It does not add the line itself; `Collapsible.Guide` and `Accordion.Guide` do.
 */
function Content(props: Content.Props): React.JSX.Element {
  return <Box position="relative" data-guide="content" ps="lg" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Guide.Content.Props`
namespace Content {
  export type Props = Box.Props;
}

export { Anchor, Content, Line, useAnchor };
