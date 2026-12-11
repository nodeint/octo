
function Kbd({ className, ...props }: React.ComponentProps<'kbd'>): React.JSX.Element {
  return (
    <kbd
      data-kbd="root"
      className={className}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <kbd
      data-kbd="group"
      className={className}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
