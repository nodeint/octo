# Color tokens

Colors come from Radix Colors ladders. The package declares each hue as 12 steps per mode, then maps
the steps onto roles.

Source: `packages/ds/src/styles/swatches/`, `theme/`, `foundations.css`, `appearance/primary.css`.

## Ladders

- `--<hue>-1` to `--<hue>-12`: the steps of one hue. One file per hue in `swatches/`.
- `--<hue>-a1` to `--<hue>-a12`: translucent steps of one hue.
- `--black-a1` to `--black-a12` and `--white-a1` to `--white-a12` in `swatches/alpha.css`: translucent overlays
  for scrims, shadows, and highlights. Not for surfaces.
- Step roles:

| Steps | Role |
| :--- | :--- |
| 1-2 | Background |
| 3-5 | Component fill |
| 6-8 | Border |
| 9-10 | Solid |
| 11-12 | Text |

## Roles

| Role | Tokens | Source |
| :--- | :--- | :--- |
| Base | `--base-1` to `--base-12`, `--base-fg`, `--base-fg-subtle`, `--base-fg-muted`, `--base-contrast-*`, `--base-strong-*` | `theme/base.css`. Gray by default. `data-appearance-base` rebinds the steps. |
| Primary | `--primary-1` to `--primary-12`, `--primary-contrast`, `--primary-strong-bg`, `--primary-strong-*` | `theme/primary.css`. Teal by default. `data-appearance-primary` rebinds it. |
| Destructive | `--destructive-*`, aliases red | `theme/destructive.css` |
| Success | `--success-*`, aliases green | `theme/success.css` |
| Warning | `--warning-*`, aliases amber | `theme/warning.css` |
| Info | `--info-*`, aliases sky | `theme/info.css` |

- Status roles alias the swatch slots directly. Change the steps in the swatch, not in the role.
- A neutral surface has no foreground of its own. Text on it uses `--fg`, `--fg-subtle`, `--fg-muted`
  (`foundations.css`).
- `--primary-contrast` is the text on a solid step-9 fill. Radix ships no contrast color, so each hue declares its own.
- Judge contrast by APCA (Lc), the standard Radix designs its steps for, not by WCAG 2 ratios.

## Tone and emphasis

Set two attributes on an element:

- `data-tone="<theme>"`: one of `primary`, `base`, `destructive`, `info`, `success`, `warning`.
  Each theme file maps its roles onto the `--tone-*` slots for its own `data-tone`.
- `data-emphasis="<emphasis>"`: one of `contrast`, `control-solid`, `control-soft`, `control-ghost`, `control-subtle`,
  `surface`, `surface-elevate`, `surface-secondary`, `control-field`.
  `control-field` is the paint of a text field (input, textarea, select trigger, toolbar input, OTP box, input group): it reads
  `data-tone="base"` and sets the field slots, so a field element carries both attributes.

`theme/emphasis.css` reads only `--tone-*` slots. Each emphasis declares a bg, fg, and border token for
rest, `-hover`, `-active`, and `-disabled`.

### Border tokens

Each tone has two border groups, and each group has the same suffixes under `--base-border*` and `--tone-border*`:

| Group | Token | Use |
| :--- | :--- | :--- |
| Interactive | `tone-border` | Control edge at rest |
| Interactive | `tone-border-hover` | Control edge on hover |
| Interactive | `tone-border-active` | Control edge when pressed or selected |
| Interactive | `tone-border-disabled` | Control edge when disabled |
| Layout | `tone-border-surface` | Edge of a panel, card or popup |
| Layout | `tone-border-separator` | Divider inside a surface |

- `--tone-border*` is set in each hue's swatch, then mapped by its role file (`theme/*.css`).
- A component reads the `base-border-*` slot for a neutral edge, such as a separator or chart grid.
- Emphasis reads the interactive group for its rest, hover, active and disabled border. `surface` reads
  `tone-border-surface` at rest.

Approved tone and emphasis pairs for each component are in that component's reference, such as
[button.md](../components/button.md).

## Chart series

- `--chart-1` to `--chart-5`: categorical series colors, used in this order.
- Fixed hues: blue, orange, teal, violet, crimson. They follow light and dark mode, not `data-appearance-primary`.
- Five colors only. Group the rest as "Other" or split the chart.
- Use these tokens for chart series only, not for general UI color.
