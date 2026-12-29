import type { ActionEmphasis, ActionTone } from '../../lib/action';
import { type Material, type Preset, resolvePreset } from '../../lib/paint';
import { Action } from '../action';

type BadgeVariant =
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
  | 'glass';

/** The tone and emphasis pairs a badge paints; each is one an `Action.Box` paints. */
const BADGE_PRESETS: Record<BadgeVariant, Preset<ActionTone, ActionEmphasis>> = {
  primary: { tone: 'primary', emphasis: 'solid' },
  contrast: { tone: 'base', emphasis: 'contrast' },
  secondary: { tone: 'base', emphasis: 'solid-subtle' },
  destructive: { tone: 'destructive', emphasis: 'solid-subtle' },
  outline: { tone: 'base', emphasis: 'ghost', bordered: true },
  plain: { tone: 'base', emphasis: 'ghost' },
  subtle: { tone: 'base', emphasis: 'ghost-subtle' },
  success: { tone: 'success', emphasis: 'solid-subtle' },
  warning: { tone: 'warning', emphasis: 'solid-subtle' },
  info: { tone: 'info', emphasis: 'solid-subtle' },
  glass: { tone: 'base', emphasis: 'surface', material: 'glass', bordered: true },
};

type BadgePaint =
  | { variant?: BadgeVariant, tone?: ActionTone, emphasis?: ActionEmphasis, material?: Material }
  | ({ variant?: BadgeVariant, material?: Material } & { tone: ActionTone, emphasis: ActionEmphasis });

/** Control-h steps only: xs → control-xs · sm → control-sm · md → control-md · lg → control-lg. */
type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Every `Action.Box` prop, typed for a `span`, except the paint and the size, which the badge takes with its own
 * names. `bordered` keeps the `Action.Box` type: a boolean or one side.
 */
type BadgeProps = Omit<Action.Box.Props<'span'>, 'variant' | 'tone' | 'emphasis' | 'material' | 'size'>
  & BadgePaint
  & {
    /** Default `sm` (compact status chrome). Use `md` to align with control-md rows. */
    size?: BadgeSize;
  };

function Badge({
  variant,
  tone,
  emphasis,
  material,
  size = 'xs',
  bordered,
  render,
  ...props
}: Badge.Props): React.JSX.Element {
  const paint = resolvePreset(BADGE_PRESETS, { variant, tone, emphasis, material }, 'outline');
  return (
    <Action.Box<'span'>
      radius="pill"
      overflow="hidden"
      {...props}
      render={render ?? <span />}
      data-badge="root"
      data-slot="badge"
      size={size}
      tone={paint.tone}
      emphasis={paint.emphasis}
      material={paint.material}
      bordered={bordered ?? paint.bordered}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Badge.Props` and the value types
namespace Badge {
  export type Props = BadgeProps;
  export type Size = BadgeSize;
  export type Variant = BadgeVariant;
}

export { Badge };
