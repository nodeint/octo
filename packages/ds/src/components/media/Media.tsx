import { resolveSurfacePaint, type SurfacePaint, type SurfaceVariant } from '../../lib/paint';
import { Box } from '../box';

type MediaSize = 'xs' | 'sm' | 'md' | 'lg' | 'fill';
type MediaVariant = SurfaceVariant
/** What the media holds: `image` fills the step and clips its img; `default` hugs its content. */
type MediaRatio = '1:1' | '4:3' | '3:4' | '16:9' | '9:16'
type MediaKind = 'default' | 'image'
/** `adaptive` rounds the frame with the Box around it; `none` squares it; unset keeps the step's radius. */
type MediaRadius = 'adaptive' | 'none'
/** `dim` fades the frame to the dim opacity, for a mark that is not ready; unset leaves it opaque. */
type MediaOpacity = 'dim'

type MediaProps = React.ComponentProps<'div'> & SurfacePaint & {
  /**
   * `xs` through `lg` size a mark beside text. Defaults to `md`.
   * `fill` spans the container width and uses the selected aspect ratio.
   */
  size?: MediaSize
  kind?: MediaKind
  /** Width to height. Anything but 1:1 keeps the step as the width and lets the height follow. */
  ratio?: MediaRatio
  /** Draws the paint's border color around the frame. Off by default, whatever the variant preset says. */
  bordered?: boolean
  radius?: MediaRadius
  opacity?: MediaOpacity
  /** Aligns the frame on the cross axis of a flex parent, overriding the parent's `align-items`. */
  alignSelf?: Box.AlignSelf
}

function Media({
  className,
  size = 'md',
  kind,
  ratio = '1:1',
  bordered = false,
  radius,
  opacity,
  alignSelf,
  variant,
  tone,
  emphasis,
  material,
  ...props
}: Media.Props): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis, material }, 'secondary');
  return (
    <Box
      data-media="root"
      data-media-size={size}
      data-media-kind={kind}
      data-media-ratio={ratio}
      data-media-radius={radius}
      data-media-opacity={opacity}
      tone={paint.tone}
      emphasis={paint.emphasis}
      material={paint.material}
      bordered={bordered}
      alignSelf={alignSelf}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Media.Props` and the prop value types
namespace Media {
  export type Props = MediaProps;
  export type Size = MediaSize;
  export type Variant = MediaVariant;
  export type Ratio = MediaRatio;
  export type Kind = MediaKind;
  export type Radius = MediaRadius;
  export type Opacity = MediaOpacity;
}

export { Media };
