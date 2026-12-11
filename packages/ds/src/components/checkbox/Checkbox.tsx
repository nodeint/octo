'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import { Icon } from '../icon/Icon';

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props): React.JSX.Element {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-checkbox="root"
      data-choice-control="root"
      className={className}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        data-checkbox="indicator"
      >
        <Icon name="check" size="xs" data-checkbox="check" />
        <Icon name="minus" size="xs" data-checkbox="dash" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
