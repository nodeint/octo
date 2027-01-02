/**
 * Paint: a tone (which colors) and an emphasis (how they are painted).
 * `variant` is a preset name for one approved pair. A caller passes `variant`, or `tone` with `emphasis`.
 * An element carries them as `data-tone` and `data-emphasis`; the CSS sets live in styles/theme/.
 */

/** Omit that keeps each member of a union, so the preset or axes choice survives. */
type OmitFromUnion<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

// Surface
type SwatchTone =
  | 'tomato'
  | 'ruby'
  | 'crimson'
  | 'pink'
  | 'plum'
  | 'purple'
  | 'violet'
  | 'iris'
  | 'indigo'
  | 'blue'
  | 'cyan'
  | 'jade'
  | 'grass'
  | 'bronze'
  | 'gold'
  | 'brown'
  | 'orange'
  | 'yellow'
  | 'lime'
  | 'mint'
  | 'gray'
  | 'mauve'
  | 'slate'
  | 'sage'
  | 'olive'
  | 'sand'
type SurfaceTone = 'base' | 'primary' | 'destructive' | 'success' | 'warning' | 'info' | SwatchTone
type SurfaceEmphasis = 'control-solid' | 'control-gradient' | 'control-soft' | 'control-ghost' | 'control-subtle' | 'control-outline' | 'surface' | 'surface-card' | 'surface-popover' | 'surface-modal' | 'surface-secondary' | 'control-field' | 'control-inset' | 'control-list-item';

type SurfaceVariant =
  | 'primary'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'plain'
  | 'subtle'
  | 'success'
  | 'warning'
  | 'info'
  | 'field'

/** The exposed tone and emphasis pairs: every emphasis takes every tone. */
type SurfaceAxes = { tone: SurfaceTone, emphasis: SurfaceEmphasis }

type SurfacePaint =
  | { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis }
  | ({ variant?: SurfaceVariant } & SurfaceAxes)

const SURFACE_PRESETS: Record<SurfaceVariant, Preset<SurfaceTone, SurfaceEmphasis>> = {
  primary: { tone: 'primary', emphasis: 'control-solid' },
  secondary: { tone: 'base', emphasis: 'surface-secondary' },
  destructive: { tone: 'destructive', emphasis: 'control-soft' },
  outline: { tone: 'base', emphasis: 'control-ghost', bordered: true },
  plain: { tone: 'base', emphasis: 'control-ghost' },
  subtle: { tone: 'base', emphasis: 'control-subtle' },
  success: { tone: 'success', emphasis: 'control-soft' },
  warning: { tone: 'warning', emphasis: 'control-soft' },
  info: { tone: 'info', emphasis: 'control-soft' },
  field: { tone: 'base', emphasis: 'control-field', bordered: true },
};

/** Resolve a surface preset or axis pair; `fallback` is the component's default preset. */
function resolveSurfacePaint(
  paint: { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis },
  fallback: SurfaceVariant,
): ResolvedPaint<SurfaceTone, SurfaceEmphasis> {
  return resolvePreset(SURFACE_PRESETS, paint, fallback);
}

/** A preset: an approved tone and emphasis pair, and whether it draws a border. */
type Preset<T, E> = { tone: T, emphasis: E, bordered?: true }

interface ResolvedPaint<T = SurfaceTone, E = SurfaceEmphasis> {
  tone: T
  emphasis: E
  /** Whether the preset draws its border; the paint always carries the border color. */
  bordered: boolean
}

/** Resolve a preset name or a tone and emphasis pair; `fallback` is the component's default preset. */
function resolvePreset<V extends string, T, E>(
  presets: Record<V, Preset<T, E>>,
  { variant, tone, emphasis }: { variant?: V, tone?: T, emphasis?: E },
  fallback: V,
): ResolvedPaint<T, E> {
  if (tone !== undefined && emphasis !== undefined) {
    return { tone, emphasis, bordered: false };
  }
  const preset = presets[variant ?? fallback];
  return { ...preset, bordered: preset.bordered === true };
}

export { resolvePreset, resolveSurfacePaint };
export type {
  OmitFromUnion,
  Preset,
  ResolvedPaint,
  SurfaceAxes,
  SurfaceEmphasis,
  SurfacePaint,
  SurfaceTone,
  SurfaceVariant,
  SwatchTone,
};
