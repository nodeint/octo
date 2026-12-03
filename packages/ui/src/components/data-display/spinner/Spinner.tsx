import { Icon } from '@workspace/ds/icon';

import { cn } from '../../../lib/utils';

function Spinner({ className, ...props }: React.ComponentProps<'svg'>): React.JSX.Element {
  return (
    <Icon
      name="loader-2"
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn('spinner', className)}
      {...props}
    />
  );
}

export { Spinner };
