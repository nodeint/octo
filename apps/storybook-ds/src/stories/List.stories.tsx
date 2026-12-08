import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MenuItemVariant } from '@workspace/ds';
import { List, ListItem, ListItemContent, ListItemDescription, ListItemTitle } from '@workspace/ds/list';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { ArrowIcon, StarIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];

const meta = {
  title: 'Components/List',
  component: ListItem,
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
          + 'Use it for a short list of commands or links outside a menu; inside a menu, put `ListItemContent` in a '
          + '`DropdownMenuItem`. Use `Item` for a row that is a surface with media and actions.',
      },
    },
  },
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'A row with an icon on each side. Use the controls to change its paint or disable it.' } },
  },
  render: (args) => (
    <ListItem {...args}>
      <StarIcon />
      <ListItemContent>
        <ListItemTitle>Starred</ListItemTitle>
        <ListItemDescription>Pages you pinned to the top</ListItemDescription>
      </ListItemContent>
      <ArrowIcon />
    </ListItem>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Both paints: the plain row and the one that marks a removal.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['row']}>
      {(variant) => (
        <ListItem variant={variant}>
          <StarIcon />
          <ListItemContent><ListItemTitle>{variant}</ListItemTitle></ListItemContent>
        </ListItem>
      )}
    </Matrix>
  ),
};

export const Slots: Story = {
  parameters: {
    docs: { description: { story: 'Each slot filled and empty: the text alone, with a description, and an icon on either side.' } },
  },
  render: () => (
    <List>
      <Captioned caption="title">
        <ListItem><ListItemContent><ListItemTitle>Rename</ListItemTitle></ListItemContent></ListItem>
      </Captioned>
      <Captioned caption="title and description">
        <ListItem>
          <ListItemContent>
            <ListItemTitle>Rename</ListItemTitle>
            <ListItemDescription>Change the name everyone sees</ListItemDescription>
          </ListItemContent>
        </ListItem>
      </Captioned>
      <Captioned caption="leading icon">
        <ListItem><StarIcon /><ListItemContent><ListItemTitle>Rename</ListItemTitle></ListItemContent></ListItem>
      </Captioned>
      <Captioned caption="trailing icon">
        <ListItem><ListItemContent><ListItemTitle>Rename</ListItemTitle></ListItemContent><ArrowIcon /></ListItem>
      </Captioned>
      <Captioned caption="both icons with a description">
        <ListItem>
          <StarIcon />
          <ListItemContent>
            <ListItemTitle>Rename</ListItemTitle>
            <ListItemDescription>Change the name everyone sees</ListItemDescription>
          </ListItemContent>
          <ArrowIcon />
        </ListItem>
      </Captioned>
    </List>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'A disabled row, by native `disabled` and by `aria-disabled`, which only paints the state.' } },
  },
  render: () => (
    <List>
      <Captioned caption="disabled">
        <ListItem disabled>
          <StarIcon />
          <ListItemContent><ListItemTitle>Starred</ListItemTitle></ListItemContent>
        </ListItem>
      </Captioned>
      <Captioned caption="aria-disabled">
        <ListItem aria-disabled="true">
          <StarIcon />
          <ListItemContent><ListItemTitle>Starred</ListItemTitle></ListItemContent>
        </ListItem>
      </Captioned>
    </List>
  ),
};

export const Focus: Story = {
  parameters: { docs: { description: { story: 'A row focused from the keyboard shows its ring.' } } },
  play: async () => {
    await userEvent.tab();
  },
  render: () => (
    <ListItem><StarIcon /><ListItemContent><ListItemTitle>Starred</ListItemTitle></ListItemContent></ListItem>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: 'With `render`, the row is a link and keeps the same look.' } } },
  render: () => (
    <ListItem render={<a href="#docs" />}>
      <StarIcon />
      <ListItemContent><ListItemTitle>Documentation</ListItemTitle></ListItemContent>
      <ArrowIcon />
    </ListItem>
  ),
};

export const LongContent: Story = {
  parameters: {
    docs: { description: { story: 'A long title truncates and a long description clamps to one line; icons keep their size.' } },
  },
  render: () => (
    <ListItem>
      <StarIcon />
      <ListItemContent>
        <ListItemTitle>A title that is much longer than the row can show on a single line</ListItemTitle>
        <ListItemDescription>
          A description that runs on and on, well past the end of the row, so that it has to be clamped
        </ListItemDescription>
      </ListItemContent>
      <ArrowIcon />
    </ListItem>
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
    <List>
      <ListItem {...args}><ListItemContent><ListItemTitle>Open</ListItemTitle></ListItemContent></ListItem>
      <ListItem disabled onClick={args.onClick}>
        <ListItemContent><ListItemTitle>Locked</ListItemTitle></ListItemContent>
      </ListItem>
    </List>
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
    <ListItem><StarIcon /><ListItemContent><ListItemTitle>Starred</ListItemTitle></ListItemContent></ListItem>
  ),
};
