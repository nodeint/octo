import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MenuItemVariant } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuItemContent,
  ContextMenuItemIcon,
  ContextMenuItemTitle,
  ContextMenuLabel,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@workspace/ds/context-menu';
import * as React from 'react';
import { expect, fireEvent, waitFor, within } from 'storybook/test';

const ITEM_VARIANTS = ['ghost', 'destructive'] as const satisfies readonly MenuItemVariant[];
const TRIGGER_NAME = 'Right click here';
const POINTER_OFFSET = 16;

const meta = {
  title: 'Components/ContextMenu',
  component: ContextMenuTrigger,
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
} satisfies Meta<typeof ContextMenuTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Right-clicks the trigger area so the menu is open when the story is captured. */
const openOnRightClick: Story['play'] = async ({ canvasElement }) => {
  const area = within(canvasElement).getByText(TRIGGER_NAME);
  const { left, top } = area.getBoundingClientRect();
  void fireEvent.contextMenu(area, { clientX: left + POINTER_OFFSET, clientY: top + POINTER_OFFSET });
  await waitFor(() => expect(within(canvasElement.ownerDocument.body).getByRole('menu')).toBeVisible());
};

function Area({ children, ...props }: React.ComponentProps<typeof ContextMenuTrigger>): React.JSX.Element {
  return (
    <ContextMenuTrigger render={<Box bordered p="xl" radius="md" />} {...props}>
      {children ?? TRIGGER_NAME}
    </ContextMenuTrigger>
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
    <ContextMenu>
      <Area />
      <ContextMenuPopup>
        <ContextMenuContent width="md">
          <ContextMenuGroup>
            <ContextMenuItem>
              <ContextMenuItemIcon name="arrow-left" />
              <ContextMenuItemContent><ContextMenuItemTitle>Back</ContextMenuItemTitle></ContextMenuItemContent>
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              <ContextMenuItemIcon name="arrow-right" />
              <ContextMenuItemContent><ContextMenuItemTitle>Forward</ContextMenuItemTitle></ContextMenuItemContent>
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <ContextMenuItemIcon name="refresh-cw" />
              <ContextMenuItemContent><ContextMenuItemTitle>Reload</ContextMenuItemTitle></ContextMenuItemContent>
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <ContextMenuItemIcon name="copy" />
              <ContextMenuItemContent>
                <ContextMenuItemTitle>Share</ContextMenuItemTitle>
              </ContextMenuItemContent>
            </ContextMenuSubTrigger>
            <ContextMenuSubPopup>
              <ContextMenuContent>
                <ContextMenuItem>
                  <ContextMenuItemTitle>Copy link</ContextMenuItemTitle>
                </ContextMenuItem>
                <ContextMenuItem>
                  <ContextMenuItemTitle>Email</ContextMenuItemTitle>
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenuSubPopup>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem checkIndicatorAlign='start' defaultChecked>
              <ContextMenuItemTitle>Show Bookmarks Bar</ContextMenuItemTitle>
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checkIndicatorAlign='start'><ContextMenuItemTitle>Show Full URLs</ContextMenuItemTitle></ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">
            <ContextMenuItemIcon name="trash" />
            <ContextMenuItemContent><ContextMenuItemTitle>Clear history</ContextMenuItemTitle></ContextMenuItemContent>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenuPopup>
    </ContextMenu>
  ),
};

export const ItemVariants: Story = {
  parameters: {
    docs: { description: { story: 'An item is `ghost` (the default) or `destructive`, for an action that removes something.' } },
  },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        {ITEM_VARIANTS.map((variant) => (
          <ContextMenuItem key={variant} variant={variant}>{variant}</ContextMenuItem>
        ))}
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on the content takes a step of the box size scale; without it the menu is as wide as its items.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup>
        <ContextMenuContent width="sm">
          <ContextMenuItem>
            <ContextMenuItemTitle>
              Back
            </ContextMenuItemTitle>
          </ContextMenuItem>
          <ContextMenuItem>
            <ContextMenuItemTitle>
              Reload
            </ContextMenuItemTitle>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Shortcuts: Story = {
  parameters: { docs: { description: { story: '`ContextMenuShortcut` sits at the end of its row.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        <ContextMenuItem>Back<ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem disabled>Forward<ContextMenuShortcut>⌘]</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Save<ContextMenuShortcut>⌘S</ContextMenuShortcut></ContextMenuItem>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Groups: Story = {
  parameters: { docs: { description: { story: 'Labelled groups divided by separators.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>File</ContextMenuLabel>
            <ContextMenuItem>
              <ContextMenuItemContent>
                <ContextMenuItemTitle>
                  New File
                </ContextMenuItemTitle>
              </ContextMenuItemContent>
              <ContextMenuShortcut>⌘N</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <ContextMenuItemContent>
                <ContextMenuItemTitle>
                  Open File
                </ContextMenuItemTitle>
              </ContextMenuItemContent>
              <ContextMenuShortcut>⌘O</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>Edit</ContextMenuLabel>
            <ContextMenuItem>
              <ContextMenuItemContent>
                <ContextMenuItemTitle>
                  Undo
                </ContextMenuItemTitle>
              </ContextMenuItemContent>
              <ContextMenuShortcut>⌘Z</ContextMenuShortcut></ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">
            <ContextMenuItemContent>
              <ContextMenuItemTitle>
                Delete
              </ContextMenuItemTitle>
            </ContextMenuItemContent>
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Icons: Story = {
  parameters: { docs: { description: { story: 'An icon before the label; a destructive item takes the destructive color.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        <ContextMenuItem><ContextMenuItemIcon name="copy" />Copy</ContextMenuItem>
        <ContextMenuItem><ContextMenuItemIcon name="scissors" />Cut</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive"><ContextMenuItemIcon name="trash" />Delete</ContextMenuItem>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Checkboxes: Story = {
  parameters: { docs: { description: { story: 'Checkbox items: checked and unchecked.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        <ContextMenuCheckboxItem defaultChecked>
          <ContextMenuItemTitle>Show Bookmarks Bar</ContextMenuItemTitle>
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem><ContextMenuItemTitle>Show Full URLs</ContextMenuItemTitle></ContextMenuCheckboxItem>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const RadioGroup: Story = {
  parameters: { docs: { description: { story: 'Radio items choose one value inside each group.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Theme</ContextMenuLabel>
          <ContextMenuRadioGroup defaultValue="light">
            <ContextMenuRadioItem value="light">
              <ContextMenuItemTitle>Light</ContextMenuItemTitle>
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="dark"><ContextMenuItemTitle>Dark</ContextMenuItemTitle></ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Submenu: Story = {
  parameters: { docs: { description: { story: 'A sub trigger opens a nested menu to its side.' } } },
  play: openOnRightClick,
  render: () => (
    <ContextMenu>
      <Area />
      <ContextMenuPopup><ContextMenuContent>
        <ContextMenuItem>Copy<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
          <ContextMenuSubPopup><ContextMenuContent>
            <ContextMenuItem>Save Page...</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent></ContextMenuSubPopup>
        </ContextMenuSub>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'With `dir="rtl"` the menu and its checkable rows mirror.' } } },
  play: async (context) => {
    await openOnRightClick(context);
  },
  render: () => (
    <ContextMenu>
      <Area dir="rtl">{TRIGGER_NAME}</Area>
      <ContextMenuPopup dir="rtl"><ContextMenuContent>
        <ContextMenuCheckboxItem defaultChecked>
          <ContextMenuItemTitle>إظهار الإشارات المرجعية</ContextMenuItemTitle>
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">حذف</ContextMenuItem>
      </ContextMenuContent></ContextMenuPopup>
    </ContextMenu>
  ),
};
