import * as React from 'react';

import { cn } from '../../lib/utils';
import { Flex } from '../flex';
import { ScrollArea } from '../scroll-area';

/**
 * A page frame that fills the height its parent gives it: an `AppShellHeader` above an `AppShellBody`. Put sidebars
 * and the `AppShellMain` area side by side in the body, in any order, on either side. It places nothing itself, so
 * a sidebar works the same here as in any other layout.
 */
function AppShell({ className, ...props }: Flex.Root.Props): React.JSX.Element {
  return (
    <Flex.Root
      direction="column"
      height="full"
      width="full"
      overflow="hidden"
      tone="base"
      emphasis="surface"
      className={cn('app-shell', className)}
      {...props}
    />
  );
}

/** The top bar. It keeps its height and draws a rule under itself. */
function AppShellHeader({ className, ...props }: Flex.Root.Props): React.JSX.Element {
  return (
    <Flex.Root
      render={<header />}
      align="center"
      gap="md"
      px="lg"
      py="sm"
      bordered="bottom"
      className={cn('app-shell-header', className)}
      {...props}
    />
  );
}

/** The row under the header that holds the sidebars and the main area. It takes the free height. */
function AppShellBody({ className, ...props }: Flex.Root.Props): React.JSX.Element {
  return (
    <Flex.Root
      flex="1"
      overflow="hidden"
      className={cn('app-shell-body', className)}
      {...props}
    />
  );
}

type AppShellMainProps = ScrollArea.Root.Props & Pick<ScrollArea.Viewport.Props, 'anchor' | 'maxHeight'> & {
  /** The element that scrolls. */
  viewportRef?: React.Ref<HTMLDivElement>;
  /** `hidden` keeps the scrolling and draws no scrollbar. */
  scrollbar?: 'auto' | 'hidden';
};

/** The main area. It takes the free width and scrolls on its own, so the sidebars stay put. */
function AppShellMain({
  className,
  children,
  viewportRef,
  anchor,
  maxHeight,
  orientation = 'vertical',
  scrollbar = 'auto',
  ...props
}: AppShellMainProps): React.JSX.Element {
  // Temporary: assembles the scroll area parts until P9 moves the assembly to the consumer (see the P4 sequence).
  return (
    <ScrollArea.Root
      render={<main />}
      orientation={orientation}
      className={cn('app-shell-main', className)}
      {...props}
    >
      <ScrollArea.Viewport ref={viewportRef} anchor={anchor} maxHeight={maxHeight} orientation={orientation}>
        {children}
      </ScrollArea.Viewport>
      {scrollbar === 'hidden' ? null : (
        <ScrollArea.Scrollbar orientation={orientation}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

export { AppShell, AppShellBody, AppShellHeader, AppShellMain };
