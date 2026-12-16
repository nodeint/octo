import type * as React from 'react';

import { Box } from '../box';
import { Float } from '../float';
import { Spinner } from '../spinner';
import type { RowsState } from './rowsState';

type RowsFrameProps = Box.Props & {
  state: RowsState
};

/** The box around the rows of a view. The spinner sits outside `children`, so it does not scroll with the rows. */
function RowsFrame({ state, children, ...props }: RowsFrameProps): React.JSX.Element {
  const isRefreshing = state === 'refreshing';
  return (
    <Box position="relative" width="full" aria-busy={isRefreshing || state === 'placeholder'} {...props}>
      {children}
      {isRefreshing && (
        <Float placement="middle-center" z="chrome">
          <Spinner size="lg" />
        </Float>
      )}
    </Box>
  );
}

export { RowsFrame };
