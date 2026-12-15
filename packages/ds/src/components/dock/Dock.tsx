import * as React from 'react';

import { Box } from '../box';

/**
 * The region the dock centers on. Wrap the list or table the dock acts on. The nearest preceding anchor wins, so use
 * one anchor per `Root`.
 */
function Anchor({ children, ...props }: Anchor.Props): React.JSX.Element {
  return <Box data-dock="anchor" {...props}>{children}</Box>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dock.Anchor.Props`
namespace Anchor {
  export type Props = Box.Props;
}

/**
 * A surface pinned to the bottom of the viewport, for actions on a selection. It is centered on the `Anchor` when the
 * browser supports CSS anchor positioning, and on the viewport otherwise, and never grows wider than that region.
 * While `open` is false it fades out, stays mounted and ignores input.
 * It adds no strip of its own: put a `Toolbar.Root` or any other content inside it.
 */
function Root({ open = true, children, ...props }: Root.Props): React.JSX.Element {
  return (
    <Box
      data-dock="root"
      data-open={open || undefined}
      inert={!open}
      position="fixed"
      z="floating"
      shadow="floating"
      radius="md"
      {...props}
    >
      {children}
    </Box>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dock.Root.Props`
namespace Root {
  export type Props = Box.Props & {
    /** Whether the dock is shown. Default `true`. */
    open?: boolean
  };
}

export { Anchor, Root };
