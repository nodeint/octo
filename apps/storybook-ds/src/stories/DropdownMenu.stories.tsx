import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ActionVariant, BoxSize, ButtonSize, MenuItemVariant } from '@workspace/ds';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemAddon,
  DropdownMenuItemContent,
  DropdownMenuItemDescription,
  DropdownMenuItemIcon,
  DropdownMenuItemTitle,
  DropdownMenuLabel,
  DropdownMenuPopup,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubPopup,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['default', 'outline', 'secondary', 'ghost', 'muted', 'destructive'] as const satisfies readonly ActionVariant[];
const SIZES = ['xs', 'sm', 'md', 'lg'] as const satisfies readonly ButtonSize[];
const ITEM_VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];
const WIDTHS = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly BoxSize[];

const meta = {
  title: 'Components/DropdownMenu',
  component: DropdownMenuTrigger,
  tags: ['autodocs'],
  args: { variant: 'outline', children: 'Open' },
  argTypes: {
    variant: { control: 'select', options: VARIANTS, description: 'The paint of the trigger button.' },
    size: { control: 'inline-radio', options: SIZES, description: 'The control size of the trigger button.' },
    shape: { control: 'inline-radio', options: ['default', 'icon'], description: '`icon` is a square of the control height.' },
    nativeButton: { table: { disable: true } },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
    tone: { table: { disable: true } },
    emphasis: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A menu of actions that opens from a button. Use it for a short list of commands; use `Select` to pick a value '
          + 'and `ContextMenu` for a menu that opens on right click.',
      },
    },
  },
} satisfies Meta<typeof DropdownMenuTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The menu renders open so the screenshot captures its popup. The docs page renders it closed, because several
 * open popups would overlap there.
 */
const OPEN_POPUP = { screenshot: 'popup' } as const;

export const Demo: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A labelled group, a separator and a disabled item. Use the controls to change the trigger.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every trigger size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['trigger']}>
      {(size) => (
        <DropdownMenu>
          <DropdownMenuTrigger size={size}>Open</DropdownMenuTrigger>
          <DropdownMenuPopup>
            <DropdownMenuContent>
              <DropdownMenuItem>Item</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPopup>
        </DropdownMenu>
      )}
    </Matrix>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every trigger variant.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['trigger']}>
      {(variant) => (
        <DropdownMenu>
          <DropdownMenuTrigger variant={variant}>Open</DropdownMenuTrigger>
          <DropdownMenuPopup>
            <DropdownMenuContent>
              <DropdownMenuItem>Item</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPopup>
        </DropdownMenu>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on the content takes a step of the box size scale; without it the menu matches its trigger.' } } },
  render: () => (
    <Matrix rows={WIDTHS} columns={['trigger']}>
      {(width) => (
        <DropdownMenu>
          <DropdownMenuTrigger>{width}</DropdownMenuTrigger>
          <DropdownMenuPopup>
            <DropdownMenuContent width={width}>
              <DropdownMenuItem>Item</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPopup>
        </DropdownMenu>
      )}
    </Matrix>
  ),
};

export const AnchorWidth: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: '`width="anchor"` makes the menu as wide as its trigger, never narrower than the `sm` step.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} style={{ width: '16rem' }}>A trigger wider than the menu</DropdownMenuTrigger>
      <DropdownMenuPopup><DropdownMenuContent width="anchor">
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const ItemVariants: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'An item is `ghost` (the default) or `destructive`, for an action that removes something.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        {ITEM_VARIANTS.map((variant) => (
          <DropdownMenuItem key={variant} variant={variant}>{variant}</DropdownMenuItem>
        ))}
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Shortcuts: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: '`DropdownMenuShortcut` sits at the end of its row.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuItem>Profile<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem>Billing<DropdownMenuShortcut>⌘B</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Log out<DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut></DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Icons: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'An icon before the label; a destructive item takes the destructive color.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuItem><DropdownMenuItemIcon name="user" />Profile</DropdownMenuItem>
        <DropdownMenuItem><DropdownMenuItemIcon name="settings" />Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive"><DropdownMenuItemIcon name="log-out" />Log out</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Descriptions: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: '`DropdownMenuItemContent` holds a `DropdownMenuItemTitle` and a `DropdownMenuItemDescription` in an item, between a leading and a trailing icon.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent width="md">
        <DropdownMenuItem size="lg">
          <DropdownMenuItemIcon name="user" />
          <DropdownMenuItemContent>
            <DropdownMenuItemTitle>Profile</DropdownMenuItemTitle>
            <DropdownMenuItemDescription>Your name and photo</DropdownMenuItemDescription>
          </DropdownMenuItemContent>
          <DropdownMenuItemAddon><Icon name="chevron-right" /></DropdownMenuItemAddon>
        </DropdownMenuItem>
        <DropdownMenuItem size="lg">
          <DropdownMenuItemIcon name="settings" />
          <DropdownMenuItemContent>
            <DropdownMenuItemTitle>Settings</DropdownMenuItemTitle>
            <DropdownMenuItemDescription>Notifications and privacy</DropdownMenuItemDescription>
          </DropdownMenuItemContent>
          <DropdownMenuItemAddon><Icon name="chevron-right" /></DropdownMenuItemAddon>
        </DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Checkboxes: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'Checkbox items: checked, unchecked and disabled.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>
            <DropdownMenuItemTitle>Status Bar</DropdownMenuItemTitle>
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem disabled>
            <DropdownMenuItemTitle>Activity Bar</DropdownMenuItemTitle>
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem><DropdownMenuItemTitle>Panel</DropdownMenuItemTitle></DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const RadioGroup: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'Radio items choose one value inside a group.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
          <DropdownMenuRadioGroup defaultValue="bottom">
            <DropdownMenuRadioItem value="top">
              <DropdownMenuItemTitle>Top</DropdownMenuItemTitle>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bottom">
              <DropdownMenuItemTitle>Bottom</DropdownMenuItemTitle>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="right">
              <DropdownMenuItemTitle>Right</DropdownMenuItemTitle>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Submenu: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'A sub trigger opens a nested menu to its side, to any depth.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuItem>Team</DropdownMenuItem>
        <DropdownMenuSub defaultOpen={viewMode !== 'docs'}>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubPopup><DropdownMenuContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
              <DropdownMenuItem>Message</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Advanced...</DropdownMenuItem>
            </DropdownMenuContent></DropdownMenuSubPopup>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const IconTrigger: Story = {
  parameters: { docs: { description: { story: 'An icon trigger needs an `aria-label`.' } } },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger shape="icon" variant="ghost" aria-label="More">
        <Icon name="more-horizontal" />
      </DropdownMenuTrigger>
      <DropdownMenuPopup align="end"><DropdownMenuContent>
        <DropdownMenuItem>Edit</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const Rtl: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'With `dir="rtl"` the menu, its checkable rows and its submenus mirror.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu defaultOpen={viewMode !== 'docs'}>
      <DropdownMenuTrigger {...args} dir="rtl">افتح القائمة</DropdownMenuTrigger>
      <DropdownMenuPopup align="end" dir="rtl"><DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>عرض</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>
            <DropdownMenuItemTitle>شريط الحالة</DropdownMenuItemTitle>
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem><DropdownMenuItemTitle>اللوحة</DropdownMenuItemTitle></DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">تسجيل الخروج</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const OpensOnClick: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Clicking the trigger opens the menu and picking an item closes it.' } } },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open' }));
    await userEvent.click(await body.findByRole('menuitem', { name: 'Profile' }));
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
  },
  render: (args) => (
    <DropdownMenu>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};

export const HoverPaintsItem: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Hovering an item fills it. The check runs only under Vitest, which has a real pointer.' } },
  },
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open' }));
    const items = [await body.findByRole('menuitem', { name: 'ghost' }), body.getByRole('menuitem', { name: 'destructive' })];
    for (const item of items) {
      const rest = getComputedStyle(item).backgroundColor;
      await pointer.hover(item);
      await waitFor(() => expect(getComputedStyle(item).backgroundColor).not.toBe(rest));
    }
  },
  render: (args) => (
    <DropdownMenu>
      <DropdownMenuTrigger {...args} />
      <DropdownMenuPopup><DropdownMenuContent>
        <DropdownMenuItem variant="ghost">ghost</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">destructive</DropdownMenuItem>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  ),
};
