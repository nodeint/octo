'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import { Icon } from '../icon';

function Root({
  children = (
    <Indicator>
      <Icon name="check" size="xs" />
      <Icon name="minus" size="xs" />
    </Indicator>
  ),
  className,
  render,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <CheckboxPrimitive.Root
      data-checkbox="root"
      data-choice-control="root"
      className={className}
      render={render ?? <span />}
      {...props}
    >
      {children}
    </CheckboxPrimitive.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Checkbox.Root.Props`
namespace Root {
  export type Props = CheckboxPrimitive.Root.Props;
}

/** Put the check glyph first and the dash glyph second: the dash replaces the check while indeterminate. */
function Indicator({ className, render, ...props }: Indicator.Props): React.JSX.Element {
  return (
    <CheckboxPrimitive.Indicator
      data-checkbox="indicator"
      className={className}
      render={render ?? <span />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Checkbox.Indicator.Props`
namespace Indicator {
  export type Props = CheckboxPrimitive.Indicator.Props;
}

export { Indicator, Root };
