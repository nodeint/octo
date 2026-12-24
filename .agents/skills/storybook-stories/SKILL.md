---
name: storybook-stories
description: Write and review story files in apps/storybook-ds so every component page follows one convention.
---

# Storybook stories

Rules for `apps/storybook-ds/src/stories/*.stories.tsx`. Each rule has a name so that reviews can cite it.
Shared helpers live in `apps/storybook-ds/src/support/`; layout and the docs page are set globally in
`apps/storybook-ds/.storybook/preview.tsx`.

## Steps

1. Read the component's source in `packages/ds/src/components/` for its public props and states.
2. Write or change the story file following the rules below, and the skeleton at the end.
3. Run `pnpm --filter storybook-ds test:update`, review the new images, and delete baselines of removed IDs.
4. Run `pnpm --filter storybook-ds typecheck`, `pnpm lint -- apps/storybook-ds`, and `pnpm test:storybook:ds`.
5. Open the component's docs page in `pnpm storybook:ds` and check it against the rules.

## Rules

1. **file-and-title**: One `<Component>.stories.tsx` per family exported from `@workspace/ds/<component>`.
   Subcomponents go in the parent file. The title is `Components/<Component>`.
2. **meta**: Set `component`, `tags: ['autodocs']`, and `parameters.docs.description.component`.
   The description says what the component is, when to use it, and which sibling to use instead.
   Every public prop has an `argTypes` entry with a `description`, or is hidden with `table: { disable: true }`.
3. **story-description**: Every story has a one-sentence `parameters.docs.description.story` that states what the
   reader learns.
4. **demo-first**: The first export is `Demo`, driven by `args`. The global docs page shows it once, at the top,
   with its description and the controls. Do not give it a `name:` override.
5. **section-order**: Exports follow this order, and an empty section is omitted:
   1. Demo
   2. Axes
   3. States
   4. Composition
   5. Edge cases
   6. Behavior checks

   Story names are PascalCase concept nouns. An axis story takes the plural of its prop (`Sizes`, `Variants`,
   `Gaps`, `Directions`, `Alignments`, `Ratios`). No name joins three or more prop values.
   Do not use `name:` overrides, so the display name, export name, and story ID stay aligned.
6. **coverage**: Cover the component's public props as follows.
   Every enum value and boolean state carries a visible caption; use `Matrix` or `Captioned`.

   - Finite visual enum (variant, tone, size, gap, direction, align, ratio): every value, captioned,
     in one axis or matrix story.
   - Boolean visual prop: both states, captioned.
   - Enum that also accepts `true` or unset (Box `bordered`): every named value plus `true` and unset, captioned.
     Where unset keeps a preset (Box `variant="outline"`), show unset next to an explicit `false`.
   - Open-ended value (column count, responsive object, numeric size): the values offered in the `Demo` control,
     plus one responsive or custom value where the prop accepts it.
   - Content and composition slots: each slot filled and empty at least once,
     plus long content that wraps or overflows.
   - Pass-through props (`className`, `style`, `render`, `aria-*`): one story each, only where the component
     adds behavior to them (merge, swap, state paint).
   - Interactive state (hover, focus-visible, pressed, disabled): one story per state the component paints.

7. **behavior-checks**: A story whose purpose is a `play` assertion has `tags: ['!autodocs']` and comes last.
   It still renders a meaningful example, because it is screenshotted.
   A visual story may carry a `play` check and stay on the docs page.
   Pointer-dependent checks use `browserPointer()` from `support/pointer`.
   Their description says the check runs only under Vitest.
   A `play` asserts behavior (events, focus, attributes, what shows or hides, scrolling), never appearance:
   no assertion on computed colors, borders, rings, fonts, spacing, or pixel sizes and positions.
   The screenshot covers appearance. Read a size only when it is the one way to see that an interaction worked.
   A story that leaves a portal popup open (dialog, alert dialog) opens it in `play` with `openDialog()` from
   `support/dialog` and sets `parameters.screenshot`. `'dialog'` captures only the open dialog; `'page'` captures the
   whole page with its scrim, for a check against the viewport. Without it the image holds only the trigger.
   A story that leaves a non-modal floating popup open (combobox, select, menu) opens it in `play` and sets
   `parameters.screenshot: 'popup'`, which captures only the story content and the open `[data-popup='popup']`.
   Use `'page'` for it only when the check needs the viewport.
8. **layout**: Set width only through `parameters.storyWidth` (`sm`, `md`, `lg`). Content that sizes from its
   container needs one. Never add a layout decorator; `storyLayoutDecorator` is global.
9. **helpers**: Import shared helpers from `support/` and do not copy them.
   A helper used by one file stays in that file. Move it to `support/` when a second file needs it.
10. **content**: Use plain HTML elements or `@workspace/ds` components only.
    Exception: Recharts primitives imported from `recharts` may be children of `Chart.Root`.
11. **screenshots**: After adding or renaming a story, run `test:update`, review the images,
    delete baselines for removed IDs, and commit the light and dark images.
    Before committing, `pnpm test:storybook:ds` must pass and leave `git status --porcelain apps/storybook-ds`
    and the baseline hashes unchanged, so the run created or rewrote nothing.
    On the committed tree, the same status output is empty.
12. **preservation**: A rename, merge, or split keeps every concept the old stories showed, and every `play`
    assertion that rule 7 allows. The pull request carries an old ID to new ID mapping.

## Skeleton

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Thing } from '@workspace/ds/<component>';
import { expect, fn, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const SIZES = ['sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/Thing', // rule 1
  component: Thing,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'How large the thing is.' },
  },
  parameters: {
    storyWidth: 'md', // rule 8; omit to shrink to fit
    docs: { description: { component: 'A thing for X. Use `Other` for Y.' } }, // rule 2
  },
} satisfies Meta<typeof Thing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md', children: 'Thing' }, // rule 4: driven by args
  parameters: { docs: { description: { story: 'The default thing. Use the controls to change its size.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={['size']} columns={SIZES}>{(_row, size) => <Thing size={size}>Thing</Thing>}</Matrix>
  ),
};

export const ClickRunsHandler: Story = {
  tags: ['!autodocs'], // rule 7: hidden from the docs page, kept in the sidebar and the test run
  parameters: { docs: { description: { story: 'An enabled thing runs `onClick` once per click.' } } },
  args: { onClick: fn(), children: 'Click me' },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Click me' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
```

For a check that needs a real pointer (`:hover`), call `browserPointer()` from `support/pointer`,
return early when it is `undefined`, and say in the story description that it runs only under Vitest.
