import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ActionVariant, Box, Button, MenuItemVariant } from '@workspace/ds';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Matrix } from '../support/matrix';
import { DropdownMenuSurface, MenuItemIcon } from '../support/menu';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['default', 'outline', 'secondary', 'ghost', 'subtle', 'destructive'] as const satisfies readonly ActionVariant[];
const SIZES = ['xs', 'sm', 'md', 'lg'] as const satisfies readonly Button.Size[];
const ITEM_VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];
const WIDTHS = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly Box.Width[];

const meta = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu.Trigger,
  tags: ['autodocs'],
  args: { variant: 'outline', children: 'Open' },
  argTypes: {
    variant: { control: 'select', options: VARIANTS, description: 'The paint of the trigger button.' },
    size: { control: 'inline-radio', options: SIZES, description: 'The control size of the trigger button.' },
    shape: { control: 'inline-radio', options: ['default', 'icon'], description: '`icon` is a square of the control height.' },
    flush: { control: 'select', options: ['x', 'start', 'end'], description: 'Pulls the trigger out by its inline padding.' },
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
} satisfies Meta<typeof DropdownMenu.Trigger>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The menu renders open so the screenshot captures its popup. The docs page renders it closed, because several
 * open popups would overlap there.
 */
const OPEN_POPUP = { screenshot: 'popup' } as const;

function GroupTitle({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <DropdownMenu.GroupLabel>
      <List.GroupLabel>{children}</List.GroupLabel>
    </DropdownMenu.GroupLabel>
  );
}

function CheckboxRow({ children, ...props }: DropdownMenu.CheckboxItem.Props): React.JSX.Element {
  return (
    <DropdownMenu.CheckboxItem {...props}>
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align="end">
        <DropdownMenu.CheckboxItemIndicator><Icon name="check" /></DropdownMenu.CheckboxItemIndicator>
      </List.ItemAddon>
    </DropdownMenu.CheckboxItem>
  );
}

function RadioRow({ children, ...props }: DropdownMenu.RadioItem.Props): React.JSX.Element {
  return (
    <DropdownMenu.RadioItem {...props}>
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align="end">
        <DropdownMenu.RadioItemIndicator><Icon name="check" /></DropdownMenu.RadioItemIndicator>
      </List.ItemAddon>
    </DropdownMenu.RadioItem>
  );
}

function SubmenuRow({ children, ...props }: DropdownMenu.SubmenuTrigger.Props): React.JSX.Element {
  return (
    <DropdownMenu.SubmenuTrigger {...props}>
      {children}
      <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
    </DropdownMenu.SubmenuTrigger>
  );
}

export const Demo: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A labelled group, a separator and a disabled item. Use the controls to change the trigger.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Group>
          <GroupTitle>My Account</GroupTitle>
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
          <DropdownMenu.Item>Billing</DropdownMenu.Item>
          <DropdownMenu.Item>Settings</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>GitHub</DropdownMenu.Item>
        <DropdownMenu.Item disabled>API</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every trigger size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['trigger']}>
      {(size) => (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger size={size}>Open</DropdownMenu.Trigger>
          <DropdownMenuSurface>
              <DropdownMenu.Item>Item</DropdownMenu.Item>
            </DropdownMenuSurface>
        </DropdownMenu.Root>
      )}
    </Matrix>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every trigger variant.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['trigger']}>
      {(variant) => (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger variant={variant}>Open</DropdownMenu.Trigger>
          <DropdownMenuSurface>
              <DropdownMenu.Item>Item</DropdownMenu.Item>
            </DropdownMenuSurface>
        </DropdownMenu.Root>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on the content takes a step of the box size scale; without it the menu matches its trigger.' } } },
  render: () => (
    <Matrix rows={WIDTHS} columns={['trigger']}>
      {(width) => (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>{width}</DropdownMenu.Trigger>
          <DropdownMenuSurface width={width}>
              <DropdownMenu.Item>Item</DropdownMenu.Item>
            </DropdownMenuSurface>
        </DropdownMenu.Root>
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
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} style={{ width: '16rem' }}>A trigger wider than the menu</DropdownMenu.Trigger>
      <DropdownMenuSurface width="anchor">
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const ItemVariants: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'An item is `ghost` (the default) or `destructive`, for an action that removes something.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        {ITEM_VARIANTS.map((variant) => (
          <DropdownMenu.Item key={variant} variant={variant}>{variant}</DropdownMenu.Item>
        ))}
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Shortcuts: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: '`DropdownMenu.Shortcut` sits at the end of its row.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Item>Profile<DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut></DropdownMenu.Item>
        <DropdownMenu.Item>Billing<DropdownMenu.Shortcut>⌘B</DropdownMenu.Shortcut></DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Log out<DropdownMenu.Shortcut>⇧⌘Q</DropdownMenu.Shortcut></DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Icons: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'An icon before the label; a destructive item takes the destructive color.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Item><MenuItemIcon name="user" />Profile</DropdownMenu.Item>
        <DropdownMenu.Item><MenuItemIcon name="settings" />Settings</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="destructive"><MenuItemIcon name="log-out" />Log out</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Descriptions: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: '`List.ItemContent` holds a `List.ItemTitle` and a `List.ItemDescription` in an item, between a leading and a trailing icon.' } },
  },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface width="md">
        <DropdownMenu.Item size="lg">
          <MenuItemIcon name="user" />
          <List.ItemContent>
            <List.ItemTitle>Profile</List.ItemTitle>
            <List.ItemDescription>Your name and photo</List.ItemDescription>
          </List.ItemContent>
          <List.ItemAddon><Icon name="chevron-right" /></List.ItemAddon>
        </DropdownMenu.Item>
        <DropdownMenu.Item size="lg">
          <MenuItemIcon name="settings" />
          <List.ItemContent>
            <List.ItemTitle>Settings</List.ItemTitle>
            <List.ItemDescription>Notifications and privacy</List.ItemDescription>
          </List.ItemContent>
          <List.ItemAddon><Icon name="chevron-right" /></List.ItemAddon>
        </DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Checkboxes: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'Checkbox items: checked, unchecked and disabled.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Group>
          <GroupTitle>Appearance</GroupTitle>
          <CheckboxRow defaultChecked>
            <List.ItemTitle>Status Bar</List.ItemTitle>
          </CheckboxRow>
          <CheckboxRow disabled>
            <List.ItemTitle>Activity Bar</List.ItemTitle>
          </CheckboxRow>
          <CheckboxRow><List.ItemTitle>Panel</List.ItemTitle></CheckboxRow>
        </DropdownMenu.Group>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const RadioGroup: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'Radio items choose one value inside a group.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Group>
          <GroupTitle>Panel Position</GroupTitle>
          <DropdownMenu.RadioGroup defaultValue="bottom">
            <RadioRow value="top">
              <List.ItemTitle>Top</List.ItemTitle>
            </RadioRow>
            <RadioRow value="bottom">
              <List.ItemTitle>Bottom</List.ItemTitle>
            </RadioRow>
            <RadioRow value="right">
              <List.ItemTitle>Right</List.ItemTitle>
            </RadioRow>
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Group>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Submenu: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'A sub trigger opens a nested menu to its side, to any depth.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Item>Team</DropdownMenu.Item>
        <DropdownMenu.SubmenuRoot defaultOpen={viewMode !== 'docs'}>
          <SubmenuRow>Invite users</SubmenuRow>
            <DropdownMenuSurface side="right" sideOffset={0} alignOffset={-3}>
              <DropdownMenu.Item>Email</DropdownMenu.Item>
              <DropdownMenu.Item>Message</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item>Advanced...</DropdownMenu.Item>
            </DropdownMenuSurface>
        </DropdownMenu.SubmenuRoot>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const IconTrigger: Story = {
  parameters: { docs: { description: { story: 'An icon trigger needs an `aria-label`.' } } },
  render: () => (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger shape="icon" variant="ghost" aria-label="More">
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenuSurface align="end">
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const Rtl: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'With `dir="rtl"` the menu, its checkable rows and its submenus mirror.' } } },
  render: (args, { viewMode }) => (
    <DropdownMenu.Root defaultOpen={viewMode !== 'docs'}>
      <DropdownMenu.Trigger {...args} dir="rtl">افتح القائمة</DropdownMenu.Trigger>
      <DropdownMenuSurface align="end" dir="rtl">
        <DropdownMenu.Group>
          <GroupTitle>عرض</GroupTitle>
          <CheckboxRow defaultChecked>
            <List.ItemTitle>شريط الحالة</List.ItemTitle>
          </CheckboxRow>
          <CheckboxRow><List.ItemTitle>اللوحة</List.ItemTitle></CheckboxRow>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="destructive">تسجيل الخروج</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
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
    <DropdownMenu.Root>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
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
    <DropdownMenu.Root>
      <DropdownMenu.Trigger {...args} />
      <DropdownMenuSurface>
        <DropdownMenu.Item variant="ghost">ghost</DropdownMenu.Item>
        <DropdownMenu.Item variant="destructive">destructive</DropdownMenu.Item>
      </DropdownMenuSurface>
    </DropdownMenu.Root>
  ),
};

export const TriggerButtonTypes: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger is `type="button"` unless the caller passes a `type`, also with a custom `render`. Runs only under Vitest.' } } },
  play: async ({ canvasElement }) => {
    const types = Array.from(canvasElement.querySelectorAll('button'), (button) => button.type);
    await expect(types).toEqual(['button', 'submit', 'reset', 'button']);
  },
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {([undefined, 'submit', 'reset'] as const).map((type) => (
        <DropdownMenu.Root key={String(type)}>
          <DropdownMenu.Trigger type={type}>{type ?? 'default'}</DropdownMenu.Trigger>
        </DropdownMenu.Root>
      ))}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<button />}>custom</DropdownMenu.Trigger>
      </DropdownMenu.Root>
    </div>
  ),
};
