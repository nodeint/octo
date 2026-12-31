# Control part tokens

Inner geometry of a control that is not a control size: switch track, slider thumb, scrollbar, tooltip arrow, and similar.
A component reads one of these tokens. A theme sets it to reshape the part without editing the component.

Source: `packages/ds/src/styles/components.css`.

## Rules

- Read a part token in a component stylesheet or in a theme. Do not hardcode the part size.
- Set a part token on `:root` (or `.dark`) to change it for every instance.
- Each part owns its corner radius, `--<part>-radius`. Its value is its own, or `--radius-full` for a semicircle end.
- A part that is the same size as a step of the control icon, space, or border scale reads that step.
  The others keep their own value.
- Light and dark differ only in the paint tokens listed under [Dark mode](#dark-mode).

## Parts

### Switch

| Token | Sets |
| :--- | :--- |
| `--switch-track-height-md`, `--switch-track-width-md` | Track, `md` size |
| `--switch-thumb-size-md` | Thumb, `md` size |
| `--switch-track-height-sm`, `--switch-track-width-sm` | Track, `sm` size |
| `--switch-thumb-size-sm` | Thumb, `sm` size |
| `--switch-thumb-inset` | Gap between thumb and track edge |
| `--switch-thumb-shadow` | Thumb shadow |
| `--switch-radius`, `--switch-thumb-radius` | Track and thumb corners |
| `--switch-thumb-checked-background`, `--switch-thumb-unchecked-background` | Thumb paint, per state (set in `.dark` too) |

### Radio and checkbox

| Token | Sets |
| :--- | :--- |
| `--radio-size` | Radio box |
| `--radio-dot-size` | Dot inside a selected radio. Half of `--radio-size`. |
| `--checkbox-size` | Checkbox box |
| `--checkbox-radius` | Checkbox corner |

### Slider

| Token | Sets |
| :--- | :--- |
| `--slider-thumb-size` | Thumb |
| `--slider-track-height` | Track thickness |
| `--slider-track-radius`, `--slider-indicator-radius`, `--slider-thumb-radius` | Track, filled part, and thumb corners |
| `--slider-thumb-border`, `--slider-thumb-border-width` | Thumb border color and width |
| `--slider-thumb-bg` | Thumb fill |
| `--slider-thumb-shadow` | Thumb shadow. Defaults to `--elevation-raised`. |
| `--slider-mark-offset` | Gap between track and ticks |
| `--slider-mark-tick-height` | Tick height |

### Avatar

| Token | Sets |
| :--- | :--- |
| `--avatar-badge-size` | Status badge |

### Scrollbar

| Token | Sets |
| :--- | :--- |
| `--scrollbar-size` | Thickness |
| `--scrollbar-inset` | Gap between thumb and track edge |
| `--scrollbar-thumb` | Thumb color |
| `--scrollbar-thumb-radius` | Thumb corner |

### Tooltip

| Token | Sets |
| :--- | :--- |
| `--tooltip-pad-y`, `--tooltip-pad-x` | Padding |
| `--tooltip-gap` | Gap to the anchor |
| `--tooltip-arrow-size` | Arrow size |
| `--tooltip-arrow-reach` | How far the tip juts out of the body. At most the popup's side offset. |
| `--tooltip-arrow-radius` | Arrow corner |

### Floating

| Token | Sets |
| :--- | :--- |
| `--floating-slide-distance` | How far a floating panel slides in from its anchor |

### Tabs

| Token | Sets |
| :--- | :--- |
| `--tab-indicator-thickness` | Underline that marks the selected tab |
| `--tab-indicator-radius` | Underline corner |
| `--tabs-track-bg` | Track of the tab list |
| `--tabs-selected-bg` | Selected tab |

The selected tab is always the lighter of the two in both modes. The values are solid steps, not alpha,
because an alpha fill changes with the surface beneath it.

### Textarea

| Token | Sets |
| :--- | :--- |
| `--textarea-min-height`, `--textarea-min-width` | Minimum size |

### Sidebar

| Token | Sets |
| :--- | :--- |
| `--sidebar-width-icon` | Width of the icon-only rail |

The expanded width is not a token. `Sidebar.tsx` sets `--sidebar-width` inline, because the user resizes it.

### Field

Paint of a text field: input, textarea, select trigger, and combobox trigger. Its paint comes from the `control-field` emphasis
(`data-tone="base" data-emphasis="control-field"`, `theme/emphasis.css`), which `styles/recipes/control.css` reads through the
emphasis slots (`--bg`, `--bg-hover`, `--bg-disabled`, `--fg`, `--border`). The field sizes are not paint: a field reads the same `--control-*` set as an action, picked by `data-control-size`.

### Popover

| Token | Sets |
| :--- | :--- |
| `--popover` | Background of a popover and select |

## Dark mode

`.dark` redeclares these tokens:

| Token | Light | Dark |
| :--- | :--- | :--- |
| `--popover` | `--base-1` | `--base-3` |
| `--tabs-selected-bg` | `--base-1` | `--base-6` |
| `--switch-thumb-checked-background` | `--base-bg` | `--primary-strong-fg` |
| `--switch-thumb-unchecked-background` | `--base-bg` | `--fg` |
| `--choice-control-surface` | (not set) | `--base-bg-secondary` |
