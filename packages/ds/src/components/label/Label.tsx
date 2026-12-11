
function Label({ className, ...props }: Label.Props): React.JSX.Element {
  return (
    <label
      data-label="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Label.Props`
namespace Label {
  export type Props = React.ComponentProps<'label'>;
}

export { Label };
