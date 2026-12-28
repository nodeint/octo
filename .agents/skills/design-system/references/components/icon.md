# Icon and Icon.Provider

`Icon` paints a glyph from a closed catalog of names. `Icon.Provider` gives it the glyphs.

Source: `packages/ds/src/components/icon/` (`Icon.tsx`, `IconProvider.tsx`, `iconNames.ts`, `icons/`).

## Role

- Use `Icon` for a standalone glyph, or inside `Button`, `Media`, and other components that size their icons.
- Pass a name, never an imported glyph component. Glyphs come from the nearest provider.
- Use `render` only for a one-off custom SVG that is not worth a catalog name, such as a brand logo.

## Markup

`Icon` renders an `<svg>`.

- It paints with `currentColor`, so it inherits the text color unless `tone` is set.
- It is decorative by default. For a meaningful icon, pass `aria-label` and `role="img"`.
- `name` of `undefined`, `null`, or `''` renders nothing.
- A name the pack does not draw throws in development and renders nothing in production.
- Inside a component that sets `--icon-size` (`Media`, `Button`), that size wins over the `size` prop.
  Leave `size` unset there.

## Sizes and paint

| Prop | Values | Notes |
| --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg`, `xl` | Default `md`; sets the `--icon-*` token |
| `tone` | `SurfaceTone` | Unset keeps the inherited color; set, it takes the tone's `strong` level |
| `emphasis` | `strong`, `subtle`, `muted` | Level within the tone, or within the inherited paint |

## Catalog

The core catalog is the icons the design system draws itself, listed in `ICON_NAMES` in `iconNames.ts`.
`Icon.Name` is the core names plus the names an app registered.

Check `iconNames.ts` for core names. An app lists its own names in its `extra-icons` module
(`apps/admin-template/src/lib/extra-icons.tsx`).

## Icon.Provider

Wrap the app once, near the root. `Icon` throws without a provider; there is no default pack.

| Prop | Type | Notes |
| --- | --- | --- |
| `pack` | `Icon.CorePack` | Required. A glyph for every core name |
| `extra` | `Icon.Extra` | Glyphs of the registered names; may also replace a core glyph. Required once an app registers a name |

`extra` wins over `pack` for a name in both.

The design system ships three packs; import one so the app bundles only that pack.

| Import | Library |
| --- | --- |
| `@workspace/ds/icons/lucide` (`lucideIconPack`) | `lucide-react` |
| `@workspace/ds/icons/phosphor` (`phosphorIconPack`) | `@phosphor-icons/react` |
| `@workspace/ds/icons/tabler` (`tablerIconPack`) | `@tabler/icons-react` |

```tsx
import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';

import { extraIcons } from './lib/extra-icons';

<Icon.Provider pack={lucideIconPack} extra={extraIcons}>
  <App />
</Icon.Provider>
```

## Registering app icons

Add a name in two steps; a missing glyph fails the type check.

1. Merge the name into `IconRegistry` with a module augmentation.
2. Give its glyph through `extra`, typed `satisfies Icon.Extra`.

```tsx
import type { Icon } from '@workspace/ds/icon';
import { ReceiptIcon } from 'lucide-react';

declare module '@workspace/ds/icon/names' {
  interface IconRegistry {
    invoice: true;
  }
}

export const extraIcons = {
  invoice: ReceiptIcon,
} as const satisfies Icon.Extra;
```

A glyph must paint with `currentColor` and take its size from CSS (`className`).

Adding a core name is a design system change: add it to `ICON_NAMES` and to every pack under `icons/`.

## Examples

```tsx
import { Icon } from '@workspace/ds/icon';

<Icon name="check" />
<Icon name="triangle-alert" tone="warning" size="lg" />
<Icon name={page.icon} emphasis="subtle" />
<Icon render={<BrandLogo />} tone="primary" />
```

## API reference

`Icon.Props` is the `svg` props (without `children`) plus the props below. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `name` | `Icon.Name`, `null` | The catalog id |
| `render` | `React.ReactElement` | A custom SVG; wins over `name`. It must paint with `currentColor` and pass `className` and `data-*` to its `<svg>` |
| `size`, `tone`, `emphasis` | See Sizes and paint | |

The types are exported as `Icon.Size`, `Icon.Name`, `Icon.Glyph`, `Icon.Pack`, `Icon.CorePack`, `Icon.Extra`, and `Icon.Component`.
`Icon.Provider` is the provider component.
