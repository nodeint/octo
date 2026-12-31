import type { OmitFromUnion, SurfaceEmphasis, SurfaceTone } from '../../lib/paint';
import { ControlGroup } from '../control-group';
import type { Separator as SeparatorBase } from '../separator';

type Orientation = 'horizontal' | 'vertical'
type Variant = 'outline' | 'secondary' | 'primary'
type Size = 'xs' | 'sm' | 'md' | 'lg'

const VARIANT_PAINT: Record<Variant, { tone: SurfaceTone, emphasis: SurfaceEmphasis, bordered: boolean }> = {
  outline: { tone: 'base', emphasis: 'control-ghost', bordered: true },
  secondary: { tone: 'base', emphasis: 'control-soft', bordered: false },
  primary: { tone: 'primary', emphasis: 'control-solid', bordered: false },
};

/** A strip of buttons joined edge to edge. The group owns the paint and the one border. */
function Root({
  orientation = 'horizontal',
  variant = 'outline',
  size,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <ControlGroup.Root
      layout="grouped"
      orientation={orientation}
      size={size}
      {...VARIANT_PAINT[variant]}
      data-variant={variant}
      data-button-group="root"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ButtonGroup.Root.Props`
namespace Root {
  /** Every `ControlGroup` root prop (and so every `Box` prop), except the paint and frame the group sets itself. */
  export type Props = OmitFromUnion<ControlGroup.Root.Props, 'layout' | 'tone' | 'emphasis' | 'bordered'> & {
    orientation?: Orientation
    /**
     * Sets the identity colors (fill, text, border) of the buttons inside, over their own variant.
     * Only `outline` draws a border; `secondary` is a subtle fill and `primary` the solid primary fill.
     * Focus and invalid paint stay with the child. Defaults to outline.
     */
    variant?: Variant
    /**
     * One step of the control scale. The buttons inside take it and cannot override it.
     * Without it each child keeps its own.
     */
    size?: Size
  };
}

/** A line between two items of the group. It stops short of the group's edge unless `bleed` is set. */
function Separator(props: Separator.Props): React.JSX.Element {
  return <ControlGroup.Separator data-button-group="separator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ButtonGroup.Separator.Props`
namespace Separator {
  export type Props = SeparatorBase.Props & {
    /** Runs the line the full length of the group. Off by default: the line stops short of the group's edge. */
    bleed?: boolean
  };
}

export type { Orientation, Size, Variant };
export { Root, Separator };
