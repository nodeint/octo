import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';

type RowMenuProps = Readonly<{
  label: string
  /** The `DropdownMenu.Item`s of the menu. */
  children: React.ReactNode
}>;

/** The `⋯` menu at the end of a value. */
export function RowMenu({ label, children }: RowMenuProps): React.JSX.Element {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger variant="subtle" shape="icon" aria-label={label}>
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content width="md">{children}</DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
