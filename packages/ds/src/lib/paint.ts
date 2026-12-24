/**
 * Paint: a tone (which colors) and an emphasis (how they are painted).
 * `variant` is a preset name for one approved pair. A caller passes `variant`, or `tone` with `emphasis`.
 * The CSS sets live in styles/variants/.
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
type SurfaceEmphasis = 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'surface' | 'surface-elevate' | 'surface-secondary' | 'surface-glass' | 'contrast';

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

type SurfacePaint =
  | { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis }
  | ({ variant?: SurfaceVariant } & SurfaceAxes)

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
  glass: { tone: 'base', emphasis: 'surface-glass', bordered: true, shadow: 'floating' },
};

/** Resolve a surface preset or axis pair; `fallback` is the component's default preset. */
function resolveSurfacePaint(
  paint: { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis },
  fallback: SurfaceVariant,
): ResolvedPaint<SurfaceTone, SurfaceEmphasis> {
  return resolvePreset(SURFACE_PRESETS, paint, fallback);
}

/** A preset: one approved tone and emphasis pair, whether it draws its border, and the shadow it casts. */
type Preset<T, E> = { tone: T, emphasis: E, bordered?: true, shadow?: BoxShadow }

interface ResolvedPaint<T = SurfaceTone, E = SurfaceEmphasis> {
  tone: T
  emphasis: E
  /** Whether the preset draws its border; the paint always carries the border color. */
  bordered: boolean
  /** The elevation of the preset, if it casts one; only Box draws it. */
  shadow?: BoxShadow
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

/**
 * Name of a paint: the value of `data-paint`, which picks one block in styles/variants/.
 * The name is `{tone}-{emphasis}` (`base-ghost`, `blue-surface`).
 * The type allows every pair; the blocks that exist are the ones in styles/variants/, one file per tone.
 */
type PaintName = `${SurfaceTone}-${SurfaceEmphasis}`;

/** Join a resolved tone and emphasis into the `data-paint` value. */
function paintName(paint: {
  tone: SurfaceTone
  emphasis: SurfaceEmphasis
}): PaintName {
  return `${paint.tone}-${paint.emphasis}`;
}

export { paintName, resolvePreset, resolveSurfacePaint };
export type {
  OmitFromUnion,
  PaintName,
  Preset,
  ResolvedPaint,
  SurfaceAxes,
  SurfaceEmphasis,
  SurfacePaint,
  SurfaceTone,
  SurfaceVariant,
  SwatchTone,
};
