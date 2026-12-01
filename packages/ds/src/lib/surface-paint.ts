/**
 * Paint of a static surface (badge): a tone (which colors) and an emphasis (how they are painted).
 * `variant` is a preset name for one approved pair. A caller passes `variant`, or `tone` with `emphasis`.
 * The CSS sets live in styles/variants/.
 */
type SwatchTone =
  | 'orange'
  | 'yellow'
  | 'lime'
  | 'emerald'
  | 'cyan'
  | 'blue'
  | 'indigo'
  | 'violet'
  | 'purple'
  | 'fuchsia'
  | 'pink'
  | 'rose'
  | 'slate'
  | 'gray'
  | 'neutral'
  | 'zinc'
  | 'stone'
  | 'mauve'
  | 'olive'
  | 'mist'
  | 'taupe'
type SurfaceTone = 'base' | 'primary' | 'destructive' | 'success' | 'warning' | 'info' | SwatchTone
type SurfaceEmphasis = 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'ghost-muted'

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

/** The exposed tone and emphasis pairs: every emphasis takes every tone. */
type SurfaceAxes = { tone: SurfaceTone, emphasis: SurfaceEmphasis }

type SurfacePaint =
  | { variant?: SurfaceVariant, tone?: never, emphasis?: never }
  | ({ variant?: never } & SurfaceAxes)

interface ResolvedSurfacePaint {
  tone: SurfaceTone
  emphasis: SurfaceEmphasis
  /** Whether the preset draws its border; the paint always carries the border color. */
  bordered: boolean
}

const SURFACE_PRESETS: Record<SurfaceVariant, SurfaceAxes & { bordered?: true }> = {
  primary: { tone: 'primary', emphasis: 'solid' },
  secondary: { tone: 'base', emphasis: 'solid-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  plain: { tone: 'base', emphasis: 'ghost' },
  subtle: { tone: 'base', emphasis: 'ghost-subtle' },
  success: { tone: 'success', emphasis: 'solid-subtle' },
  warning: { tone: 'warning', emphasis: 'solid-subtle' },
  info: { tone: 'info', emphasis: 'solid-subtle' },
};

/** Resolve a surface preset or axis pair; `fallback` is the component's default preset. */
function resolveSurfacePaint(
  { variant, tone, emphasis }: { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis },
  fallback: SurfaceVariant,
): ResolvedSurfacePaint {
  if (tone !== undefined && emphasis !== undefined) {
    return { tone, emphasis, bordered: false };
  }
  const preset = SURFACE_PRESETS[variant ?? fallback];
  return { ...preset, bordered: preset.bordered === true };
}

export { resolveSurfacePaint };
export type {
  SurfaceAxes,
  SurfaceEmphasis,
  SurfacePaint,
  SurfaceTone,
  SurfaceVariant,
  SwatchTone,
};
