# Elevation tokens

Shadow for surfaces. One token per role, not a scale: a component reads the role it plays.

Source: `packages/ds/src/styles/shadow.css`, `packages/ds/src/styles/appearance/shadow.css`.

## Roles

| Token | Role | Use for |
| :--- | :--- | :--- |
| `--elevation-resting` | A surface at rest | Card, panel, selected tab |
| `--elevation-raised` | A surface lifted by interaction | A hovered or pressed surface |
| `--elevation-floating` | An anchored panel | Popover, menu, select, combobox |
| `--elevation-overlay` | A panel over a scrim | Dialog, alert dialog, drawer |
| `--shadow-inset` | An inner top highlight | Inset surfaces |

- Do not read a shadow step. Read the role.
- The shadow color is `--shadow-color`. Light and dark use different strengths: `--elevation-<role>-a1` and `-a2`,
  and `--shadow-inset-a`.
- `--ring-edge` and `--ring-edge-width` draw the edge ring of an elevated surface. It reads `--base-border`,
  so `data-appearance-base` also recolors it.

## Shadow axis

`data-appearance-shadow` on `:root`:

| Value | Effect |
| :--- | :--- |
| `flat` | A surface at rest is a hairline ring instead of a blur |
| `soft` | Wide diffuse shadows with no ring |
| omitted | Default |

The axis rebinds the four roles. A component does not change.
