
function Label({ className, ...props }: React.ComponentProps<'label'>): React.JSX.Element {
  return (
    <label
      data-label="root"
      className={className}
      {...props}
    />
  );
}

export { Label };
