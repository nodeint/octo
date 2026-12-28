import { Action } from '../action';
import { Stack } from '../stack';

function Root(props: Root.Props): React.JSX.Element {
  return <Action.Box<'kbd'> render={<kbd />} data-kbd="root" size="sm" variant='secondary' {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Kbd.Root.Props`
namespace Root {
  /** Every `Action.Box` prop, typed for a `kbd` element. */
  export type Props = Action.Box.Props<'kbd'>;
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
