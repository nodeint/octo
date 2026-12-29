/**
 * Paint: a tone (which colors) and an emphasis (how they are painted).
 * `variant` is a preset name for one approved pair. A caller passes `variant`, or `tone` with `emphasis`.
 * An element carries them as `data-tone` and `data-emphasis`; the CSS sets live in styles/theme/.
 */

import type { BoxShadow } from '../types';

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
type SurfaceEmphasis = 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'surface' | 'surface-elevate' | 'surface-secondary' | 'contrast';

/**
 * The material of the fill: how opaque it is and whether it blurs what is behind it. An axis of its own, beside tone
 * and emphasis. `solid` is the opaque fill; `frost` is a light translucent control; `glass` is the floating material.
 */
type Material = 'solid' | 'frost' | 'glass';

type SurfaceVariant =
  | 'primary'
  | 'contrast'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'plain'
  | 'subtle'
  | 'success'
  | 'warning'
  | 'info'
  | 'glass'

/** The exposed tone and emphasis pairs: every emphasis takes every tone. */
type SurfaceAxes = { tone: SurfaceTone, emphasis: SurfaceEmphasis }

/** A material beside a `variant` overrides the preset's material; beside `tone` and `emphasis` it is the only one. */
type SurfacePaint =
  | { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis, material?: Material }
  | ({ variant?: SurfaceVariant, material?: Material } & SurfaceAxes)

const SURFACE_PRESETS: Record<SurfaceVariant, Preset<SurfaceTone, SurfaceEmphasis>> = {
  primary: { tone: 'primary', emphasis: 'solid' },
  contrast: { tone: 'base', emphasis: 'contrast' },
  secondary: { tone: 'base', emphasis: 'surface-secondary' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  plain: { tone: 'base', emphasis: 'ghost' },
  subtle: { tone: 'base', emphasis: 'ghost-subtle' },
  success: { tone: 'success', emphasis: 'solid-subtle' },
  warning: { tone: 'warning', emphasis: 'solid-subtle' },
  info: { tone: 'info', emphasis: 'solid-subtle' },
  glass: { tone: 'base', emphasis: 'surface', material: 'glass', bordered: true, shadow: 'floating' },
};

/** Resolve a surface preset or axis pair; `fallback` is the component's default preset. */
function resolveSurfacePaint(
  paint: { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis, material?: Material },
  fallback: SurfaceVariant,
): ResolvedPaint<SurfaceTone, SurfaceEmphasis> {
  return resolvePreset(SURFACE_PRESETS, paint, fallback);
}

/** A preset: an approved tone and emphasis pair, its material, whether it draws a border, and the shadow it casts. */
type Preset<T, E> = { tone: T, emphasis: E, material?: Material, bordered?: true, shadow?: BoxShadow }

interface ResolvedPaint<T = SurfaceTone, E = SurfaceEmphasis> {
  tone: T
  emphasis: E
  /** The material of the fill: the one given, else the preset's. Undefined is `solid`. */
  material: Material | undefined
  /** Whether the preset draws its border; the paint always carries the border color. */
  bordered: boolean
  /** The elevation of the preset, if it casts one; only Box draws it. */
  shadow?: BoxShadow
}

/** Resolve a preset name or a tone and emphasis pair; `fallback` is the component's default preset. */
function resolvePreset<V extends string, T, E>(
  presets: Record<V, Preset<T, E>>,
  { variant, tone, emphasis, material }: { variant?: V, tone?: T, emphasis?: E, material?: Material },
  fallback: V,
): ResolvedPaint<T, E> {
  if (tone !== undefined && emphasis !== undefined) {
    return { tone, emphasis, material, bordered: false };
  }
  const preset = presets[variant ?? fallback];
  return { ...preset, material: material ?? preset.material, bordered: preset.bordered === true };
}

export { resolvePreset, resolveSurfacePaint };
export type {
  Material,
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
