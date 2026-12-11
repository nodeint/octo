import { Switch as SwitchPrimitive } from '@base-ui/react/switch';


type SwitchSize = 'md' | 'sm'

type SwitchProps = SwitchPrimitive.Root.Props & {
  size?: SwitchSize
}

function Switch({
  className,
  size = 'md',
  ...props
}: SwitchProps): React.JSX.Element {
  return (
    <SwitchPrimitive.Root
      {...props}
      data-slot="switch"
      data-switch="root"
      data-size={size}
      data-choice-control="root"
      className={className}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        data-switch="thumb"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
export type { SwitchProps, SwitchSize };
