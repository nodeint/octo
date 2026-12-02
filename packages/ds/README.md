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
