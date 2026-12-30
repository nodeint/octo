import { OTPField as OtpFieldPrimitive } from '@base-ui/react/otp-field';
import { useRender } from '@base-ui/react/use-render';

import { fieldControlProps } from '../../lib/field';

type OtpFieldSize = 'xs' | 'sm' | 'md' | 'lg';

function Root({ size = 'md', className, ...props }: Root.Props): React.JSX.Element {
  return <OtpFieldPrimitive.Root {...props} data-otp-field="root" data-field-size={size} className={className} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `OtpField.Root.Props`
namespace Root {
  export type Props = OtpFieldPrimitive.Root.Props & {
    /** The side of each slot: the field height of this size. Default `md`. */
    size?: OtpFieldSize;
  };
  export type State = OtpFieldPrimitive.Root.State;
  export type ChangeEventDetails = OtpFieldPrimitive.Root.ChangeEventDetails;
  export type InvalidEventDetails = OtpFieldPrimitive.Root.InvalidEventDetails;
  export type CompleteEventDetails = OtpFieldPrimitive.Root.CompleteEventDetails;
}

type SlotRender = NonNullable<OtpFieldPrimitive.Input.Props['render']>;
type SlotRenderFunction = Extract<SlotRender, (...args: never[]) => unknown>;
type SlotRenderProps = Parameters<SlotRenderFunction>[0];

/**
 * Renders a slot from an element `render`. A component, so its identity is stable and the slot never remounts.
 * `useRender` merges the element's own ref with Base UI's, which register the slot and move focus.
 */
function SlotElement({ render, slotProps }: {
  render: React.ReactElement;
  slotProps: SlotRenderProps;
}): React.JSX.Element {
  const { ref, ...props } = slotProps as SlotRenderProps & { ref?: React.Ref<HTMLInputElement> };
  return useRender({ render, ref, props });
}

function Input({ render, ...props }: Input.Props): React.JSX.Element {
  const hasOwnName = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined;

  // Base UI knows the slot index only inside, so the name is set from its render callback.
  const renderSlot: SlotRenderFunction = (slotProps, state) => {
    const named: SlotRenderProps = hasOwnName || state.index === 0
      ? slotProps
      : {
        ...slotProps,
        'aria-label': `Character ${state.index + 1} of ${state.length}`,
        // Wins over `aria-label` in the name, and holds only the field label here, not a consumer value.
        'aria-labelledby': undefined,
      };
    if (typeof render === 'function') {
      return render(named, state);
    }
    if (render) {
      return <SlotElement render={render} slotProps={named} />;
    }
    return <input {...named} />;
  };

  return (
    <OtpFieldPrimitive.Input
      {...props}
      data-otp-field="input"
      {...fieldControlProps()}
      render={renderSlot}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `OtpField.Input.Props`
namespace Input {
  export type Props = OtpFieldPrimitive.Input.Props;
}

function Group({ render, ...props }: Group.Props): React.JSX.Element {
  return useRender({
    render,
    defaultTagName: 'div',
    props: { ...props, 'data-otp-field': 'group' },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `OtpField.Group.Props`
namespace Group {
  export type Props = useRender.ComponentProps<'div'>;
}

function Separator({ render, ...props }: Separator.Props): React.JSX.Element {
  return useRender({
    render,
    defaultTagName: 'div',
    props: { role: 'separator', ...props, 'data-otp-field': 'separator' },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `OtpField.Separator.Props`
namespace Separator {
  export type Props = useRender.ComponentProps<'div'>;
}

export { Group, Input, Root, Separator };
