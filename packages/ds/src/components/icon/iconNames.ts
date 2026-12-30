/**
 * Core product icon catalog — kebab-case ids (Lucide-equivalent).
 * Grow it per PR: add the id here, then add it to every icon pack the design system ships
 * (their type requires all ids).
 * Consumers pass **names only**; glyphs come from the `Icon.Pack` given to `Icon.Provider`.
 * An app adds its own names through {@link IconRegistry}.
 */
export const ICON_NAMES = [
    'arrow-down',
    'arrow-up',
    'calendar',
    'check',
    'chevron-down',
    'chevron-left',
    'chevron-right',
    'chevron-up',
    'chevrons-left',
    'chevrons-right',
    'chevrons-up-down',
    'circle-check',
    'eye-off',
    'info',
    'laptop',
    'minus',
    'moon',
    'more-horizontal',
    'octagon-x',
    'panel-left',
    'rotate-ccw',
    'sun',
    'triangle-alert',
    'x',
] as const;

/** A name every pack of the design system draws. */
export type CoreIconName = (typeof ICON_NAMES)[number];

/**
 * Every name `Icon` accepts: the core catalog, plus the names an app adds by merging into this interface.
 * Merge them in with a module augmentation, then give their glyphs to `Icon.Provider` through `extra`:
 *
 * ```ts
 * declare module '@workspace/ds/icon/names' {
 *   interface IconRegistry { invoice: true }
 * }
 * ```
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- apps extend it by declaration merging
export interface IconRegistry extends Record<CoreIconName, true> {}

/** Every name `Icon` accepts: the core catalog plus the names an app registered. */
export type IconName = keyof IconRegistry;
