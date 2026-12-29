# Design tokens

Lookup reference for the CSS custom properties that `@workspace/ds` declares.
Read the group file before you write a color, space, size, radius, shadow, type, or motion value.

Source of truth: `packages/ds/src/styles/`.
Check a token's value and declaring file there; this reference states groups and rules only.

## Rules

- Use a token for every color, size, radius, shadow, font, and motion value that a token covers.
- Use exact token names from the source. Do not invent a name.
  If no token fits, stop and ask the user instead of writing a raw value.
- Do not override a token inside a component or app rule.
  Choose a value through a token or an appearance attribute.
- Use `data-appearance-*` attributes to change the look of a whole page. They rebind tokens.
- Tokens declared on `:root` and `.dark` both exist. A `var()` resolves where it is declared.
- Unlayered consumer CSS wins over every layer of the package.

## Groups

| Group | File | Covers |
| :--- | :--- | :--- |
| Color | [color.md](color.md) | Base, primary, and status roles; tone and emphasis; chart series |
| Layout | [layout.md](layout.md) | Space, box, modal, popup, and control sizes; icon size; density |
| Shape | [shape.md](shape.md) | Radius sets and border width sets |
| Typography | [typography.md](typography.md) | Font, scale, weight, and leading; knobs; text roles |
| Elevation | [elevation.md](elevation.md) | Shadow roles and the shadow axis |
| Glass | [glass.md](glass.md) | The material axis (solid, frost, glass) and the glass appearance axis |
| State | [state.md](state.md) | Focus and invalid rings and the ring axes |
| Motion | [motion.md](motion.md) | Durations, easings, z-index, and dim opacity |
| Appearance | [appearance.md](appearance.md) | Every `data-appearance-*` axis and the groups it rebinds |
| Control parts | [control-parts.md](control-parts.md) | Inner geometry and paint of individual controls: switch, slider, scrollbar, tooltip, tabs, field |

## Maintenance

Update this table and the group file in the same change that adds, renames, or removes a token group in
`packages/ds/src/styles/`.
