import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MenuItemVariant } from '@workspace/ds';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { ArrowIcon, StarIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const SIZES = ['sm', 'md', 'lg'] as const;
/** The button that fills the addon of each row size: one control step below the row. */
const ADDON_BUTTON_SIZES = { sm: 'xs', md: 'sm', lg: 'md' } as const;
const VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];

const meta = {
  title: 'Components/List',
  component: List.ItemButton,
  tags: ['autodocs'],
  args: { variant: 'ghost' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: '`ghost` is a plain row; `destructive` marks one that removes something.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the row. Use it rather than `aria-disabled`, which only paints.',
    },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'sm',
    docs: {
      description: {
        component:
          'A pressable row: an optional leading icon, a title with an optional description, and an optional trailing icon. '
          + 'Use it for a short list of commands or links outside a menu; inside a menu, put `List.ItemContent` in a '
          + '`DropdownMenu.Item`. Use `Item` for a row that is a surface with media and actions.',
      },
    },
  },
} satisfies Meta<typeof List.ItemButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'A row with an icon on each side. Use the controls to change its paint or disable it.' } },
  },
  render: (args) => (
    <List.ItemButton size="lg" {...args}>
      <StarIcon />
      <List.ItemContent>
        <List.ItemTitle>Starred</List.ItemTitle>
        <List.ItemDescription>Pages you pinned to the top</List.ItemDescription>
      </List.ItemContent>
      <ArrowIcon />
    </List.ItemButton>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Both paints: the plain row and the one that marks a removal.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['row']}>
      {(variant) => (
        <List.ItemButton variant={variant}>
          <StarIcon />
          <List.ItemContent><List.ItemTitle>{variant}</List.ItemTitle></List.ItemContent>
        </List.ItemButton>
      )}
    </Matrix>
  ),
};

export const Slots: Story = {
  parameters: {
    docs: { description: { story: 'Each slot filled and empty: the text alone, with a description, and an icon on either side.' } },
  },
  render: () => (
    <List.Root>
      <Captioned caption="title">
        <List.ItemButton><List.ItemContent><List.ItemTitle>Rename</List.ItemTitle></List.ItemContent></List.ItemButton>
      </Captioned>
      <Captioned caption="title and description">
        <List.ItemButton size="lg">
          <List.ItemContent>
            <List.ItemTitle>Rename</List.ItemTitle>
            <List.ItemDescription>Change the name everyone sees</List.ItemDescription>
          </List.ItemContent>
        </List.ItemButton>
      </Captioned>
      <Captioned caption="leading icon">
        <List.ItemButton>
          <StarIcon />
          <List.ItemContent><List.ItemTitle>Rename</List.ItemTitle></List.ItemContent>
        </List.ItemButton>
      </Captioned>
      <Captioned caption="trailing icon">
        <List.ItemButton>
          <List.ItemContent><List.ItemTitle>Rename</List.ItemTitle></List.ItemContent>
          <ArrowIcon />
        </List.ItemButton>
      </Captioned>
      <Captioned caption="both icons with a description">
        <List.ItemButton size="lg">
          <StarIcon />
          <List.ItemContent>
            <List.ItemTitle>Rename</List.ItemTitle>
            <List.ItemDescription>Change the name everyone sees</List.ItemDescription>
          </List.ItemContent>
          <ArrowIcon />
        </List.ItemButton>
      </Captioned>
    </List.Root>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'A disabled row, by native `disabled` and by `aria-disabled`, which only paints the state.' } },
  },
  render: () => (
    <List.Root>
      <Captioned caption="disabled">
        <List.ItemButton disabled>
          <StarIcon />
          <List.ItemContent><List.ItemTitle>Starred</List.ItemTitle></List.ItemContent>
        </List.ItemButton>
      </Captioned>
      <Captioned caption="aria-disabled">
        <List.ItemButton aria-disabled="true">
          <StarIcon />
          <List.ItemContent><List.ItemTitle>Starred</List.ItemTitle></List.ItemContent>
        </List.ItemButton>
      </Captioned>
    </List.Root>
  ),
};

export const Focus: Story = {
  parameters: { docs: { description: { story: 'A row focused from the keyboard shows its ring.' } } },
  play: async () => {
    await userEvent.tab();
  },
  render: () => (
    <List.ItemButton>
      <StarIcon />
      <List.ItemContent><List.ItemTitle>Starred</List.ItemTitle></List.ItemContent>
    </List.ItemButton>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: 'With `render`, the row is a link and keeps the same look.' } } },
  render: () => (
    <List.ItemButton render={<a href="#docs" />}>
      <StarIcon />
      <List.ItemContent><List.ItemTitle>Documentation</List.ItemTitle></List.ItemContent>
      <ArrowIcon />
    </List.ItemButton>
  ),
};

export const LongContent: Story = {
  parameters: {
    docs: { description: { story: 'A long title truncates and a long description clamps to one line; icons keep their size.' } },
  },
  render: () => (
    <List.ItemButton size="lg">
      <StarIcon />
      <List.ItemContent>
        <List.ItemTitle>A title that is much longer than the row can show on a single line</List.ItemTitle>
        <List.ItemDescription>
          A description that runs on and on, well past the end of the row, so that it has to be clamped
        </List.ItemDescription>
      </List.ItemContent>
      <ArrowIcon />
    </List.ItemButton>
  ),
};

export const ClickRunsHandler: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An enabled row runs `onClick` once per click, and a disabled one is a disabled button.' } } },
  args: { onClick: fn() },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('button', { name: 'Locked' })).toBeDisabled();
  },
  render: (args) => (
    <List.Root>
      <List.ItemButton {...args}>
        <List.ItemContent><List.ItemTitle>Open</List.ItemTitle></List.ItemContent>
      </List.ItemButton>
      <List.ItemButton disabled onClick={args.onClick}>
        <List.ItemContent><List.ItemTitle>Locked</List.ItemTitle></List.ItemContent>
      </List.ItemButton>
    </List.Root>
  ),
};

export const HoverPaintsRow: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Hovering a row fills it. The check runs only under Vitest, which has a real pointer.' } } },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    const row = canvas.getByRole('button', { name: 'Starred' });
    const rest = getComputedStyle(row).backgroundColor;
    await pointer.hover(row);
    await waitFor(() => expect(getComputedStyle(row).backgroundColor).not.toBe(rest));
  },
  render: () => (
    <List.ItemButton>
      <StarIcon />
      <List.ItemContent><List.ItemTitle>Starred</List.ItemTitle></List.ItemContent>
    </List.ItemButton>
  ),
};

export const WithTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A `List.Item` with a `List.ItemTrigger` in its title: the trigger covers the row, and the trailing '
          + 'button acts on its own.',
      },
    },
  },
  render: () => (
    <List.Item size="lg">
      <List.ItemAddon><StarIcon /></List.ItemAddon>
      <List.ItemContent>
        <List.ItemTitle><List.ItemTrigger>Starred</List.ItemTrigger></List.ItemTitle>
        <List.ItemDescription>Pages you pinned to the top</List.ItemDescription>
      </List.ItemContent>
      <List.ItemAddon>
        <Button shape="icon" variant="ghost" aria-label="More"><ArrowIcon /></Button>
      </List.ItemAddon>
    </List.Item>
  ),
};

export const Addons: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'A `List.ItemAddon` is one control step smaller than the row. `align` picks the side, and the row pads that side by (row height - addon height) / 2, so a button in it is as far from the edge as from the top and the bottom.',
      },
    },
  },
  render: () => (
    <Matrix rows={SIZES} columns={['Start', 'End', 'Both'] as const}>
      {(size, position) => (
        <div style={{ width: '9rem' }}>
          <List.Item size={size} active>
            {position !== 'End' && <Icon name="file-text" />}
            <List.ItemContent>
              <List.ItemTitle><List.ItemTrigger>Notes</List.ItemTrigger></List.ItemTitle>
            </List.ItemContent>
            {position !== 'Start' && (
              <List.ItemAddon align="end">
                <Button shape="icon" size={ADDON_BUTTON_SIZES[size]} variant="outline" aria-label="More options">
                  <Icon name="more-horizontal" />
                </Button>
              </List.ItemAddon>
            )}
          </List.Item>
        </div>
      )}
    </Matrix>
  ),
};
