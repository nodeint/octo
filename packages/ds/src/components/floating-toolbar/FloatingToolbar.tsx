import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { Box } from '../box';
import { Toolbar } from '../toolbar';

/**
 * The region the toolbar centers on. Wrap the list or table the toolbar acts on. The nearest preceding anchor wins,
 * so use one anchor per toolbar.
 */
function Anchor({ children, ...props }: Anchor.Props): React.JSX.Element {
  return <Box data-floating-toolbar="anchor" {...props}>{children}</Box>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Anchor.Props`
namespace Anchor {
  export type Props = Box.Props;
}

/**
 * A toolbar pinned to the bottom of the viewport, for actions on a selection. It is centered on the `Anchor` when the
 * browser supports CSS anchor positioning, and on the viewport otherwise.
 * While `open` is false it fades out, stays mounted and ignores input.
 * Fill it with `Toolbar` parts (`Toolbar.Button`, `Toolbar.Separator`) and text. Compose `Overflow` inside it to
 * fold the actions that do not fit the anchor's width into a menu.
 */
function Root({
  open = true,
  className,
  children,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <Box
      data-floating-toolbar="root"
      data-open={open || undefined}
      inert={!open}
      position="fixed"
      z="floating"
      shadow="floating"
      radius="md"
      className={className}
    >
      <Toolbar.Root size="md" {...props}>
        {children}
      </Toolbar.Root>
    </Box>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Root.Props`
namespace Root {
  export type Props = OmitFromUnion<Toolbar.Root.Props, 'className'> & {
    className?: string
    /** Whether the toolbar is shown. Default `true`. */
    open?: boolean
  };
}

export { Anchor, Root };
