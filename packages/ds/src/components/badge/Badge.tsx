import type { ActionEmphasis, ActionTone } from '../../lib/control';
import { type Preset, resolvePreset } from '../../lib/paint';
import { Control } from '../control';

type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'plain'
  | 'subtle'
  | 'success'
  | 'warning'
  | 'info';

/** The tone and emphasis pairs a badge paints; each is one an `Control.Box` paints. */
const BADGE_PRESETS: Record<BadgeVariant, Preset<ActionTone, ActionEmphasis>> = {
  primary: { tone: 'primary', emphasis: 'control-solid' },
  secondary: { tone: 'base', emphasis: 'control-soft' },
  destructive: { tone: 'destructive', emphasis: 'control-soft' },
  outline: { tone: 'base', emphasis: 'control-ghost', bordered: true },
  plain: { tone: 'base', emphasis: 'control-ghost' },
  subtle: { tone: 'base', emphasis: 'control-subtle' },
  success: { tone: 'success', emphasis: 'control-soft' },
  warning: { tone: 'warning', emphasis: 'control-soft' },
  info: { tone: 'info', emphasis: 'control-soft' },
};

type BadgePaint =
  | { variant?: BadgeVariant, tone?: ActionTone, emphasis?: ActionEmphasis }
  | ({ variant?: BadgeVariant } & { tone: ActionTone, emphasis: ActionEmphasis });

/** Control-h steps only: xs → control-xs · sm → control-sm · md → control-md · lg → control-lg. */
type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Every `Control.Box` prop, typed for a `span`, except the paint and the size, which the badge takes with its own
 * names. `bordered` keeps the `Control.Box` type: a boolean or one side.
 */
type BadgeProps = Omit<Control.Box.Props<'span'>, 'variant' | 'tone' | 'emphasis' | 'size'>
  & BadgePaint
  & {
    /** Default `sm` (compact status chrome). Use `md` to align with control-md rows. */
    size?: BadgeSize;
  };

function Badge({
  variant,
  tone,
  emphasis,
  size = 'xs',
  bordered,
  render,
  ...props
}: Badge.Props): React.JSX.Element {
  const paint = resolvePreset(BADGE_PRESETS, { variant, tone, emphasis }, 'outline');
  return (
    <Control.Box<'span'>
      overflow="hidden"
      {...props}
      render={render ?? <span />}
      data-badge="root"
      data-slot="badge"
      size={size}
      tone={paint.tone}
      emphasis={paint.emphasis}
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
