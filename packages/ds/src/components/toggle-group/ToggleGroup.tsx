'use client';

import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';

import { type GroupVariant, resolveGroupPaint } from '../../lib/group-paint';
import { cn } from '../../lib/utils';
import { Stack } from '../stack/Stack';
import type { ToggleSize } from '../toggle/Toggle';

type ToggleGroupVariant = GroupVariant

function ToggleGroup<Value extends string = string>({
  className,
  variant = 'ghost',
  size,
  orientation = 'horizontal',
  wrap = false,
  render,
  ...props
}: ToggleGroupPrimitive.Props<Value> & {
  /**
   * Sets the identity colors (fill, text, border) of the toggles inside, over their own variant,
   * as ButtonGroup does.
   */
  variant?: ToggleGroupVariant
  /**
   * One step of the control scale. The toggles inside take it and cannot override it.
   * Without it each keeps its own.
   */
  size?: ToggleSize
  orientation?: 'horizontal' | 'vertical'
  /** Toggles wrap onto the next line, and the group can shrink below its content width. */
  wrap?: boolean
}): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-group-variant={variant}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      data-group-size={size}
      data-orientation={orientation}
      data-wrap={wrap ? '' : undefined}
      data-group="root"
      className={cn('toggle-group', className)}
      render={render ?? <Stack gap="xs" orientation={orientation} wrap={wrap} />}
      {...props}
    />
  );
}

export { ToggleGroup };
export type { ToggleGroupVariant };
