import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { paintName, type SwatchTone } from '@workspace/ds';

import { cn } from '../../../lib/utils';

type AlertVariant = 'default' | 'info' | 'success' | 'warning' | 'destructive'

/** Urgent states interrupt a screen reader; the rest wait their turn. */
const ALERT_ROLE: Record<AlertVariant, 'alert' | 'status'> = {
  default: 'alert',
  info: 'status',
  success: 'status',
  warning: 'alert',
  destructive: 'alert',
};

const ALERT_TONE = {
  default: 'base',
  info: 'info',
  success: 'success',
  warning: 'warning',
  destructive: 'destructive',
} as const satisfies Record<AlertVariant, string>;

type AlertProps = useRender.ComponentProps<'div'> & {
  variant?: AlertVariant
  /** A swatch hue for a custom callout; replaces the tone the variant implies. */
  tone?: SwatchTone
}

function Alert({
  className,
  variant = 'default',
  tone,
  render,
  ...props
}: AlertProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        role: ALERT_ROLE[variant],
        className: cn('list-item alert', className),
      },
      props
    ),
    render,
    state: {
      slot: 'alert',
      'list-item-type': 'content',
      'list-item-size': 'md',
      variant,
      paint: paintName({ tone: tone ?? ALERT_TONE[variant], emphasis: 'surface' }),
    },
  });
}

function createAlertPart(slot: string, recipe?: string): (props: useRender.ComponentProps<'div'>) => React.JSX.Element {
  return function AlertPart({ className, render, ...props }) {
    return useRender({
      defaultTagName: 'div',
      props: mergeProps<'div'>({ className: cn(recipe, slot) }, { className }, props),
      render,
      state: { slot },
    });
  };
}

const AlertContent = createAlertPart('alert-content', 'list-item-content');
const AlertTitle = createAlertPart('alert-title', 'list-item-title');
const AlertDescription = createAlertPart('alert-description', 'list-item-description');
const AlertAction = createAlertPart('alert-action', 'list-item-actions');

export { Alert, AlertAction, AlertContent, AlertDescription, AlertTitle };
export type { AlertProps, AlertVariant };
