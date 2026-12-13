import { Switch as SwitchPrimitive } from '@base-ui/react/switch';

type Size = 'md' | 'sm';

function Root({
  children = <Thumb />,
  className,
  render,
  size = 'md',
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <SwitchPrimitive.Root
      {...props}
      data-switch="root"
      data-size={size}
      data-choice-control="root"
      className={className}
      render={render ?? <span />}
    >
      {children}
    </SwitchPrimitive.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Switch.Root.Props`
namespace Root {
  export type Props = SwitchPrimitive.Root.Props & {
    size?: Size;
  };
}

function Thumb({ className, render, ...props }: Thumb.Props): React.JSX.Element {
  return (
    <SwitchPrimitive.Thumb
      data-switch="thumb"
      className={className}
      render={render ?? <span />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Switch.Thumb.Props`
namespace Thumb {
  export type Props = SwitchPrimitive.Thumb.Props;
}

export type { Size };
export { Root, Thumb };
