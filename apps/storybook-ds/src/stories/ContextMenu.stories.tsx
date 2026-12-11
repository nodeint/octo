import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MenuItemVariant } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { ContextMenu } from '@workspace/ds/context-menu';
import { Icon } from '@workspace/ds/icon';
import { Kbd } from '@workspace/ds/kbd';
import { List } from '@workspace/ds/list';
import * as React from 'react';
import { expect, fireEvent, waitFor, within } from 'storybook/test';

import { MenuItemIcon } from '../support/menu';

const ITEM_VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];
const TRIGGER_NAME = 'Right click here';
const POINTER_OFFSET = 16;

const meta = {
  title: 'Components/ContextMenu',
  component: ContextMenu.Trigger,
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    render: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    screenshot: 'popup',
    docs: {
      description: {
        component:
          'A menu that opens at the pointer on right click or long press. Use it for secondary actions on an area; '
          + 'use `DropdownMenu` for a menu that opens from a button.',
      },
    },
  },
} satisfies Meta<typeof ContextMenu.Trigger>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Right-clicks the trigger area so the menu is open when the story is captured. */
const openOnRightClick: Story['play'] = async ({ canvasElement }) => {
  const area = within(canvasElement).getByText(TRIGGER_NAME);
  const { left, top } = area.getBoundingClientRect();
  void fireEvent.contextMenu(area, { clientX: left + POINTER_OFFSET, clientY: top + POINTER_OFFSET });
  await waitFor(() => expect(within(canvasElement.ownerDocument.body).getByRole('menu')).toBeVisible());
};

function Area({ children, ...props }: React.ComponentProps<typeof ContextMenu.Trigger>): React.JSX.Element {
  return (
    <ContextMenu.Trigger render={<Box bordered p="xl" radius="md" />} {...props}>
      {children ?? TRIGGER_NAME}
    </ContextMenu.Trigger>
  );
}

function Surface({ children, width, dir }: {
  children: React.ReactNode
  width?: ContextMenu.Content.Props['width']
  dir?: 'ltr' | 'rtl'
}): React.JSX.Element {
  return (
    <ContextMenu.Portal>
      <ContextMenu.Positioner>
        <ContextMenu.Popup dir={dir}>
          <ContextMenu.Content width={width}>{children}</ContextMenu.Content>
        </ContextMenu.Popup>
      </ContextMenu.Positioner>
    </ContextMenu.Portal>
  );
}

function GroupTitle({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <ContextMenu.GroupLabel>
      <List.GroupLabel>{children}</List.GroupLabel>
    </ContextMenu.GroupLabel>
  );
}

function Shortcut({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <ContextMenu.Shortcut>
      <Kbd.Root>{children}</Kbd.Root>
    </ContextMenu.Shortcut>
  );
}

type CheckboxRowProps = ContextMenu.CheckboxItem.Props & { indicatorAlign?: 'start' | 'end' };

function CheckboxRow({ children, indicatorAlign = 'end', ...props }: CheckboxRowProps): React.JSX.Element {
  return (
    <ContextMenu.CheckboxItem {...props}>
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align={indicatorAlign}>
        <ContextMenu.CheckboxItemIndicator><Icon name="check" /></ContextMenu.CheckboxItemIndicator>
      </List.ItemAddon>
    </ContextMenu.CheckboxItem>
  );
}

function RadioRow({ children, ...props }: ContextMenu.RadioItem.Props): React.JSX.Element {
  return (
    <ContextMenu.RadioItem {...props}>
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align="end">
        <ContextMenu.RadioItemIndicator><Icon name="check" /></ContextMenu.RadioItemIndicator>
      </List.ItemAddon>
    </ContextMenu.RadioItem>
  );
}

function SubmenuRow({ children, ...props }: ContextMenu.SubmenuTrigger.Props): React.JSX.Element {
  return (
    <ContextMenu.SubmenuTrigger {...props}>
      {children}
      <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
    </ContextMenu.SubmenuTrigger>
  );
}

export const Demo: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Right click the area. It composes icons, titles with descriptions, shortcuts, checkbox and radio groups, '
          + 'a submenu, and a destructive item. A disabled item stays in the list but cannot be picked.',
      },
    },
  },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface width="md">
          <ContextMenu.Group>
            <ContextMenu.Item>
              <MenuItemIcon name="arrow-left" />
              <List.ItemContent><List.ItemTitle>Back</List.ItemTitle></List.ItemContent>
              <Shortcut>⌘[</Shortcut>
            </ContextMenu.Item>
            <ContextMenu.Item disabled>
              <MenuItemIcon name="arrow-right" />
              <List.ItemContent><List.ItemTitle>Forward</List.ItemTitle></List.ItemContent>
              <Shortcut>⌘]</Shortcut>
            </ContextMenu.Item>
            <ContextMenu.Item>
              <MenuItemIcon name="refresh-cw" />
              <List.ItemContent><List.ItemTitle>Reload</List.ItemTitle></List.ItemContent>
              <Shortcut>⌘R</Shortcut>
            </ContextMenu.Item>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.SubmenuRoot>
            <SubmenuRow>
              <MenuItemIcon name="copy" />
              <List.ItemContent>
                <List.ItemTitle>Share</List.ItemTitle>
              </List.ItemContent>
            </SubmenuRow>
            <Surface>
                <ContextMenu.Item>
                  <List.ItemTitle>Copy link</List.ItemTitle>
                </ContextMenu.Item>
                <ContextMenu.Item>
                  <List.ItemTitle>Email</List.ItemTitle>
                </ContextMenu.Item>
              </Surface>
          </ContextMenu.SubmenuRoot>
          <ContextMenu.Separator />
          <ContextMenu.Group>
            <CheckboxRow indicatorAlign='start' defaultChecked>
              <List.ItemTitle>Show Bookmarks Bar</List.ItemTitle>
            </CheckboxRow>
            <CheckboxRow indicatorAlign='start'><List.ItemTitle>Show Full URLs</List.ItemTitle></CheckboxRow>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive">
            <MenuItemIcon name="trash" />
            <List.ItemContent><List.ItemTitle>Clear history</List.ItemTitle></List.ItemContent>
          </ContextMenu.Item>
        </Surface>
    </ContextMenu.Root>
  ),
};

export const ItemVariants: Story = {
  parameters: {
    docs: { description: { story: 'An item is `ghost` (the default) or `destructive`, for an action that removes something.' } },
  },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        {ITEM_VARIANTS.map((variant) => (
          <ContextMenu.Item key={variant} variant={variant}>{variant}</ContextMenu.Item>
        ))}
      </Surface>
    </ContextMenu.Root>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on the content takes a step of the box size scale; without it the menu is as wide as its items.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface width="sm">
          <ContextMenu.Item>
            <List.ItemTitle>
              Back
            </List.ItemTitle>
          </ContextMenu.Item>
          <ContextMenu.Item>
            <List.ItemTitle>
              Reload
            </List.ItemTitle>
          </ContextMenu.Item>
        </Surface>
    </ContextMenu.Root>
  ),
};

export const Shortcuts: Story = {
  parameters: { docs: { description: { story: '`ContextMenu.Shortcut` sits at the end of its row.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        <ContextMenu.Item>Back<Shortcut>⌘[</Shortcut></ContextMenu.Item>
        <ContextMenu.Item disabled>Forward<Shortcut>⌘]</Shortcut></ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item>Save<Shortcut>⌘S</Shortcut></ContextMenu.Item>
      </Surface>
    </ContextMenu.Root>
  ),
};

export const Groups: Story = {
  parameters: { docs: { description: { story: 'Labelled groups divided by separators.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
          <ContextMenu.Group>
            <GroupTitle>File</GroupTitle>
            <ContextMenu.Item>
              <List.ItemContent>
                <List.ItemTitle>
                  New File
                </List.ItemTitle>
              </List.ItemContent>
              <Shortcut>⌘N</Shortcut>
            </ContextMenu.Item>
            <ContextMenu.Item>
              <List.ItemContent>
                <List.ItemTitle>
                  Open File
                </List.ItemTitle>
              </List.ItemContent>
              <Shortcut>⌘O</Shortcut>
            </ContextMenu.Item>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.Group>
            <GroupTitle>Edit</GroupTitle>
            <ContextMenu.Item>
              <List.ItemContent>
                <List.ItemTitle>
                  Undo
                </List.ItemTitle>
              </List.ItemContent>
              <Shortcut>⌘Z</Shortcut></ContextMenu.Item>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive">
            <List.ItemContent>
              <List.ItemTitle>
                Delete
              </List.ItemTitle>
            </List.ItemContent>
            <Shortcut>⌫</Shortcut>
          </ContextMenu.Item>
        </Surface>
    </ContextMenu.Root>
  ),
};

export const Icons: Story = {
  parameters: { docs: { description: { story: 'An icon before the label; a destructive item takes the destructive color.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        <ContextMenu.Item><MenuItemIcon name="copy" />Copy</ContextMenu.Item>
        <ContextMenu.Item><MenuItemIcon name="scissors" />Cut</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="destructive"><MenuItemIcon name="trash" />Delete</ContextMenu.Item>
      </Surface>
    </ContextMenu.Root>
  ),
};

export const Checkboxes: Story = {
  parameters: { docs: { description: { story: 'Checkbox items: checked and unchecked.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        <CheckboxRow defaultChecked>
          <List.ItemTitle>Show Bookmarks Bar</List.ItemTitle>
        </CheckboxRow>
        <CheckboxRow><List.ItemTitle>Show Full URLs</List.ItemTitle></CheckboxRow>
      </Surface>
    </ContextMenu.Root>
  ),
};

export const RadioGroup: Story = {
  parameters: { docs: { description: { story: 'Radio items choose one value inside each group.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        <ContextMenu.Group>
          <GroupTitle>Theme</GroupTitle>
          <ContextMenu.RadioGroup defaultValue="light">
            <RadioRow value="light">
              <List.ItemTitle>Light</List.ItemTitle>
            </RadioRow>
            <RadioRow value="dark"><List.ItemTitle>Dark</List.ItemTitle></RadioRow>
          </ContextMenu.RadioGroup>
        </ContextMenu.Group>
      </Surface>
    </ContextMenu.Root>
  ),
};

export const Submenu: Story = {
  parameters: { docs: { description: { story: 'A sub trigger opens a nested menu to its side.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu.Root>
      <Area />
      <Surface>
        <ContextMenu.Item>Copy<Shortcut>⌘C</Shortcut></ContextMenu.Item>
        <ContextMenu.SubmenuRoot>
          <SubmenuRow>More Tools</SubmenuRow>
          <Surface>
            <ContextMenu.Item>Save Page...</ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.Item variant="destructive">Delete</ContextMenu.Item>
          </Surface>
        </ContextMenu.SubmenuRoot>
      </Surface>
    </ContextMenu.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'With `dir="rtl"` the menu and its checkable rows mirror.' } } },
  play: async (context) => {
    await openOnRightClick(context);
  },
  render: () => (
    <ContextMenu.Root>
      <Area dir="rtl">{TRIGGER_NAME}</Area>
      <Surface dir="rtl">
        <CheckboxRow defaultChecked>
          <List.ItemTitle>إظهار الإشارات المرجعية</List.ItemTitle>
        </CheckboxRow>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="destructive">حذف</ContextMenu.Item>
      </Surface>
    </ContextMenu.Root>
  ),
};
