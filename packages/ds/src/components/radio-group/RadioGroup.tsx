'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';


function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props): React.JSX.Element {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      data-radio-group="root"
      className={className}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: RadioPrimitive.Root.Props): React.JSX.Element {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-radio-group="item"
      data-choice-control="root"
      className={className}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        data-radio-group="indicator"
      />
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
