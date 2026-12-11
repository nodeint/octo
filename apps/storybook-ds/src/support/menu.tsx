import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';

type DropdownMenuSurfaceProps =
  Pick<DropdownMenu.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>
  & {
    children: React.ReactNode
    width?: DropdownMenu.Content.Props['width']
    dir?: 'ltr' | 'rtl'
  };

export function DropdownMenuSurface(
  { children, width, dir, ...positioner }: DropdownMenuSurfaceProps,
): React.JSX.Element {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Positioner {...positioner}>
        <DropdownMenu.Popup dir={dir}>
          <DropdownMenu.Content width={width}>{children}</DropdownMenu.Content>
        </DropdownMenu.Popup>
      </DropdownMenu.Positioner>
    </DropdownMenu.Portal>
  );
}

/** The leading glyph of a menu row. */
export function MenuItemIcon({ name }: { name: Icon.Props['name'] }): React.JSX.Element {
  return (
    <List.ItemAddon align="start">
      <Icon name={name} />
    </List.ItemAddon>
  );
}
