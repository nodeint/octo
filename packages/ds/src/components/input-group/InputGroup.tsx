import type * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import type { OmitFromUnion, SurfaceEmphasis } from '../../lib/paint';
import { ControlGroup } from '../control-group';

type Variant = 'outline' | 'ghost' | 'field'
type Size = 'xs' | 'sm' | 'md' | 'lg'

/** The emphasis each variant paints the frame with; the fields and items inside read its tokens. */
const EMPHASIS: Record<Variant, SurfaceEmphasis> = {
  outline: 'control-ghost',
  ghost: 'control-ghost',
  field: 'control-field',
};

/**
 * A field with items beside its input: an icon, text, or a button. It is a `ControlGroup` in its `inset` layout, so the
 * items sit inside one frame at the item step, and the group paints the border, the fill and the focus ring.
 * The `Input` inside takes the group's size and draws no border or fill of its own.
 */
function Root({
  variant = 'field',
  size = 'md',
  glass,
  width,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <ControlGroup.Root
      layout="inset"
      gap="sm"
      size={size}
      tone="base"
      emphasis={EMPHASIS[variant]}
      glass={glass === true ? 'field' : glass}
      data-input-group="root"
      data-variant={variant}
      data-box-width={width}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `InputGroup.Root.Props`
namespace Root {
  /** Every `ControlGroup` root prop, except the frame and layout props the group sets itself. */
  export type Props = OmitFromUnion<
    ControlGroup.Root.Props,
    'layout' | 'size' | 'width' | 'tone' | 'emphasis' | 'bordered' | 'orientation' | 'divided' | 'contrast'
  > & {
    /**
     * Sets the border and fill of the group. Defaults to outline.
     * `ghost` has no border or fill, and draws no focus ring: use it where the surrounding surface frames the field.
     * The invalid ring stays.
     */
    variant?: Variant
    /** One step of the control scale. The input inside takes the item step, one below it. */
    size?: Size
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the group fills its parent. */
    width?: FieldWidth
  };
}

export type { Size, Variant };
export { Root };
