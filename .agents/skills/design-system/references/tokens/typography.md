# Typography tokens

Font families, scales, knobs, and text roles. Text takes a full style from a role, not from loose values.

Source: `packages/ds/src/styles/typography.css`.

## Scales

Read a scale only through a role, unless a component needs one step.

| Scale | Tokens | Read by |
| :--- | :--- | :--- |
| Content size | `--font-size-xs`, `--font-size-sm`, `--font-size-md` | Content roles only |
| Heading size | `--heading-size-sm`, `--heading-size-md`, `--heading-size-lg`, `--heading-size-xl` | Title roles only |
| Weight | `--content-weight-regular`, `--content-weight-medium` | Content |
| Heading weight | `--heading-weight-regular`, `--heading-weight-medium` | Titles |
| Leading | `--leading-none`, `--leading-tight`, `--leading-snug`, `--leading-normal`, `--leading-relaxed` | Line height |
| Family | `--font-content`, `--font-heading`, `--font-mono` | Font stacks |

- Content and titles have separate scales, so each can be tuned alone.
- `--font-heading` follows `--font-content` unless `data-appearance-heading-font` sets it.

## Knobs

Set once per theme or appearance instead of per role.

| Token | Sets |
| :--- | :--- |
| `--weight-heading` | Titles: `title-lg`, `title-md`, `title-sm` |
| `--weight-label` | Labels and control text: `label`, `label-sm`, `action`, `action-sm` |
| `--tracking-display` | Letter spacing of `display` |
| `--tracking-title` | Letter spacing of titles and `subtitle` |
| `--tracking-body` | Letter spacing of `body`, `description`, `caption`, `field` |
| `--tracking-label` | Letter spacing of `label` and `action` |

Letter spacing is in `em`. Large type usually takes a negative value; small type a slightly positive one.

## Text roles

Each role has `--role-<name>-size`, `-weight`, `-leading`, `-tracking`, and `-family`. Pass the role name to
the `variant` prop of `Text`; the component reads the role.

| Group | Roles | Color |
| :--- | :--- | :--- |
| Titles | `display`, `title-lg`, `title-md`, `title-sm`, `subtitle` | Heading family |
| Body | `body-lg`, `body`, `body-sm`, `label` | From `data-tone` |
| Action | `action`, `action-sm` | Text on a control (badge, toggle) |
| Secondary | `label-sm`, `description`, `caption` | Size and weight only; color from `data-tone` |
| Code | `code` | Monospace |
| Field | `field` | Text typed into an input |

A theme overrides `--role-*` to restyle every text of one role.

## Font axes

| Attribute | Values | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-font` | `system-ui`, `georgia`, `menlo`, omitted | Body and control text |
| `data-appearance-heading-font` | `inter`, `system-ui`, `georgia`, `menlo`, omitted | Titles |
| `data-appearance-mono-font` | `menlo`, `consolas`, `courier`, omitted | Code and `kbd` |

## Weight axes

| Attribute | Values | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-weight` | `light`, `regular`, omitted | Body and control text |
| `data-appearance-heading-weight` | `light`, `regular`, omitted | Titles |

`light` uses 200 and 300. `regular` uses 400 and 500. Omitted uses 300 and 400.

## Size axes

| Attribute | Values | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-size` | `small`, `large`, omitted | Content scale |
| `data-appearance-heading-size` | `small`, `large`, omitted | Heading scale |

Sizes at a 16px root: content `xs · sm · md` is `12 · 14 · 16` by default; heading `sm · md · lg · xl` is `16 · 20 · 32 · 40`.
Spacing and control heights do not change with these axes.
