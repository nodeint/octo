# @workspace/ds

Design system: tokens, variants, recipes, appearance axes, and base styles. It has no dependency on `@workspace/ui`.
Entry: `@workspace/ds/styles.css`. It declares the cascade layers; the consumer imports its component CSS into `components`.

Folders: `theme/`, `layout/`, `variants/`, `recipes/`, `appearance/`, plus `reset.css`, `base.css`, `typography.css`, `components.css`, `utilities.css`.
The Recipes and paint-variant rules are still documented in `packages/ui/README.md` and have not been moved yet.

## Color

Colors are [Radix Colors](https://www.radix-ui.com/colors): `theme/radix.css` imports each hue's 12-step light and
dark ladders. Role files (`theme/base.css`, `primary.css`, `status.css`) alias a ladder; `variants/tone.css` reads
the role's steps.

- Contrast follows APCA, the standard Radix designs its steps for, not WCAG 2 ratios.
  Measured on step 2, step 11 is at least Lc 60 and step 12 at least Lc 84.
- A solid fill (step 9) takes white text, or dark text on `sky`, `mint`, `lime`, `yellow` and `amber`.
  Every `primary` hue reaches at least Lc 60 there.
- A WCAG 2 check reports some of these pairs below 4.5:1: white text on step 9 of `teal`, the default primary, is 3.07:1.
  Judge them by Lc.
- Radix ships no contrast color, so `--<role>-contrast` is declared per hue in `appearance/primary.css` and
  `variants/tone.css`.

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

`pnpm lint:css` enforces this with `octo/data-hook-selector` in component, recipe and `base.css` files.
The files in `scripts/lint/stylelint/data-hook-baseline.mjs` have not migrated yet, among them every file in
`styles/recipes/`, which still opt in by class.
Remove a file from the baseline in the change that migrates it; do not add one.
