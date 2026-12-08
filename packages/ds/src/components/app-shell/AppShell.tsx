import * as React from 'react';

import { cn } from '../../lib/utils';
import { Flex, type FlexProps } from '../flex/Flex';
import { ScrollArea, type ScrollAreaProps } from '../scroll-area/ScrollArea';

/**
 * A page frame that fills the height its parent gives it: an `AppShellHeader` above an `AppShellBody`. Put sidebars
 * and the `AppShellMain` area side by side in the body, in any order, on either side. It places nothing itself, so
 * a sidebar works the same here as in any other layout.
 */
function AppShell({ className, ...props }: FlexProps): React.JSX.Element {
  return (
    <Flex
      data-slot="app-shell"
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
function AppShellHeader({ className, ...props }: FlexProps): React.JSX.Element {
  return (
    <Flex
      render={<header />}
      data-slot="app-shell-header"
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
function AppShellBody({ className, ...props }: FlexProps): React.JSX.Element {
  return (
    <Flex
      data-slot="app-shell-body"
      flex="1"
      overflow="hidden"
      className={cn('app-shell-body', className)}
      {...props}
    />
  );
}

/** The main area. It takes the free width and scrolls on its own, so the sidebars stay put. */
function AppShellMain({ className, children, ...props }: ScrollAreaProps): React.JSX.Element {
  return (
    <ScrollArea render={<main />} data-slot="app-shell-main" className={cn('app-shell-main', className)} {...props}>
      {children}
    </ScrollArea>
  );
}

export { AppShell, AppShellBody, AppShellHeader, AppShellMain };
