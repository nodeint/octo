/**
 * Paint of an action control (Action, Button, toggle, toolbar button, menu trigger): a tone and an emphasis, or a
 * preset name for one approved pair. The mechanism that resolves a preset is in paint.ts.
 */
import { type Preset, type ResolvedPaint, resolvePreset, type SurfaceTone } from './paint';

/** Every tone an action can be painted with; the curated components narrow it (see `ActionAxes`). */
type ActionTone = SurfaceTone
type ActionEmphasis = 'contrast' | 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle'

type ActionVariant =
  | 'default'
  | 'contrast'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'subtle'
  | 'destructive'
  | 'destructive-ghost'
type ToggleVariant = 'ghost' | 'outline'
type ToggleEmphasis = 'ghost'

/** The tone and emphasis pairs that `Button` and the controls built on it expose. */
type ActionAxes =
  | { tone: 'primary', emphasis: 'solid' }
  | { tone: 'base', emphasis: 'solid-subtle' | 'ghost' | 'ghost-subtle' | 'contrast' }
  | { tone: 'destructive', emphasis: 'solid-subtle' }

/** What `Action` accepts: a preset, or any tone with any emphasis. */
type ActionPaint =
  | { variant?: ActionVariant, tone?: never, emphasis?: never }
  | { variant?: never, tone: ActionTone, emphasis: ActionEmphasis }

/** What `Button` and the controls built on it accept: a preset, or one of the approved pairs. */
type ApprovedActionPaint =
  | { variant?: ActionVariant, tone?: never, emphasis?: never }
  | ({ variant?: never } & ActionAxes)

type TogglePaint =
  | { variant?: ToggleVariant, emphasis?: never }
  | { variant?: never, emphasis: ToggleEmphasis }

const ACTION_PRESETS: Record<ActionVariant, Preset<ActionTone, ActionEmphasis>> = {
  default: { tone: 'primary', emphasis: 'solid' },
  contrast: { tone: 'base', emphasis: 'contrast' },
  secondary: { tone: 'base', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  ghost: { tone: 'base', emphasis: 'ghost' },
  subtle: { tone: 'base', emphasis: 'ghost-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
  'destructive-ghost': { tone: 'destructive', emphasis: 'ghost' },
};

/** Resolve an action preset or axis pair; `fallback` is the component's default preset. */
function resolveActionPaint(
  paint: { variant?: ActionVariant, tone?: ActionTone, emphasis?: ActionEmphasis },
  fallback: ActionVariant,
): ResolvedPaint<ActionTone, ActionEmphasis> {
  return resolvePreset(ACTION_PRESETS, paint, fallback);
}

/** The action variant of a toggle: `outline` draws its border, everything else is `ghost`. */
function resolveToggleVariant(
  { variant, emphasis }: { variant?: ToggleVariant, emphasis?: ToggleEmphasis },
  fallback: ToggleVariant,
): ActionVariant {
  return emphasis === undefined && (variant ?? fallback) === 'outline' ? 'outline' : 'ghost';
}

/** Apply a forwarder's default preset unless the caller chose a preset or an axis pair. */
function withDefaultVariant<P extends { variant?: ActionVariant, tone?: ActionTone }>(
  props: P,
  fallback: ActionVariant,
): P {
  return props.tone === undefined ? { ...props, variant: props.variant ?? fallback } : props;
}

export {
  resolveActionPaint,
  resolveToggleVariant,
  withDefaultVariant,
};
export type {
  ActionAxes,
  ActionEmphasis,
  ActionPaint,
  ActionTone,
  ActionVariant,
  ApprovedActionPaint,
  ToggleEmphasis,
  TogglePaint,
  ToggleVariant,
};
