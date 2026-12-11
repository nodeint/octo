import * as React from 'react';

import { Flex } from '../flex';
import { ScrollArea } from '../scroll-area';

/**
 * A page frame that fills the height its parent gives it: an `AppShell.Header` above an `AppShell.Body`. Put sidebars
 * and the `AppShell.Main` area side by side in the body, in any order, on either side. It places nothing itself, so
 * a sidebar works the same here as in any other layout.
 */
function Root(props: Root.Props): React.JSX.Element {
  return (
    <Flex.Root
      data-app-shell="root"
      direction="column"
      height="full"
      width="full"
      overflow="hidden"
      tone="base"
      emphasis="surface"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Root.Props`
namespace Root {
  export type Props = Flex.Root.Props;
}

/** The top bar. It keeps its height and draws a rule under itself. */
function Header({ render, ...props }: Header.Props): React.JSX.Element {
  return (
    <Flex.Root
      data-app-shell="header"
      render={render ?? <header />}
      align="center"
      gap="md"
      px="lg"
      py="sm"
      bordered="bottom"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Header.Props`
namespace Header {
  export type Props = Flex.Root.Props;
}

/** The row under the header that holds the sidebars and the main area. It takes the free height. */
function Body(props: Body.Props): React.JSX.Element {
  return <Flex.Root data-app-shell="body" flex="1" overflow="hidden" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Body.Props`
namespace Body {
  export type Props = Flex.Root.Props;
}

/**
 * The main area: a `ScrollArea.Root` rendered as `main`. It takes the free width and scrolls on its own, so the
 * sidebars stay put. Put a `ScrollArea.Viewport`, a `ScrollArea.Scrollbar` and a `ScrollArea.Corner` in it.
 */
function Main({ render, ...props }: Main.Props): React.JSX.Element {
  return <ScrollArea.Root data-app-shell="main" render={render ?? <main />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AppShell.Main.Props`
namespace Main {
  export type Props = ScrollArea.Root.Props;
}

export { Body, Header, Main, Root };
