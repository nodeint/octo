function Root({ className, ...props }: Root.Props): React.JSX.Element {
  return (
    <kbd
      data-kbd="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Kbd.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'kbd'>;
}

/** Wraps several key caps that make one shortcut. */
function Group({ className, ...props }: Group.Props): React.JSX.Element {
  return (
    <kbd
      data-kbd="group"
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
