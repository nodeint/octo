import type { ActionPaint, ActionVariant } from './control';

/** A menu item takes every action variant: it is painted as the action of that variant. */
type MenuItemVariant = ActionVariant

/** The paint of a menu item: an action variant, or any tone with any emphasis. Default `ghost`. */
type MenuItemPaint = ActionPaint

export type { MenuItemPaint, MenuItemVariant };
