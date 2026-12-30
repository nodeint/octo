import { Control } from '../control';
import { Stack } from '../stack';

function Root(props: Root.Props): React.JSX.Element {
  return <Control.Box<'kbd'> render={<kbd />} data-kbd="root" size="sm" variant='base' {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Kbd.Root.Props`
namespace Root {
  /** Every `Control.Box` prop, typed for a `kbd` element. */
  export type Props = Control.Box.Props<'kbd'>;
}

/** Wraps several key caps that make one shortcut. */
function Group({ className, ...props }: Group.Props): React.JSX.Element {
  return (
    <Stack<'kbd'>
      render={<kbd />}
      data-kbd="group"
      orientation="horizontal"
      gap="xxs"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Kbd.Group.Props`
namespace Group {
  export type Props = React.ComponentProps<'kbd'>;
}

export { Group, Root };
