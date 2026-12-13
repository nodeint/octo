'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';

function Root({ className, render, ...props }: Root.Props): React.JSX.Element {
  return (
    <RadioGroupPrimitive
      data-radio-group="root"
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `RadioGroup.Root.Props`
namespace Root {
  export type Props = RadioGroupPrimitive.Props;
}

function Item({ children = <Indicator />, className, render, ...props }: Item.Props): React.JSX.Element {
  return (
    <RadioPrimitive.Root
      data-radio-group="item"
      data-choice-control="root"
      className={className}
      render={render ?? <span />}
      {...props}
    >
      {children}
    </RadioPrimitive.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `RadioGroup.Item.Props`
namespace Item {
  export type Props = RadioPrimitive.Root.Props;
}

function Indicator({ className, render, ...props }: Indicator.Props): React.JSX.Element {
  return (
    <RadioPrimitive.Indicator
      data-radio-group="indicator"
      className={className}
      render={render ?? <span />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `RadioGroup.Indicator.Props`
namespace Indicator {
  export type Props = RadioPrimitive.Indicator.Props;
}

export { Indicator, Item, Root };
