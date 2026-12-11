'use client';

import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';

import { type GroupVariant, resolveGroupPaint } from '../../lib/group-paint';
import { Stack } from '../stack';
import { Toggle } from '../toggle';

type ToggleGroupVariant = GroupVariant

type ToggleGroupProps<Value extends string = string> = ToggleGroupPrimitive.Props<Value> & {
  /**
   * Sets the identity colors (fill, text, border) of the toggles inside, over their own variant,
   * as ButtonGroup does.
   */
  variant?: ToggleGroupVariant
  /**
   * One step of the control scale. The toggles inside take it and cannot override it.
   * Without it each keeps its own.
   */
  size?: Toggle.Size
  orientation?: 'horizontal' | 'vertical'
  /** Toggles wrap onto the next line, and the group can shrink below its content width. */
  wrap?: boolean
}

function ToggleGroup<Value extends string = string>({
  className,
  variant = 'ghost',
  size,
  orientation = 'horizontal',
  wrap = false,
  render,
  ...props
}: ToggleGroup.Props<Value>): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  return (
    <ToggleGroupPrimitive
      data-group-variant={variant}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      data-group-size={size}
      data-orientation={orientation}
      data-wrap={wrap ? '' : undefined}
      data-group="root"
      data-toggle-group="root"
      className={className}
      render={render ?? <Stack gap="xs" orientation={orientation} wrap={wrap} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: `ToggleGroup.Props`, `.Variant`
namespace ToggleGroup {
  export type Props<Value extends string = string> = ToggleGroupProps<Value>;
  export type Variant = ToggleGroupVariant;
}

export { ToggleGroup };
