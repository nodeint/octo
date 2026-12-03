/**
 * Closed named color swatches — must match `styles/theme/radix.css`
 * (4 slots per hue: solid · solid-fg · subtle · subtle-fg).
 *
 * Grow explicitly: add hue in radix.css and variants/tone.css + here in the same PR.
 * Consumers store {@link ColorName} ids only — no raw hex in product data.
 */

export const COLOR_NAMES = [
    'tomato',
    'red',
    'ruby',
    'crimson',
    'pink',
    'plum',
    'purple',
    'violet',
    'iris',
    'indigo',
    'blue',
    'cyan',
    'teal',
    'jade',
    'green',
    'grass',
    'bronze',
    'gold',
    'brown',
    'orange',
    'amber',
    'yellow',
    'lime',
    'mint',
    'sky',
    'gray',
    'mauve',
    'slate',
    'sage',
    'olive',
    'sand',
] as const;

/** Named swatch id (Radix Colors hue, incl. the app teal brand). */
export type ColorName = (typeof COLOR_NAMES)[number];
