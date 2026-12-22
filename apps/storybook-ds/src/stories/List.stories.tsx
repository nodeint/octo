import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MenuItemVariant, OmitFromUnion } from '@workspace/ds';
import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { List } from '@workspace/ds/list';
import { Separator } from '@workspace/ds/separator';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const SIZES = ['sm', 'md', 'lg'] as const;
/** The button that fills the addon of each row size: one control step below the row. */
const ADDON_BUTTON_SIZES = { sm: 'xs', md: 'sm', lg: 'md' } as const;
const VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];
/** The widths of one list inside a matrix cell. */
const CELL_WIDTHS = { narrow: '7rem', wide: '9rem', described: '15rem' } as const;

type IconName = List.Icon.Props['name'];

type Entry = Readonly<{ icon: IconName, title: string, description: string }>;

const PAGES: readonly Entry[] = [
  { icon: 'home', title: 'Home', description: 'What changed since your last visit' },
  { icon: 'inbox', title: 'Inbox', description: 'Mentions and replies' },
  { icon: 'star', title: 'Starred', description: 'Pages you pinned to the top' },
  { icon: 'settings', title: 'Settings', description: 'Members, billing and access' },
];

const PAIR_OF_PAGES = PAGES.filter((page) => page.icon === 'home' || page.icon === 'inbox');

/** One row per page, with a leading icon; `lg` rows also show the description. */
function PageRows(props: OmitFromUnion<List.ItemButton.Props, 'children'>): React.JSX.Element {
  return (
    <>
      {PAGES.map((page) => (
        <List.ItemButton key={page.title} {...props}>
          <List.Icon name={page.icon} />
          <List.ItemContent>
            <List.ItemTitle>{page.title}</List.ItemTitle>
            {props.size === 'lg' && <List.ItemDescription>{page.description}</List.ItemDescription>}
          </List.ItemContent>
        </List.ItemButton>
      ))}
    </>
  );
}

/** A row that is only an icon and a title. */
function CommandRow({ icon, children, ...props }: List.ItemButton.Props & { icon: IconName }): React.JSX.Element {
  return (
    <List.ItemButton {...props}>
      <List.Icon name={icon} />
      <List.ItemContent><List.ItemTitle>{children}</List.ItemTitle></List.ItemContent>
    </List.ItemButton>
  );
}

const meta = {
  title: 'Components/List',
  component: List.ItemButton,
  tags: ['autodocs'],
  args: { variant: 'ghost', size: 'md' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: '`ghost` is a plain row; `destructive` marks one that removes something.',
    },
    size: { control: 'inline-radio', options: SIZES, description: 'The height, inset, gap and radius of a row.' },
    active: { control: 'boolean', description: 'Marks the row for the page the user is on.' },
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
          'A column of pressable rows, each with an optional leading icon, a title with an optional description, and '
          + 'an optional trailing addon. Use it for a short list of commands or links outside a menu; inside a menu, '
          + 'put `List.ItemContent` in a `DropdownMenu.Item`. Use `Item` for a row that is a surface with media and '
          + 'actions.',
      },
    },
  },
} satisfies Meta<typeof List.ItemButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'lg' },
  parameters: { docs: { description: { story: 'A list of pages. The controls apply to every row.' } } },
  render: (args) => (
    <List.Root>
      <PageRows {...args} />
    </List.Root>
  ),
};

export const Variants: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Both paints in a list: plain rows and rows that mark a removal.' } },
  },
  render: () => (
    <Matrix rows={['list']} columns={VARIANTS}>
      {(_row, variant) => (
        <List.Root width="sm">
          <CommandRow variant={variant} icon="file">Archive page</CommandRow>
          <CommandRow variant={variant} icon="folder">Remove folder</CommandRow>
          <CommandRow variant={variant} icon="trash">Empty trash</CommandRow>
        </List.Root>
      )}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'The same list in every row size; `lg` has room for a description.' } },
  },
  render: () => (
    <Matrix rows={['list']} columns={SIZES}>
      {(_row, size) => (
        <div style={{ width: size === 'lg' ? CELL_WIDTHS.described : CELL_WIDTHS.narrow }}>
          <List.Root>
            <PageRows size={size} />
          </List.Root>
        </div>
      )}
    </Matrix>
  ),
};

export const Active: Story = {
  parameters: {
    docs: { description: { story: 'The `active` row is the current page: it takes the selected paint and `aria-current`.' } },
  },
  render: () => (
    <List.Root>
      <CommandRow icon="home">Home</CommandRow>
      <CommandRow icon="inbox" active>Inbox</CommandRow>
      <CommandRow icon="star">Starred</CommandRow>
    </List.Root>
  ),
};

export const Disabled: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'A disabled row among enabled ones, by native `disabled` and by `aria-disabled`, which only paints the state.',
      },
    },
  },
  render: () => (
    <Matrix rows={['list']} columns={['disabled', 'aria-disabled'] as const}>
      {(_row, way) => (
        <List.Root width="xs">
          <CommandRow icon="copy">Duplicate</CommandRow>
          <CommandRow icon="pencil" {...(way === 'disabled' ? { disabled: true } : { 'aria-disabled': true })}>
            Rename
          </CommandRow>
          <CommandRow icon="download">Export</CommandRow>
        </List.Root>
      )}
    </Matrix>
  ),
};

export const Focus: Story = {
  parameters: { docs: { description: { story: 'A row focused from the keyboard shows its ring.' } } },
  play: async () => {
    await userEvent.tab();
  },
  render: () => (
    <List.Root>
      <PageRows />
    </List.Root>
  ),
};

export const RevealOnHover: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'An addon with `revealOnHover` stays hidden until its row is hovered or holds focus, or its menu is open. The check runs only under Vitest, which has a real pointer.',
      },
    },
  },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    const action = canvas.getByRole('button', { name: 'More options for Starred' });
    const addonOpacity = (): string => {
      const addon = action.closest('[data-list="item-addon"]');
      if (addon === null) throw new Error('The action is not in a List.ItemAddon.');
      return getComputedStyle(addon).opacity;
    };
    await expect(addonOpacity()).toBe('0');
    await pointer.hover(canvas.getByRole('button', { name: 'Starred' }));
    await waitFor(() => expect(addonOpacity()).toBe('1'));
  },
  render: () => (
    <List.Root>
      {PAGES.map((page) => (
        <List.Item key={page.title}>
          <List.Icon name={page.icon} />
          <List.ItemContent>
            <List.ItemTitle><List.ItemTrigger>{page.title}</List.ItemTrigger></List.ItemTitle>
          </List.ItemContent>
          <List.ItemAddon revealOnHover>
            <Button shape="icon" size="sm" variant="ghost" aria-label={`More options for ${page.title}`}>
              <List.Icon name="more-horizontal" />
            </Button>
          </List.ItemAddon>
        </List.Item>
      ))}
    </List.Root>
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
        <div style={{ width: CELL_WIDTHS.wide }}>
          <List.Root>
            {PAIR_OF_PAGES.map((page, index) => (
              <List.Item key={page.title} size={size} active={index === 0}>
                {position !== 'End' && <List.Icon name={page.icon} />}
                <List.ItemContent>
                  <List.ItemTitle><List.ItemTrigger>{page.title}</List.ItemTrigger></List.ItemTitle>
                </List.ItemContent>
                {position !== 'Start' && (
                  <List.ItemAddon align="end">
                    <Button shape="icon" size={ADDON_BUTTON_SIZES[size]} variant="outline" aria-label={`More options for ${page.title}`}>
                      <List.Icon name="more-horizontal" />
                    </Button>
                  </List.ItemAddon>
                )}
              </List.Item>
            ))}
          </List.Root>
        </div>
      )}
    </Matrix>
  ),
};

export const WithTrigger: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'In a list of `List.Item` rows, each `List.ItemTrigger` covers its row and the trailing button acts on its own.',
      },
    },
  },
  render: () => (
    <List.Root>
      {PAGES.map((page) => (
        <List.Item key={page.title} size="lg">
          <List.Icon name={page.icon} />
          <List.ItemContent>
            <List.ItemTitle><List.ItemTrigger>{page.title}</List.ItemTrigger></List.ItemTitle>
            <List.ItemDescription>{page.description}</List.ItemDescription>
          </List.ItemContent>
          <List.ItemAddon>
            <Button shape="icon" variant="ghost" aria-label={`More options for ${page.title}`}>
              <List.Icon name="more-horizontal" />
            </Button>
          </List.ItemAddon>
        </List.Item>
      ))}
    </List.Root>
  ),
};

export const Groups: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A `List.Group` is named by its `List.GroupLabel`; its header can hold a button in `List.GroupHeaderActions`.',
      },
    },
  },
  render: () => (
    <List.Root gap="sm">
      <List.Group aria-labelledby="list-favorites">
        <List.GroupHeader>
          <List.GroupLabel id="list-favorites">Favorites</List.GroupLabel>
        </List.GroupHeader>
        <CommandRow icon="star">Roadmap</CommandRow>
        <CommandRow icon="star">Release notes</CommandRow>
      </List.Group>
      <List.Group aria-labelledby="list-projects">
        <List.GroupHeader>
          <List.GroupLabel id="list-projects">Projects</List.GroupLabel>
          <List.GroupHeaderActions>
            <Button shape="icon" size="sm" variant="ghost" aria-label="New project">
              <List.Icon name="plus" />
            </Button>
          </List.GroupHeaderActions>
        </List.GroupHeader>
        <List.ItemButton>
          <List.Icon name="folder" />
          <List.ItemContent><List.ItemTitle>Design system</List.ItemTitle></List.ItemContent>
          <List.ItemAddon><Badge>12</Badge></List.ItemAddon>
        </List.ItemButton>
        <CommandRow icon="folder">Website</CommandRow>
      </List.Group>
    </List.Root>
  ),
};

export const PopupContent: Story = {
  parameters: {
    docs: {
      description: { story: '`List.PopupContent` is the elevated surface of a menu, select or combobox popup around the rows.' },
    },
  },
  render: () => (
    <List.PopupContent>
      <List.Group aria-labelledby="list-page-actions">
        <List.GroupHeader>
          <List.GroupLabel id="list-page-actions">Page</List.GroupLabel>
        </List.GroupHeader>
        <CommandRow icon="pencil">Rename</CommandRow>
        <CommandRow icon="copy">Duplicate</CommandRow>
      </List.Group>
      <Separator />
      <CommandRow icon="trash" variant="destructive">Delete</CommandRow>
    </List.PopupContent>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: 'With `render`, each row is a link and keeps the same look.' } } },
  render: () => (
    <List.Root render={<nav aria-label="Resources" />}>
      <CommandRow icon="book" render={<a href="#docs" />}>Documentation</CommandRow>
      <CommandRow icon="history" render={<a href="#changelog" />}>Changelog</CommandRow>
      <CommandRow icon="circle-help" render={<a href="#support" />}>Support</CommandRow>
    </List.Root>
  ),
};

export const LongContent: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Among short rows, a long title truncates and a long description clamps to one line; addons keep their size.',
      },
    },
  },
  render: () => (
    <List.Root>
      <CommandRow size="lg" icon="file-text">Notes</CommandRow>
      <List.ItemButton size="lg">
        <List.Icon name="file-text" />
        <List.ItemContent>
          <List.ItemTitle>A title that is much longer than the row can show on a single line</List.ItemTitle>
          <List.ItemDescription>
            A description that runs on and on, well past the end of the row, so that it has to be clamped
          </List.ItemDescription>
        </List.ItemContent>
        <List.ItemAddon><List.Icon name="chevron-right" /></List.ItemAddon>
      </List.ItemButton>
      <CommandRow size="lg" icon="file-text">Drafts</CommandRow>
    </List.Root>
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
      <CommandRow {...args} icon="folder">Open</CommandRow>
      <CommandRow icon="key-round" disabled onClick={args.onClick}>Locked</CommandRow>
    </List.Root>
  ),
};

export const HoverPaintsRow: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Hovering a row fills that row only. The check runs only under Vitest, which has a real pointer.' } },
  },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    const row = canvas.getByRole('button', { name: 'Starred' });
    const rest = getComputedStyle(row).backgroundColor;
    await pointer.hover(row);
    await waitFor(() => expect(getComputedStyle(row).backgroundColor).not.toBe(rest));
  },
  render: () => (
    <List.Root>
      <PageRows />
    </List.Root>
  ),
};
