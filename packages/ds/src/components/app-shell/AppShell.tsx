import * as React from 'react';

import type { Box } from '../box';
import { Flex } from '../flex';
import { ScrollArea } from '../scroll-area';

/** What the frame measures itself against: the viewport, or the height its parent gives it. */
type Fit = 'viewport' | 'parent';

/**
 * What the main area does with content taller than itself: `auto` scrolls it, `none` clips it to the area so the page
 * can scroll a part of itself, or hold a frame of its own that fills the area.
 */
type Scroll = 'auto' | 'none';

/** Where the content of the main area sits: from the start edge, or centered on both axes. */
type Align = 'start' | 'center';

/**
 * A page frame that fills the viewport. Its parts are all optional: an `AppShell.Header` on top, an `AppShell.Body`
 * that holds sidebars and the `AppShell.Main` area side by side, or just an `AppShell.Main` for a page with neither,
 * such as a sign-in page. To keep the header beside the sidebars instead of above them, wrap the header and the main
 * area in an `AppShell.Page`. It places nothing itself, so a sidebar works the same here as in any other layout.
 */
function Root({ fit = 'viewport', ...props }: Root.Props): React.JSX.Element {
  return (
    <Flex
      data-app-shell="root"
      direction="column"
      width="full"
      height={fit === 'parent' ? 'full' : 'screen'}
      overflow="hidden"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Root.Props`
namespace Root {
  export type Props = Flex.Props & {
    /**
     * `viewport` (default) fills the height of the viewport. `parent` fills the height its parent gives it, for a
     * frame inside another layout.
     */
    fit?: Fit;
  };
}

/** The top bar. It keeps its height and draws a rule under itself. */
function Header({ render, ...props }: Header.Props): React.JSX.Element {
  return (
    <Flex
      data-app-shell="header"
      render={render ?? <header />}
      align="center"
      gap="md"
      px="lg"
      py="sm"
      bordered="bottom"
      tone="base"
      emphasis="surface"
      
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Header.Props`
namespace Header {
  export type Props = Flex.Props;
}

/** The row under the header that holds the sidebars and the main area. It takes the free height. */
function Body(props: Body.Props): React.JSX.Element {
  return <Flex data-app-shell="body" flex="1" overflow="hidden" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Body.Props`
namespace Body {
  export type Props = Flex.Props;
}

/**
 * The column beside a sidebar that holds its own `AppShell.Header` above the `AppShell.Main` area, so the sidebar
 * runs the full height of the body. It takes the free width of the body.
 */
function Page(props: Page.Props): React.JSX.Element {
  return <Flex data-app-shell="page" direction="column" flex="1" overflow="hidden" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Page.Props`
namespace Page {
  export type Props = Flex.Props;
}

/**
 * The main area, rendered as `main`. It takes the free space of the frame or of the body, and scrolls on its own so
 * the sidebars stay put. It brings its own viewport and scrollbar: pass the page as `children`.
 *
 * With `scroll="none"` it does not scroll and its content is exactly as tall as the area, so a page can fill it: a
 * nested `AppShell.Root fit="parent"` takes the whole area and scrolls its own `AppShell.Main`. A page holds one `main`
 * landmark, so give the inner one another element with `render`, such as `<div role="region" aria-label="..." />`.
 */
function Main({
  render,
  align = 'start',
  scroll = 'auto',
  padding,
  maxWidth,
  gap,
  viewportRef,
  children,
  ...props
}: Main.Props): React.JSX.Element {
  return (
    <ScrollArea.Root data-app-shell="main" data-scroll={scroll} render={render ?? <main />} {...props}>
      <ScrollArea.Viewport
        ref={viewportRef}
        data-app-shell="viewport"
        // The viewport sets `overflow: scroll` inline, which a stylesheet cannot override.
        style={scroll === 'none' ? { overflow: 'hidden' } : undefined}
        render={<Flex direction="column" />}
      >
        <Flex
          data-app-shell="content"
          direction="column"
          flex="1"
          width="full"
          alignSelf="center"
          align={align === 'center' ? 'center' : undefined}
          justify={align === 'center' ? 'center' : undefined}
          p={padding}
          maxWidth={maxWidth}
          gap={gap}
        >
          {children}
        </Flex>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Main.Props`
namespace Main {
  export type Props = Omit<ScrollArea.Root.Props, 'orientation'> & {
    /**
     * `start` (default) lays the children out as a column from the start edge. `center` centers them on both axes
     * of the area, for a page that holds one block, such as a sign-in form or a not-found message.
     */
    align?: Align;
    /**
     * `auto` (default) scrolls content taller than the area. `none` clips it to the area and sizes the content to the
     * area's height, for a page that scrolls a part of itself or holds a frame of its own.
     */
    scroll?: Scroll;
    /** The padding around the content. */
    padding?: Box.Padding;
    /** The widest the content grows. It is centered in the area when narrower. */
    maxWidth?: Box.Width;
    /** The space between the children. */
    gap?: Box.Gap;
    /**
     * The element that scrolls. The page scrolls inside the area, not in the window, so a router's scroll
     * restoration cannot reach it: read and set `scrollTop` here to keep the position across navigations.
     */
    viewportRef?: React.Ref<HTMLDivElement>;
  };
}

export type { Align, Fit, Scroll };
export { Body, Header, Main, Page, Root };
