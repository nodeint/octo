import type { BoxBleed, BoxBordered, BoxMarginProps, BoxPaddingProps, BoxStyleProps, TextAlignment } from '../types';
import type { SurfaceEmphasis, SurfaceTone } from './paint';
import type { Breakpoint } from './responsive';

type BoxStateInput = Omit<BoxStyleProps, 'bordered'> & BoxPaddingProps<string> & BoxMarginProps & {
  /** The `data-tone` of the box, if it is painted. */
  tone: SurfaceTone | undefined;
  /** The `data-emphasis` of the box, if it is painted. */
  emphasis: SurfaceEmphasis | undefined;
  /** Paints the box as the inverse of the page: its color-scheme flips (theme/emphasis.css). */
  contrast?: boolean;
  /** The border edge the box draws, resolved against its paint. Omit it when the component draws its own border. */
  edge?: BoxBordered | undefined;
  width?: string;
  height?: string;
  maxWidth?: string;
  maxHeight?: string;
  minWidth?: string;
  minHeight?: string;
  gap?: string | number;
  textAlign?: TextAlignment;
  hideBelow?: Breakpoint;
  hideFrom?: Breakpoint;
};

function joinBleed(bleed: BoxBleed | readonly BoxBleed[] | undefined): string | undefined {
  return typeof bleed === 'string' || bleed === undefined ? bleed : bleed.join(' ');
}

/**
 * The `data-*` state that the box recipe (styles/utilities/box/) reads.
 * Box and Control share it, so a prop means the same attribute on both.
 */
function toBoxState(input: BoxStateInput): Record<string, string | number | undefined> {
  return {
    'tone': input.tone,
    'emphasis': input.emphasis,
    'contrast': input.contrast ? 'true' : undefined,
    'box-bleed': joinBleed(input.bleed),
    'box-width': input.width,
    'box-height': input.height,
    'box-max-width': input.maxWidth,
    'box-max-height': input.maxHeight,
    'box-min-width': input.minWidth,
    'box-min-height': input.minHeight,
    'box-radius': input.radius,
    'box-radius-top': input.radiusTop,
    'box-radius-bottom': input.radiusBottom,
    'box-radius-start': input.radiusStart,
    'box-radius-end': input.radiusEnd,
    'box-radius-top-start': input.radiusTopStart,
    'box-radius-top-end': input.radiusTopEnd,
    'box-radius-bottom-start': input.radiusBottomStart,
    'box-radius-bottom-end': input.radiusBottomEnd,
    'box-z': input.z,
    'box-position': input.position,
    'box-top': input.top,
    'box-bottom': input.bottom,
    'box-overflow': input.overflow,
    'box-overflow-x': input.overflowX,
    'box-overflow-y': input.overflowY,
    'box-flex': input.flex,
    'box-align-self': input.alignSelf,
    'box-gap': input.gap,
    'box-text-align': input.textAlign,
    'hide-below': input.hideBelow,
    'hide-from': input.hideFrom,
    'box-p': input.p,
    'box-px': input.px,
    'box-py': input.py,
    'box-pt': input.pt,
    'box-pb': input.pb,
    'box-ps': input.ps,
    'box-pe': input.pe,
    'box-m': input.m,
    'box-mx': input.mx,
    'box-my': input.my,
    'box-mt': input.mt,
    'box-mb': input.mb,
    'box-ms': input.ms,
    'box-me': input.me,
    'box-bordered': input.edge === true ? 'all' : input.edge || undefined,
    'box-border-width': input.borderWidth,
    'box-border-type': input.borderType,
    'box-divided': input.divided,
  };
}

export { toBoxState };
