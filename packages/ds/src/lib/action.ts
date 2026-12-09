/**
 * Paint of an action control (Action, Button, toggle, toolbar button, menu trigger): a tone and an emphasis, or a
 * preset name for one approved pair. The mechanism that resolves a preset is in paint.ts.
 */
import { type Preset, type ResolvedPaint, resolvePreset } from './paint';

type ActionTone = 'base' | 'primary' | 'destructive'
type ActionEmphasis = 'solid' | 'solid-subtle' | 'ghost' | 'ghost-subtle'

type ActionVariant =
  | 'default'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'muted'
  | 'destructive'
type ToggleVariant = 'ghost' | 'outline'
type ToggleEmphasis = 'ghost'

/** The only exposed tone and emphasis pairs. */
type ActionAxes =
  | { tone: 'primary', emphasis: 'solid' }
  | { tone: 'base', emphasis: 'solid-subtle' | 'ghost' | 'ghost-subtle' }
  | { tone: 'destructive', emphasis: 'solid-subtle' }

type ActionPaint =
  | { variant?: ActionVariant, tone?: never, emphasis?: never }
  | ({ variant?: never } & ActionAxes)

type TogglePaint =
  | { variant?: ToggleVariant, emphasis?: never }
  | { variant?: never, emphasis: ToggleEmphasis }

const ACTION_PRESETS: Record<ActionVariant, Preset<ActionTone, ActionEmphasis>> = {
  default: { tone: 'primary', emphasis: 'solid' },
  secondary: { tone: 'base', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  ghost: { tone: 'base', emphasis: 'ghost' },
  muted: { tone: 'base', emphasis: 'ghost-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
};

/** Resolve an action preset or axis pair; `fallback` is the component's default preset. */
function resolveActionPaint(
  paint: { variant?: ActionVariant, tone?: ActionTone, emphasis?: ActionEmphasis },
  fallback: ActionVariant,
): ResolvedPaint<ActionTone, ActionEmphasis> {
  return resolvePreset(ACTION_PRESETS, paint, fallback);
}

/** Resolve a toggle preset or emphasis; tone is always base. */
function resolveTogglePaint(
  { variant, emphasis }: { variant?: ToggleVariant, emphasis?: ToggleEmphasis },
  fallback: ToggleVariant,
): ResolvedPaint<ActionTone, ActionEmphasis> {
  return { tone: 'base', emphasis: 'ghost', bordered: emphasis === undefined && (variant ?? fallback) === 'outline' };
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
  resolveTogglePaint,
  withDefaultVariant,
};
export type {
  ActionAxes,
  ActionEmphasis,
  ActionPaint,
  ActionTone,
  ActionVariant,
  ToggleEmphasis,
  TogglePaint,
  ToggleVariant,
};
