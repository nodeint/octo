import { Separator } from '../separator';
import type { CellEdge } from './pinning';

/**
 * A line on one edge of a cell. It sits inside the cell, so it moves with a pinned one; a collapsed table border would
 * not.
 */
function CellDivider({ edge }: CellDivider.Props): React.JSX.Element | null {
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
        ...(edge === 'start' ? { insetInlineStart: 0 } : { insetInlineEnd: 0 }),
      }}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `CellDivider.Props`
namespace CellDivider {
  export type Props = {
    /** The edge of the cell to draw on; nothing is drawn without one. */
    edge: CellEdge | undefined
  };
}

export { CellDivider };
