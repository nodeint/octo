import type { PaintName } from '../../lib/paint';
import { Separator as SeparatorBase } from '../separator';

type Orientation = 'horizontal' | 'vertical'
type Variant = 'outline' | 'secondary' | 'primary'
type Size = 'xs' | 'sm' | 'md' | 'lg'

const VARIANT_PAINT: Record<Variant, { paint: PaintName, bordered: boolean }> = {
  outline: { paint: 'base-ghost', bordered: true },
  secondary: { paint: 'base-solid-subtle', bordered: false },
  primary: { paint: 'primary-solid', bordered: false },
};

/** A strip of buttons joined edge to edge. The group owns the paint and the one border. */
function Root({
  className,
  orientation = 'horizontal',
  variant = 'outline',
  size,
  ...props
}: Root.Props): React.JSX.Element {
  const paint = VARIANT_PAINT[variant];
  return (
    <div
      role="group"
      data-orientation={orientation}
      data-group-variant={variant}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      data-group-size={size}
      data-group="root"
      data-button-group="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ButtonGroup.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'div'> & {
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
function Separator({
  className,
  orientation = 'vertical',
  bleed = false,
  ...props
}: Separator.Props): React.JSX.Element {
  return (
    <SeparatorBase
      data-button-group="separator"
      data-bleed={bleed ? '' : undefined}
      orientation={orientation}
      className={className}
      {...props}
    />
  );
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
