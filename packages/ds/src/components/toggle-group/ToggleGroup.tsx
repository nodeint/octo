'use client';

import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';

import { type GroupVariant, resolveGroupPaint } from '../../lib/group-paint';
import { ControlGroup } from '../control-group';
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
  /**
   * How the toggles are laid out, as `variant` on `ControlGroup.Root`: `separated` stands them apart, `segmented` puts
   * them in a filled frame and `grouped` joins them. Defaults to `separated`.
   */
  layout?: ControlGroup.Variant
  orientation?: 'horizontal' | 'vertical'
  /** Toggles wrap onto the next line, and the group can shrink below its content width. */
  wrap?: boolean
}

function ToggleGroup<Value extends string = string>({
  variant = 'ghost',
  size,
  layout = 'separated',
  orientation = 'horizontal',
  wrap = false,
  ...props
}: ToggleGroup.Props<Value>): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  // Only a group with a frame takes `bordered`. Without a frame, the toggles draw the border (ToggleGroup.css).
  const frame = layout === 'separated'
    ? { variant: layout }
    : { variant: layout, bordered: paint.bordered };
  return (
    <ControlGroup.Root
      {...frame}
      size={size}
      orientation={orientation}
      render={(
        <ToggleGroupPrimitive
          data-toggle-group="root"
          data-variant={variant}
          data-paint={paint.paint}
          data-wrap={wrap ? '' : undefined}
          {...props}
        />
      )}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: `ToggleGroup.Props`, `.Variant`
namespace ToggleGroup {
  export type Props<Value extends string = string> = ToggleGroupProps<Value>;
  export type Variant = ToggleGroupVariant;
}

export { ToggleGroup };
