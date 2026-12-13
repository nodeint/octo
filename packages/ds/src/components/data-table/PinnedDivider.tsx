import { Separator } from '../separator';
import type { PinnedEdge } from './pinning';

/**
 * The line on the edge of a pinned cell that faces the scrolling columns. It sits inside the cell, so it moves with it;
 * a collapsed table border would not.
 */
function PinnedDivider({ edge }: PinnedDivider.Props): React.JSX.Element | null {
  if (edge === undefined) {
    return null;
  }
  return (
    <Separator
      aria-hidden
      orientation="vertical"
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        ...(edge === 'start' ? { insetInlineEnd: 0 } : { insetInlineStart: 0 }),
      }}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `PinnedDivider.Props`
namespace PinnedDivider {
  export type Props = {
    /** The side the cell closes; nothing is drawn without one. */
    edge: PinnedEdge | undefined
  };
}

export { PinnedDivider };
