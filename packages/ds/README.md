# @workspace/ds

Design system: tokens, variants, recipes, appearance axes, and base styles.
Entry: `@workspace/ds/styles.css`. It declares the cascade layers; the consumer imports its component CSS into
`components`.

Folders: `theme/`, `layout/`, `variants/`, `recipes/`, `appearance/`, plus `global.css` (reset and page defaults), `typography.css`,
`components.css`, `utilities.css`.

## Appearance

`data-appearance-*` attributes on the root element change the look; `styles/appearance/` declares them.
`@workspace/ds/appearance` lists every axis and value for code: keep it in step with those stylesheets.
`ThemeProvider` owns the attributes in an app, stores the choice and applies it with `ThemeScript` before the first
paint.

## Color

Colors are [Radix Colors](https://www.radix-ui.com/colors): `theme/radix.css` imports each hue's 12-step light and
dark ladders. Role files (`theme/base.css`, `primary.css`, `status.css`) alias a ladder; `variants/tone.css` reads
the role's steps.

- Contrast follows APCA, the standard Radix designs its steps for, not WCAG 2 ratios.
  Measured on step 2, step 11 is at least Lc 60 and step 12 at least Lc 84.
- A solid fill (step 9) takes white text, or dark text on `sky`, `mint`, `lime`, `yellow` and `amber`.
  Every `primary` hue reaches at least Lc 60 there.
- A WCAG 2 check reports some of these pairs below 4.5:1: white text on step 9 of `teal`, the default primary, is
  3.07:1.
  Judge them by Lc.
- Radix ships no contrast color, so `--<role>-contrast` is declared per hue in `appearance/primary.css` and
  `variants/tone.css`.

### Chart palette

`theme/chart.css` declares `--chart-1` to `--chart-5` for the series of a chart: blue, orange, teal, violet and crimson.
Use them in this order, so adjacent series stay apart for color-blind readers and every color keeps 3:1 contrast
against the page, card and elevated surfaces in light and dark. The hues are fixed: they follow light and dark mode but
not `data-appearance-primary`. The palette has five colors and does not repeat; group the rest as "Other" or split the
chart.

## Glass

The translucent fill is the `material` axis, separate from tone and emphasis. `styles/glass.css` declares the tokens of
its two translucent levels, `frost` and `glass`; `styles/appearance/glass.css` steps the `glass` level through
`data-appearance-glass`; `styles/theme/material.css` paints `data-material` on any tone and emphasis.

- `variant="glass"` is the standard look: `surface` emphasis, `material="glass"`, base tone, edge, and floating shadow.
- `material="frost"` is a lighter, less blurred fill for a control; `material="solid"` (the default) is opaque.
- To tint a material, pass `tone` with `emphasis`; `material` beside `variant` overrides the preset's material.
- Use `glass` on a floating surface, not on a panel at rest, and do not nest one in another.
- An ancestor with `opacity` below 1 stops the blur, so a popup around a glass panel does not fade (`recipes/popup.css`
  selects `data-material='glass'`).
- Write `-webkit-backdrop-filter` before `backdrop-filter`: the build keeps only the last one when the value is a `var()`.

## Ring

The focus and invalid ring has two layers: an `outline` stroke and a `box-shadow` halo. `styles/state.css` declares its
tokens, `styles/appearance/ring.css` the four axes that rebind them.

| Attribute | Omitted | Values |
| :--- | :--- | :--- |
| `data-appearance-ring-outline` | 1px | `thick` |
| `data-appearance-ring-halo` | 3px | `none`, `thin`, `wide` |
| `data-appearance-ring-offset` | on the edge | `gap` |
| `data-appearance-ring-color` | primary | `neutral` |

- A component draws `--state-focus-outline`, `--ring-outline-offset` and `--state-focus-shadow`; a container that clips
  leaves `--ring-extent` of room.
- Override a `--ring-*` token on `:root` outside any `@layer` for a value the axes do not offer.
- With `ring-halo="none"` and no `gap`:
  - Focus on a solid primary control or a checked box is barely visible.
  - A focused invalid field looks the same as an unfocused one.

## Styling hooks

Component CSS selects a part of a component by a `data-<component>` attribute, never by a class or `data-slot`.

- A component sets `data-<component>="<part>"` on each element it renders, with `root` for the outermost one:
  `data-list="root"`, `data-list="item"`. `<component>` is the component's kebab-case name.
- A selector names the part with its value: `[data-list='item']`, never the bare `[data-list]`.
- A component that renders another component's part carries both attributes, for example
  `data-list="item" data-dropdown-menu="item"`. Each stylesheet selects its own attribute, so merged props
  (`render`, spread props) cannot replace the hook another stylesheet needs. `data-slot` held one value, so they could.
- A migrated selector keeps the specificity of the class it replaces: a modifier attribute that was a second class
  goes in `:where()`, as in `[data-modal='content']:where([data-modal-placement='centered'])`.
- State and variants stay in their own attributes (`data-disabled`, `data-highlighted`, `data-orientation`).
- Three things stay classes: the override classes in `utilities.css`, the `.dark` theme switch, and the `className`
  prop, which a consumer uses for its own layout. A component does not select its own `className`.

`pnpm lint:css` enforces this with `octo/data-hook-selector` in component, recipe and `global.css` files.
