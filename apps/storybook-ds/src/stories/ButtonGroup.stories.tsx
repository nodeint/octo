import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { ButtonGroup } from '@workspace/ds/button-group';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Captioned, Matrix } from '../support/matrix';
import { DropdownMenuSurface } from '../support/menu';
import { browserPointer } from '../support/pointer';

const ORIENTATIONS = ['horizontal', 'vertical'] as const satisfies readonly ButtonGroup.Orientation[];
const VARIANTS = ['outline', 'secondary', 'primary'] as const satisfies readonly ButtonGroup.Variant[];
const SIZES = ['xs', 'sm', 'md', 'lg'] as const satisfies readonly ButtonGroup.Size[];
const LINE_STYLES = ['solid', 'dashed', 'dotted'] as const;

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup.Root,
  subcomponents: { 'ButtonGroup.Separator': ButtonGroup.Separator },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'Places the joined actions in a row or a column.',
    },
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: 'Sets the shared fill, text color, and border for the actions.',
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'Sets shared heights, insets, and icon sizes for the actions; omit it to keep their own dimensions.',
    },
    children: {
      control: false,
      description: 'Actions to join, with optional ButtonGroup.Separator dividers or nested ButtonGroups.',
    },
    'aria-label': {
      control: 'text',
      description: 'Gives the group a name for assistive technology.',
    },
    className: {
      control: false,
      description: 'Adds a class to the root alongside the built-in group classes.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: 'ButtonGroup joins related actions so they share a surface and meet edge to edge. Place a ButtonGroup.Separator between actions when they need a divider. Use ToggleGroup for actions that represent a selection.',
      },
    },
  },
} satisfies Meta<typeof ButtonGroup.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: {
    'aria-label': 'Page navigation',
    orientation: 'horizontal',
    variant: 'outline',
    children: (
      <>
        <Button>Previous</Button>
        <Button>Next</Button>
      </>
    ),
  },
  parameters: {
    docs: { description: { story: 'Use the controls to change the layout, shared paint, and dimensions of a pair of navigation actions.' } },
  },
};

export const Orientations: Story = {
  parameters: {
    docs: { description: { story: 'A group can join actions along a row or a column, with the divider perpendicular to the layout.' } },
  },
  render: () => (
    <Stack orientation="horizontal" align="start">
      <Captioned caption="horizontal">
        <ButtonGroup.Root aria-label="Horizontal queue actions">
          <Button>Move up</Button>
          <ButtonGroup.Separator />
          <Button>Move down</Button>
        </ButtonGroup.Root>
      </Captioned>
      <Captioned caption="vertical">
        <ButtonGroup.Root aria-label="Vertical queue actions" orientation="vertical">
          <Button>Move up</Button>
          <ButtonGroup.Separator orientation="horizontal" />
          <Button>Move down</Button>
        </ButtonGroup.Root>
      </Captioned>
    </Stack>
  ),
};

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'The group variant paints both actions and their shared surface, even when one action specifies its own tone.' } },
  },
  render: () => (
    <Stack>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <ButtonGroup.Root variant={variant} aria-label={`${variant} export actions`}>
            <Button variant="primary">Export</Button>
            <ButtonGroup.Separator />
            <Button>Download</Button>
          </ButtonGroup.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Each group size applies shared dimensions to the actions, while an unset size lets each action keep its own dimensions.' } },
  },
  render: () => (
    <Stack>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <ButtonGroup.Root size={size} aria-label={`${size} indentation controls`}>
            <Button size="sm">Outdent</Button>
            <Button size="lg">Indent</Button>
          </ButtonGroup.Root>
        </Captioned>
      ))}
      <Captioned caption="size unset">
        <ButtonGroup.Root orientation="vertical" aria-label="Indentation controls with individual sizes">
          <Button size="sm">Outdent</Button>
          <Button size="lg">Indent</Button>
        </ButtonGroup.Root>
      </Captioned>
    </Stack>
  ),
};

export const SeparatorBleed: Story = {
  parameters: {
    docs: { description: { story: 'A divider stops short of the group edges by default and spans them when bleed is enabled.' } },
  },
  render: () => (
    <Matrix rows={ORIENTATIONS} columns={['bleed off', 'bleed on']}>
      {(orientation, bleed) => (
        <ButtonGroup.Root orientation={orientation} aria-label={`${orientation} track actions, ${bleed}`}>
          <Button>Mute</Button>
          <ButtonGroup.Separator
            orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
            bleed={bleed === 'bleed on'}
          />
          <Button>Solo</Button>
        </ButtonGroup.Root>
      )}
    </Matrix>
  ),
};

export const SeparatorStyles: Story = {
  parameters: {
    docs: { description: { story: 'Dividers accept the Separator line styles and thicknesses within the joined surface.' } },
  },
  render: () => (
    <Matrix rows={LINE_STYLES} columns={['thin', 'thick']}>
      {(lineStyle, thickness) => (
        <ButtonGroup.Root aria-label={`${thickness} ${lineStyle} divider`}>
          <Button>Cut</Button>
          <ButtonGroup.Separator lineStyle={lineStyle} thickness={thickness} />
          <Button>Paste</Button>
        </ButtonGroup.Root>
      )}
    </Matrix>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Disable an individual action while leaving its neighbor available.' } },
  },
  render: () => (
    <Captioned caption="Undo enabled · Redo disabled">
      <ButtonGroup.Root aria-label="Edit history" variant="primary">
        <Button>Undo</Button>
        <ButtonGroup.Separator />
        <Button disabled>Redo</Button>
      </ButtonGroup.Root>
    </Captioned>
  ),
};

export const Pressed: Story = {
  parameters: {
    docs: { description: { story: 'A pressed action keeps its active fill inside the shared group surface.' } },
  },
  render: () => (
    <Captioned caption="Mute pressed · Solo unpressed">
      <ButtonGroup.Root aria-label="Track controls" variant="secondary">
        <Button aria-pressed={true}>Mute</Button>
        <Button aria-pressed={false}>Solo</Button>
      </ButtonGroup.Root>
    </Captioned>
  ),
};

export const Hover: Story = {
  parameters: {
    docs: { description: { story: 'Hover highlights one action using the group paint; the hover check runs only under Vitest.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Asset actions">
      <Button>Preview</Button>
      <Button>Duplicate</Button>
    </ButtonGroup.Root>
  ),
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const button = canvas.getByRole('button', { name: 'Duplicate' });
    const restColor = getComputedStyle(button).backgroundColor;
    await pointer.hover(button);
    try {
      await waitFor(() => expect(getComputedStyle(button).backgroundColor).not.toBe(restColor));
    } finally {
      await pointer.unhover(button);
    }
  },
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus draws a ring around the focused action across the group border; the ring check runs only under Vitest.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Review navigation">
      <Button>Previous comment</Button>
      <Button>Next comment</Button>
    </ButtonGroup.Root>
  ),
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const button = canvas.getByRole('button', { name: 'Previous comment' });
    await pointer.tab();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(button).boxShadow).not.toBe('none'));
    await expect(getComputedStyle(button).outlineStyle).toBe('solid');
    await expect(getComputedStyle(button).outlineWidth).toBe('1px');
  },
};

export const Invalid: Story = {
  parameters: {
    docs: { description: { story: 'An invalid action draws its state ring without changing the neighboring action or the group dimensions.' } },
  },
  render: () => (
    <Captioned caption="Source missing · Destination ready">
      <ButtonGroup.Root aria-label="Import settings">
        <Button aria-invalid="true">Choose source</Button>
        <Button aria-invalid="false">Choose destination</Button>
      </ButtonGroup.Root>
    </Captioned>
  ),
};

export const NestedGroups: Story = {
  parameters: {
    docs: { description: { story: 'A group that contains other groups leaves a gap between them so each set retains its own surface.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Document actions">
      <ButtonGroup.Root aria-label="Clipboard" variant="secondary">
        <Button>Copy</Button>
        <Button>Paste</Button>
      </ButtonGroup.Root>
      <ButtonGroup.Root aria-label="History">
        <Button>Undo</Button>
        <Button>Redo</Button>
      </ButtonGroup.Root>
    </ButtonGroup.Root>
  ),
};

export const SplitAction: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'Join a primary action to an icon-only menu trigger that offers related alternatives.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Publish options" variant="primary">
      <Button>Publish now</Button>
      <ButtonGroup.Separator bleed />
      <DropdownMenu.Root>
        <DropdownMenu.Trigger aria-label="More publish options" shape="icon">
          <Icon name="chevron-down" />
        </DropdownMenu.Trigger>
        <DropdownMenuSurface align="end">
            <DropdownMenu.Item>Schedule publication</DropdownMenu.Item>
            <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
          </DropdownMenuSurface>
      </DropdownMenu.Root>
    </ButtonGroup.Root>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'More publish options' }));
    const popup = within(canvasElement.ownerDocument.body);
    const item = await popup.findByRole('menuitem', { name: 'Schedule publication' });
    // The popup fades in; it is visible once the animation has left opacity 0.
    await waitFor(() => expect(item).toBeVisible());
  },
};

export const LongLabels: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'A narrow vertical group keeps a long action label readable alongside a shorter action.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Report exports" orientation="vertical" size="lg">
      <Button>Download quarterly report</Button>
      <ButtonGroup.Separator orientation="horizontal" />
      <Button>Print</Button>
    </ButtonGroup.Root>
  ),
};

export const SingleAction: Story = {
  parameters: {
    docs: { description: { story: 'When only one action is available, it takes both rounded ends of the group.' } },
  },
  render: () => (
    <ButtonGroup.Root aria-label="Print actions">
      <Button>Print</Button>
    </ButtonGroup.Root>
  ),
};
