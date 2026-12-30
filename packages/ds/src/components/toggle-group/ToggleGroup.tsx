'use client';

import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';

import { type GroupVariant, resolveGroupPaint } from '../../lib/group-paint';
import type { OmitFromUnion } from '../../lib/paint';
import { ControlGroup } from '../control-group';
import { Toggle } from '../toggle';

type ToggleGroupVariant = GroupVariant

type ToggleGroupProps<Value extends string = string> = ToggleGroupPrimitive.Props<Value>
  & OmitFromUnion<ControlGroup.Root.Props, 'layout' | 'tone' | 'emphasis' | 'bordered' | 'orientation' | 'size' | 'divided'>
  & {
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
   * How the toggles are laid out, as `layout` on `ControlGroup.Root`: `separated` stands them apart and `grouped`
   * joins them in one frame. Defaults to `separated`.
   */
  layout?: Extract<ControlGroup.Layout, 'grouped' | 'separated'>
  orientation?: 'horizontal' | 'vertical'
  /** Toggles wrap onto the next line, and the group can shrink below its content width. */
  wrap?: boolean
  /**
   * A line between neighboring toggles, as `divided` on `ControlGroup.Root`. Defaults to on for `outline`, whose
   * toggles draw their own borders, and off otherwise. Ignored by `separated`.
   */
  divided?: boolean
}

function ToggleGroup<Value extends string = string>({
  variant = 'ghost',
  size,
  layout = 'separated',
  orientation = 'horizontal',
  wrap = false,
  divided = variant === 'outline',
  ...props
}: ToggleGroup.Props<Value>): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  // Only a group with a frame takes `bordered`. Without a frame, the toggles draw the border (ToggleGroup.css).
  const frame = layout === 'separated'
    ? { layout }
    : { layout, bordered: paint.bordered };
  // The rest of the props, the toggle's and the Box's, reach the element through the frame's Box.
  return (
    <ControlGroup.Root
      {...props}
      {...frame}
      size={size}
      orientation={orientation}
      divided={divided}
      render={(
        <ToggleGroupPrimitive
          data-toggle-group="root"
          data-variant={variant}
          data-tone={paint.tone}
          data-emphasis={paint.emphasis}
          data-wrap={wrap ? '' : undefined}
        />
      )}
    />
  );
}

/** A line between two toggles of the group. It stops short of the group's edge unless `bleed` is set. */
function ToggleGroupSeparator(props: ToggleGroupSeparator.Props): React.JSX.Element {
  return <ControlGroup.Separator data-toggle-group="separator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: `ToggleGroup.Props`, `.Variant`
namespace ToggleGroup {
  export type Props<Value extends string = string> = ToggleGroupProps<Value>;
  export type Variant = ToggleGroupVariant;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ToggleGroupSeparator.Props`
namespace ToggleGroupSeparator {
  export type Props = ControlGroup.Separator.Props;
}

export { ToggleGroup, ToggleGroupSeparator };
