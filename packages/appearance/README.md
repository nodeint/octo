# @workspace/appearance

Appearance panel: the sidebar where a user picks the design system's appearance axes (color, type, shape, effects,
focus ring). Private; apps consume it from source.

Entry: `@workspace/appearance` exports `AppearanceSidebar`. Mount it inside `ThemeProvider` from `@workspace/ds`, which
stores the choice and owns the `data-appearance-*` attributes.

Folders:

- `components/`: the panel and its controls.
- `model/`: pure rules for axes, groups, and radius choices. Tests sit beside their source.

Rules:

- The axis list comes from `@workspace/ds/appearance`; add an axis there and in `model/settings.ts`, which fails the
  typecheck until it is listed.
- Shared controls, such as `Select`, belong in `@workspace/ds`, not in this package.
- Import the package by name; do not reach into `src/` from outside.
