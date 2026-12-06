import type { PaintName } from './paint';

/** A menu item is plain (`ghost`) or marks an action that removes something (`destructive`). */
type MenuItemVariant = 'ghost' | 'destructive'

const MENU_ITEM_PAINT: Record<MenuItemVariant, PaintName> = {
  ghost: 'base-ghost',
  destructive: 'destructive-ghost',
};

/** The `data-paint` value of a menu item. */
function menuItemPaint(variant: MenuItemVariant): PaintName {
  return MENU_ITEM_PAINT[variant];
}

export { menuItemPaint };
export type { MenuItemVariant };
