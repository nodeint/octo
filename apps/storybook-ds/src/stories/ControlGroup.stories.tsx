import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { ControlGroup } from '@workspace/ds/control-group';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text as TextBlock } from '@workspace/ds/text';
import { Toggle } from '@workspace/ds/toggle';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Matrix } from '../support/matrix';
import { DropdownMenuSurface } from '../support/menu';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['grouped', 'separated', 'inset'] as const satisfies readonly ControlGroup.Variant[];
const ORIENTATIONS = ['horizontal', 'vertical'] as const satisfies readonly ControlGroup.Orientation[];
const SIZES = ['xs', 'sm', 'md', 'lg'] as const satisfies readonly ControlGroup.Size[];
const SIZE_COLUMNS = [...SIZES, 'unset'] as const;
/** A nested `inset` adds its padding to the strip around it, so nesting shows `grouped` and `separated` only. */
const NESTED_VARIANTS = ['grouped', 'separated'] as const satisfies readonly ControlGroup.Variant[];
const FRAMES = ['default', 'tone and emphasis', 'bordered', 'all three'] as const;
/** How many prop sets the type contract rejects. */
const REJECTED_CASES = 5;
const RADII = ['adaptive', 'pill'] as const satisfies readonly Button.Radius[];

const FRAME_PROPS: Record<(typeof FRAMES)[number], Pick<ControlGroup.Root.Props, 'bordered'>
  & ({ tone: 'primary', emphasis: 'solid-subtle' } | { tone?: never, emphasis?: never })> = {
  'default': {},
  'tone and emphasis': { tone: 'primary', emphasis: 'solid-subtle' },
  'bordered': { bordered: true },
  'all three': { bordered: true, tone: 'primary', emphasis: 'solid-subtle' },
};

/**
 * `grouped` strips the border of its items, so their fill is what shows their height and corners.
 * `inset` and `separated` keep their border.
 */
function itemVariant(variant: ControlGroup.Variant): Button.Props['variant'] {
  return variant === 'grouped' ? 'secondary' : 'outline';
}

/** A group with its frame bordered, in the variants that have a frame. */
function BorderedGroup({ variant, ...props }: {
  'variant': ControlGroup.Variant;
  'size'?: ControlGroup.Size;
  'aria-label': string;
  'children': React.ReactNode;
}): React.JSX.Element {
  return variant === 'separated'
    ? <ControlGroup.Root variant={variant} {...props} />
    : <ControlGroup.Root variant={variant} bordered {...props} />;
}

/** One row per value, its caption on the left: a list of examples that does not read as captions under groups. */
function ByVariant<Value extends string>({ variants, children }: {
  variants: readonly Value[];
  children: (value: Value) => React.ReactNode;
}): React.JSX.Element {
  return (
    <Box
      style={{
        display: 'grid',
        gridTemplateColumns: 'max-content max-content',
        columnGap: '1.5rem',
        rowGap: '1rem',
        alignItems: 'center',
        justifyItems: 'start',
      }}
    >
      {variants.map((variant) => (
        <React.Fragment key={variant}>
          <TextBlock variant="caption">{variant}</TextBlock>
          {children(variant)}
        </React.Fragment>
      ))}
    </Box>
  );
}

const meta = {
  title: 'Components/ControlGroup',
  component: ControlGroup.Root,
  subcomponents: { 'ControlGroup.Section': ControlGroup.Section, 'ControlGroup.Separator': ControlGroup.Separator },
  tags: ['autodocs'],
  args: { variant: 'grouped' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: 'Lays the items out. It sets no color on them.',
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'Sets the height of the row and sizes the items; omit it to keep their own dimensions.',
    },
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'Places the items in a row or a column.',
    },
    tone: {
      control: 'select',
      options: ['base', 'primary', 'destructive', 'success', 'warning', 'info'],
      description: 'The tone of the frame, given together with `emphasis`. Not for `separated`.',
    },
    emphasis: {
      control: 'select',
      options: ['solid-subtle', 'surface', 'surface-secondary', 'contrast'],
      description: 'The emphasis of the frame, given together with `tone`. Not for `separated`.',
    },
    bordered: {
      control: 'boolean',
      description: 'Draws a border on the frame. Not for `separated`.',
    },
    divided: {
      control: 'boolean',
      description: 'Draws a line between neighboring items. A separator between two items is the line there. Not for `separated`.',
    },
    children: {
      control: false,
      description: 'Controls, with optional sections, separators and nested groups.',
    },
    'aria-label': {
      control: 'text',
      description: 'Gives the group a name for assistive technology.',
    },
    className: {
      control: false,
      description: 'Adds a class to the root.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: 'ControlGroup lays out related controls: it sets their size, corners and separators, and leaves their colors to them. It holds no selection; use ToggleGroup or Tabs for that.',
      },
    },
  },
} satisfies Meta<typeof ControlGroup.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: {
    'aria-label': 'Page navigation',
    variant: 'grouped',
    size: 'md',
    orientation: 'horizontal',
    bordered: true,
    children: (
      <>
        <Button variant="ghost">Previous</Button>
        <ControlGroup.Separator />
        <Button variant="ghost">Next</Button>
      </>
    ),
  },
  parameters: {
    docs: { description: { story: 'Use the controls to change the layout and dimensions of a pair of navigation actions.' } },
  },
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Groups of one size have the same height in every variant; without a size each item keeps its own.' } },
  },
  render: () => (
    <Matrix rows={VARIANTS} columns={SIZE_COLUMNS}>
      {(variant, column) => (
        <ControlGroup.Root
          variant={variant}
          size={column === 'unset' ? undefined : column}
          aria-label={`${variant} ${column} history`}
        >
          <Button variant={itemVariant(variant)}>Undo</Button>
          <Button variant={itemVariant(variant)}>Redo</Button>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const Orientations: Story = {
  parameters: {
    docs: { description: { story: 'Every variant runs along a row or a column.' } },
  },
  render: () => (
    <Matrix rows={VARIANTS} columns={ORIENTATIONS}>
      {(variant, orientation) => (
        <ControlGroup.Root variant={variant} orientation={orientation} aria-label={`${variant} ${orientation} order`}>
          <Button variant={itemVariant(variant)}>Move up</Button>
          <Button variant={itemVariant(variant)}>Pin</Button>
          <Button variant={itemVariant(variant)}>Move down</Button>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const Frames: Story = {
  parameters: {
    docs: { description: { story: 'A `grouped` or `inset` group takes a tone with an emphasis and a border for its own frame. The items keep their paint.' } },
  },
  render: () => (
    <Matrix rows={['grouped', 'inset'] as const} columns={FRAMES}>
      {(variant, frame) => (
        <ControlGroup.Root variant={variant} {...FRAME_PROPS[frame]} aria-label={`${variant} ${frame} view`}>
          <Button variant="ghost">List</Button>
          <Button variant="ghost">Board</Button>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const Dividers: Story = {
  parameters: {
    docs: { description: { story: 'With `divided`, a line runs between neighboring items of a `grouped` group in either orientation; without it the items have no line.' } },
  },
  render: () => (
    <Matrix rows={ORIENTATIONS} columns={['divided off', 'divided on']}>
      {(orientation, divided) => (
        <ControlGroup.Root
          variant="grouped"
          bordered
          orientation={orientation}
          divided={divided === 'divided on'}
          aria-label={`${orientation} ${divided}`}
        >
          <Button variant="ghost">Left</Button>
          <Button variant="ghost">Center</Button>
          <Button variant="ghost">Right</Button>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const SeparatorBleed: Story = {
  parameters: {
    docs: { description: { story: 'A separator stops short of the group edges by default and spans them when bleed is enabled.' } },
  },
  render: () => (
    <Matrix rows={ORIENTATIONS} columns={['bleed off', 'bleed on']}>
      {(orientation, bleed) => (
        <ControlGroup.Root variant="grouped" bordered orientation={orientation} aria-label={`${orientation} track, ${bleed}`}>
          <Button variant="ghost">Mute</Button>
          <ControlGroup.Separator
            orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
            bleed={bleed === 'bleed on'}
          />
          <Button variant="ghost">Solo</Button>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const DividedSeparators: Story = {
  parameters: {
    docs: { description: { story: 'A separator between two items is the only line there, so a `divided` group with separators shows one line per gap; the separator with `bleed` runs to the edges.' } },
  },
  render: () => (
    <ByVariant variants={['separators between items', 'separator with bleed'] as const}>
      {(caption) => caption === 'separator with bleed'
        ? (
          <ControlGroup.Root variant="grouped" bordered divided aria-label="divided with bleed separator">
            <Button variant="ghost">Mute</Button>
            <ControlGroup.Separator bleed />
            <Button variant="ghost">Solo</Button>
          </ControlGroup.Root>
        )
        : (
          <ControlGroup.Root variant="grouped" bordered divided aria-label="divided with separators">
            <Button variant="ghost">Mute</Button>
            <ControlGroup.Separator />
            <Button variant="ghost">Solo</Button>
            <Button variant="ghost">Record</Button>
          </ControlGroup.Root>
        )}
    </ByVariant>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Disable an individual item while leaving its neighbor available.' } },
  },
  render: () => (
    <ControlGroup.Root variant="grouped" bordered aria-label="Edit history">
      <Button variant="secondary">Undo</Button>
      <Button variant="secondary" disabled>Redo</Button>
    </ControlGroup.Root>
  ),
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus draws a ring around the focused item, above the frame border; the focus check runs only under Vitest.' } },
  },
  render: () => (
    <ByVariant variants={VARIANTS}>
      {(variant) => (
        <BorderedGroup variant={variant} aria-label={`${variant} review`}>
          <Button variant="outline">{`Previous ${variant}`}</Button>
          <Button variant="outline">{`Next ${variant}`}</Button>
        </BorderedGroup>
      )}
    </ByVariant>
  ),
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    // Into the grouped row, where the group itself draws the ring of its item.
    await pointer.tab();
    await pointer.tab();
    await pointer.tab();
    await expect(canvas.getByRole('button', { name: 'Previous grouped' })).toHaveFocus();
  },
};

export const Invalid: Story = {
  parameters: {
    docs: { description: { story: 'An invalid item draws its state ring without changing its neighbor or the dimensions of the group.' } },
  },
  render: () => (
    <ByVariant variants={VARIANTS}>
      {(variant) => (
        <BorderedGroup variant={variant} aria-label={`${variant} import`}>
          <Input aria-label={`${variant} source`} aria-invalid="true" defaultValue="Missing" width="hug" />
          <Button variant="outline">Choose</Button>
        </BorderedGroup>
      )}
    </ByVariant>
  ),
};

export const Fields: Story = {
  parameters: {
    docs: { description: { story: 'Fields and buttons take the same height from the group.' } },
  },
  render: () => (
    <ByVariant variants={VARIANTS}>
      {(variant) => (
        <BorderedGroup variant={variant} size="sm" aria-label={`${variant} search`}>
          <Input aria-label={`${variant} query`} placeholder="Search" width="hug" />
          <Button variant="outline">Search</Button>
        </BorderedGroup>
      )}
    </ByVariant>
  ),
};

export const Sections: Story = {
  parameters: {
    docs: { description: { story: 'A section collects items inside a `grouped` root without breaking the join, so only the two ends are rounded.' } },
  },
  render: () => (
    <Matrix rows={['grouped']} columns={ORIENTATIONS}>
      {(variant, orientation) => (
        <ControlGroup.Root variant={variant} orientation={orientation} bordered aria-label={`${orientation} formatting`}>
          <ControlGroup.Section aria-label="Style">
            <Toggle variant="secondary">Bold</Toggle>
            <Toggle variant="secondary">Italic</Toggle>
          </ControlGroup.Section>
          <ControlGroup.Separator orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'} />
          <ControlGroup.Section aria-label="History">
            <Button variant="secondary">Undo</Button>
            <Button variant="secondary">Redo</Button>
          </ControlGroup.Section>
        </ControlGroup.Root>
      )}
    </Matrix>
  ),
};

export const ItemPaint: Story = {
  parameters: {
    docs: { description: { story: 'Items keep their own `variant`, `tone`, `emphasis` and `pressedVariant` in every variant of the group.' } },
  },
  render: () => (
    <ByVariant variants={VARIANTS}>
      {(variant) => (
        <ControlGroup.Root variant={variant} aria-label={`${variant} release`}>
          <Button variant="primary">Publish</Button>
          <Button tone="destructive" emphasis="solid-subtle">Discard</Button>
          <Button tone="base" emphasis="ghost">Preview</Button>
          <Toggle pressedVariant="primary" defaultPressed>Watch</Toggle>
        </ControlGroup.Root>
      )}
    </ByVariant>
  ),
};

export const ItemRadius: Story = {
  parameters: {
    docs: { description: { story: 'In a `grouped` group only the two ends are rounded, whatever radius an item asks for.' } },
  },
  render: () => (
    <ByVariant variants={RADII}>
      {(radius) => (
        <ControlGroup.Root variant="grouped" size="sm" bordered aria-label={`${radius} zoom`}>
          <Button variant="secondary" radius={radius}>Zoom out</Button>
          <Button variant="secondary" radius={radius}>Reset</Button>
          <Button variant="secondary" radius={radius}>Zoom in</Button>
        </ControlGroup.Root>
      )}
    </ByVariant>
  ),
};

export const NestedGroups: Story = {
  parameters: {
    docs: { description: { story: 'A nested `separated` group is an item of the `grouped` strip around it; a nested `grouped` group keeps its own frame and corners.' } },
  },
  render: () => (
    <ByVariant variants={NESTED_VARIANTS}>
      {(variant) => (
        <ControlGroup.Root variant="grouped" bordered aria-label={`Strip with a ${variant} group`}>
          <Button variant="ghost">Back</Button>
          <ControlGroup.Root variant={variant} aria-label={`${variant} view`}>
            <Button variant="outline">List</Button>
            <Button variant="outline">Board</Button>
          </ControlGroup.Root>
          <Button variant="ghost">Share</Button>
        </ControlGroup.Root>
      )}
    </ByVariant>
  ),
};

export const SelectionBar: Story = {
  parameters: {
    docs: { description: { story: 'An `inset` group reads as a floating bar: its items keep their own look and sit inside one frame, as in a selection toolbar.' } },
  },
  render: () => (
    <ControlGroup.Root variant="inset" size="sm" tone="base" emphasis="surface" bordered aria-label="Selection">
      <ControlGroup.Text>1 selected</ControlGroup.Text>
      <Button variant="secondary">Select all</Button>
      <Button variant="ghost">Download</Button>
      <Button variant="ghost">Move to</Button>
      <Button tone="destructive" emphasis="ghost">Delete</Button>
      <Button variant="ghost" shape="icon" aria-label="Clear selection">
        <Icon name="x" />
      </Button>
    </ControlGroup.Root>
  ),
};

export const Labels: Story = {
  parameters: {
    docs: { description: { story: 'Text beside the items takes the item height and inset, so it lines up with them in every variant.' } },
  },
  render: () => (
    <ByVariant variants={VARIANTS}>
      {(variant) => (
        <BorderedGroup variant={variant} size="sm" aria-label={`${variant} count`}>
          <ControlGroup.Text>3 selected</ControlGroup.Text>
          <Button variant={itemVariant(variant)}>Select all</Button>
          <Button variant={itemVariant(variant)}>Clear</Button>
        </BorderedGroup>
      )}
    </ByVariant>
  ),
};

export const PopupTrigger: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'An open menu trigger stays the last item of the group and keeps its end corners.' } },
  },
  render: () => (
    <ControlGroup.Root variant="grouped" bordered aria-label="Publish options">
      <Button variant="primary">Publish now</Button>
      <ControlGroup.Separator bleed />
      <DropdownMenu.Root>
        <DropdownMenu.Trigger aria-label="More publish options" shape="icon" variant="primary">
          <Icon name="chevron-down" />
        </DropdownMenu.Trigger>
        <DropdownMenuSurface align="end">
          <DropdownMenu.Item>Schedule publication</DropdownMenu.Item>
          <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
        </DropdownMenuSurface>
      </DropdownMenu.Root>
    </ControlGroup.Root>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'More publish options' }));
    const popup = within(canvasElement.ownerDocument.body);
    const item = await popup.findByRole('menuitem', { name: 'Schedule publication' });
    // The popup fades in; it is visible once the animation has left opacity 0.
    await waitFor(() => expect(item).toBeVisible());
  },
};

export const FramePropContract: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'The frame props are rejected on `separated`, `tone` and `emphasis` come together, and `variant` is required.' } },
  },
  render: () => (
    <Stack align="start">
      <ControlGroup.Root variant="grouped" tone="primary" emphasis="surface" bordered aria-label="Grouped frame">
        <Button>Save</Button>
      </ControlGroup.Root>
      <ControlGroup.Root variant="separated" aria-label="No frame">
        <Button>Save</Button>
      </ControlGroup.Root>
    </Stack>
  ),
  play: async ({ canvas }) => {
    // Checked by `typecheck`: each line below has to stay a type error.
    const rejected: ControlGroup.Root.Props[] = [
      // @ts-expect-error -- `separated` has no frame to paint
      { variant: 'separated', tone: 'primary', emphasis: 'solid-subtle' },
      // @ts-expect-error -- `separated` has no frame to border
      { variant: 'separated', bordered: true },
      // @ts-expect-error -- `tone` needs `emphasis`
      { variant: 'grouped', tone: 'primary' },
      // @ts-expect-error -- `emphasis` needs `tone`
      { variant: 'grouped', emphasis: 'surface' },
      // @ts-expect-error -- `variant` is required
      {},
    ];
    await expect(rejected).toHaveLength(REJECTED_CASES);
    await expect(canvas.getByRole('group', { name: 'Grouped frame' })).toHaveAttribute('data-tone', 'primary');
    await expect(canvas.getByRole('group', { name: 'Grouped frame' })).toHaveAttribute('data-emphasis', 'surface');
    await expect(canvas.getByRole('group', { name: 'Segmented frame' })).not.toHaveAttribute('data-tone');
  },
};
