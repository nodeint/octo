/**
 * Paint of a control: the presets and the tone and emphasis pairs that Control.Action, Control.Box, Control.Field and
 * the components built on them accept. Action controls (Action, Button, toggle, toolbar button, menu trigger) take a
 * tone and an emphasis, or a preset name for one approved pair. The mechanism that resolves a preset is in paint.ts.
 */
import { type Preset, type ResolvedPaint, resolvePreset, type SurfaceTone } from './paint';

/**
 * The paint of a control (Control.Action, Control.Box, Control.Field and the components built on them): a preset, or a
 * tone and an emphasis. `field` is the paint of a text field, the default of Control.Field.
 */
type ControlVariant = 'primary' | 'outline' | 'base' | 'ghost' | 'subtle' | 'destructive' | 'glass' | 'field';
type ControlEmphasis = 'solid' | 'solid-subtle' | 'surface' | 'glass' | 'ghost' | 'ghost-subtle' | 'field';
type ControlPaint = { variant?: ControlVariant, tone?: SurfaceTone, emphasis?: ControlEmphasis };

const CONTROL_PRESETS: Record<ControlVariant, Preset<SurfaceTone, ControlEmphasis>> = {
  primary: { tone: 'primary', emphasis: 'solid' },
  base: { tone: 'base', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  ghost: { tone: 'base', emphasis: 'ghost' },
  subtle: { tone: 'base', emphasis: 'ghost-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
  glass: { tone: 'base', emphasis: 'glass', bordered: true, shadow: 'floating' },
  field: { tone: 'base', emphasis: 'field', bordered: true },
};

/** Resolve a control preset or tone and emphasis pair; `fallback` is the component's default preset. */
function resolveControlPaint(
  paint: ControlPaint,
  fallback: ControlVariant,
): ResolvedPaint<SurfaceTone, ControlEmphasis> {
  return resolvePreset(CONTROL_PRESETS, paint, fallback);
}

/** Every tone an action can be painted with; the curated components narrow it (see `ActionAxes`). */
type ActionTone = SurfaceTone
type ActionEmphasis = Exclude<ControlEmphasis, 'field'>

type ActionVariant = Exclude<ControlVariant, 'field'>
type ToggleEmphasis = 'ghost'

/** The tone and emphasis pairs that `Button` and the controls built on it expose. */
type ActionAxes =
  | { tone: 'primary', emphasis: 'solid' }
  | { tone: 'base', emphasis: 'solid-subtle' | 'surface' | 'ghost' | 'ghost-subtle' }
  | { tone: 'destructive', emphasis: 'solid-subtle' | 'ghost' }

/** What `Action` accepts: a preset, or any tone with any emphasis. */
type ActionPaint = { variant?: ActionVariant, tone?: ActionTone, emphasis?: ActionEmphasis }

/** What `Button` and the controls built on it accept: a preset, or one of the approved pairs. */
type ApprovedActionPaint =
  | { variant?: ActionVariant, tone?: never, emphasis?: never }
  | ({ variant?: never } & ActionAxes)

type TogglePaint =
  | { variant?: ActionVariant, emphasis?: never }
  | { variant?: never, emphasis: ToggleEmphasis }

/** Apply a forwarder's default preset unless the caller chose a preset or an axis pair. */
function withDefaultVariant<P extends { variant?: ActionVariant, tone?: ActionTone }>(
  props: P,
  fallback: ActionVariant,
): P {
  return props.tone === undefined ? { ...props, variant: props.variant ?? fallback } : props;
}

export {
  resolveControlPaint,
  withDefaultVariant,
};
export type {
  ActionAxes,
  ActionEmphasis,
  ActionPaint,
  ActionTone,
  ActionVariant,
  ApprovedActionPaint,
  ControlEmphasis,
  ControlPaint,
  ControlVariant,
  ToggleEmphasis,
  TogglePaint,
};
