/**
 * Paint: a tone (which colors) and an emphasis (how they are painted).
 * `variant` is a preset name for one approved pair. A caller passes `variant`, or `tone` with `emphasis`.
 * The CSS sets live in styles/variants/.
 */

// Action
type ActionTone = 'base' | 'primary' | 'destructive'
type ActionEmphasis = 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'ghost-muted'

type ButtonVariant =
  | 'default'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'muted'
  | 'destructive'
type ToggleVariant = 'ghost' | 'outline'
type ToggleEmphasis = 'ghost'

/** The only exposed tone and emphasis pairs. */
type ButtonAxes =
  | { tone: 'primary', emphasis: 'solid' }
  | { tone: 'base', emphasis: 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'ghost-muted' }
  | { tone: 'destructive', emphasis: 'solid-subtle' }

type ButtonPaint =
  | { variant?: ButtonVariant, tone?: never, emphasis?: never }
  | ({ variant?: never } & ButtonAxes)

type TogglePaint =
  | { variant?: ToggleVariant, emphasis?: never }
  | { variant?: never, emphasis: ToggleEmphasis }

interface LoosePaint {
  variant?: ButtonVariant
  tone?: ActionTone
  emphasis?: ActionEmphasis
}

const BUTTON_PRESETS: Record<ButtonVariant, Preset<ActionTone, ActionEmphasis>> = {
  default: { tone: 'primary', emphasis: 'solid' },
  secondary: { tone: 'base', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  ghost: { tone: 'base', emphasis: 'ghost' },
  muted: { tone: 'base', emphasis: 'ghost-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
};

/** Resolve a button preset or axis pair; `fallback` is the component's default preset. */
function resolveButtonPaint(
  paint: { variant?: ButtonVariant, tone?: ActionTone, emphasis?: ActionEmphasis },
  fallback: ButtonVariant,
): ResolvedPaint<ActionTone, ActionEmphasis> {
  return resolvePreset(BUTTON_PRESETS, paint, fallback);
}

/** Resolve a toggle preset or emphasis; tone is always base. */
function resolveTogglePaint(
  { variant, emphasis }: { variant?: ToggleVariant, emphasis?: ToggleEmphasis },
  fallback: ToggleVariant,
): ResolvedPaint<ActionTone, ActionEmphasis> {
  return { tone: 'base', emphasis: 'ghost', bordered: emphasis === undefined && (variant ?? fallback) === 'outline' };
}

/** Apply a forwarder's default preset unless the caller chose a preset or an axis pair. */
function withDefaultVariant<P extends { variant?: ButtonVariant, tone?: ActionTone }>(
  props: P,
  fallback: ButtonVariant,
): P {
  return props.tone === undefined ? { ...props, variant: props.variant ?? fallback } : props;
}

function hasAxes(paint: LoosePaint): paint is ButtonAxes & { variant?: undefined } {
  return paint.tone !== undefined && paint.emphasis !== undefined;
}

/** Narrow loose destructured paint props back to the exclusive preset-or-axes type. */
function toButtonPaint(paint: LoosePaint, fallback: ButtonVariant): ButtonPaint {
  return hasAxes(paint) ? paint : { variant: paint.variant ?? fallback };
}

/** Omit that keeps each member of a union, so the preset or axes choice survives. */
type OmitFromUnion<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

// Surface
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

const SURFACE_PRESETS: Record<SurfaceVariant, Preset<SurfaceTone, SurfaceEmphasis>> = {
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
  paint: { variant?: SurfaceVariant, tone?: SurfaceTone, emphasis?: SurfaceEmphasis },
  fallback: SurfaceVariant,
): ResolvedPaint<SurfaceTone, SurfaceEmphasis> {
  return resolvePreset(SURFACE_PRESETS, paint, fallback);
}

/** A preset: one approved tone and emphasis pair, and whether it draws its border. */
type Preset<T, E> = { tone: T, emphasis: E, bordered?: true }

interface ResolvedPaint<T = ActionTone | SurfaceTone, E = ActionEmphasis | SurfaceEmphasis> {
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

/**
 * Name of a paint: the value of `data-paint`, which picks one block in styles/variants/.
 * The name is `{tone}-{emphasis}` (`base-ghost`, `blue-surface`). `field` stands alone: it has one emphasis.
 * The type allows every pair; the blocks that exist are the ones in styles/variants/, one file per tone.
 */
type PaintName = 'field' | `${ActionTone | SurfaceTone}-${ActionEmphasis | SurfaceEmphasis | 'surface'}`;

/** The `data-paint` value of the field paint. */
const FIELD_PAINT: PaintName = 'field';

/** Join a resolved tone and emphasis into the `data-paint` value. */
function paintName(paint: {
  tone: ActionTone | SurfaceTone
  emphasis: ActionEmphasis | SurfaceEmphasis | 'surface'
}): PaintName {
  return `${paint.tone}-${paint.emphasis}`;
}

export {
  FIELD_PAINT,
  paintName,
  resolveButtonPaint,
  resolveSurfacePaint,
  resolveTogglePaint,
  toButtonPaint,
  withDefaultVariant,
};
export type {
  ActionEmphasis,
  ActionTone,
  ButtonPaint,
  ButtonVariant,
  OmitFromUnion,
  PaintName,
  SurfaceAxes,
  SurfaceEmphasis,
  SurfacePaint,
  SurfaceTone,
  SurfaceVariant,
  SwatchTone,
  ToggleEmphasis,
  TogglePaint,
  ToggleVariant,
};
