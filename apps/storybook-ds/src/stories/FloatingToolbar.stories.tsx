import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { FloatingToolbar } from '@workspace/ds/floating-toolbar';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Overflow } from '@workspace/ds/overflow';
import { Text } from '@workspace/ds/text';
import { Toolbar } from '@workspace/ds/toolbar';
import * as React from 'react';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';

const meta = {
  title: 'Components/FloatingToolbar',
  component: FloatingToolbar.Root,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the toolbar is shown. It renders nothing while false.' },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A toolbar pinned to the bottom center of the viewport, for actions on a selection. '
          + 'Fill it with `Toolbar` parts. Use `Toolbar` for a strip that sits in the page flow.',
      },
    },
  },
} satisfies Meta<typeof FloatingToolbar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/* eslint-disable no-magic-numbers -- story data: widths are the content */
const WIDE = 900;

type Handlers = Readonly<{ onDisable?: () => void, onDelete?: () => void }>;

/** The selection bar of the admin template: a count, Select all, two actions that fold into a menu, and Clear. */
function SelectionBar({ onDisable, onDelete, ...props }: FloatingToolbar.Root.Props & Handlers): React.JSX.Element {
  return (
    <FloatingToolbar.Root {...props}>
      <Box px="md"><Text variant="label" overflow="no-wrap">2 selected</Text></Box>
      <Toolbar.Button>Select all</Toolbar.Button>
      <Toolbar.Separator />
      <Overflow.Root>
        <Overflow.List render={<Toolbar.Group />}>
          <Overflow.Item value="disable" collapse={['menu']} render={<Toolbar.Button onClick={onDisable} />}>
            Disable
          </Overflow.Item>
          <Overflow.Item
            value="delete"
            collapse={['menu']}
            render={<Toolbar.Button variant="destructive" onClick={onDelete} />}
          >
            <Icon name="trash-2" />
            Delete
          </Overflow.Item>
          <Overflow.Menu>
            <DropdownMenu.Root>
              <Overflow.Trigger
                render={<DropdownMenu.Trigger render={<Toolbar.Button shape="icon" aria-label="More actions" />} />}
              >
                <Icon name="more-horizontal" />
              </Overflow.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Positioner side="top" align="end">
                  <DropdownMenu.Popup>
                    <DropdownMenu.Content emphasis="contrast">
                      <Overflow.MenuItem value="disable" render={<DropdownMenu.Item onClick={onDisable} />}>
                        <List.ItemContent><List.ItemTitle>Disable</List.ItemTitle></List.ItemContent>
                      </Overflow.MenuItem>
                      <Overflow.MenuItem
                        value="delete"
                        render={<DropdownMenu.Item variant="destructive" onClick={onDelete} />}
                      >
                        <List.ItemAddon><Icon name="trash-2" /></List.ItemAddon>
                        <List.ItemContent><List.ItemTitle>Delete</List.ItemTitle></List.ItemContent>
                      </Overflow.MenuItem>
                    </DropdownMenu.Content>
                  </DropdownMenu.Popup>
                </DropdownMenu.Positioner>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </Overflow.Menu>
        </Overflow.List>
      </Overflow.Root>
      <Toolbar.Separator />
      <Toolbar.Button shape="icon" aria-label="Clear selection"><Icon name="x" /></Toolbar.Button>
    </FloatingToolbar.Root>
  );
}

/** The anchor the bar centers on and never outgrows; the `play` functions set its width. */
function AnchoredBar({ width, ...props }: { width: number } & Parameters<typeof SelectionBar>[0]): React.JSX.Element {
  return (
    <>
      <FloatingToolbar.Anchor data-testid="anchor" style={{ width, height: 120 }} />
      <SelectionBar {...props} />
    </>
  );
}

export const Demo: Story = {
  args: { open: true, 'aria-label': 'Selected items' },
  parameters: { docs: { description: { story: 'A selection bar with a count, bulk actions and a clear button.' } } },
  render: (args) => <SelectionBar {...args} />,
};

function anchorOf(canvasElement: HTMLElement): HTMLElement {
  const anchor = canvasElement.querySelector<HTMLElement>('[data-testid="anchor"]');
  if (anchor === null) throw new Error('The story has no anchor.');
  return anchor;
}

function barOf(): HTMLElement {
  const bar = document.querySelector<HTMLElement>('[data-floating-toolbar="root"]');
  if (bar === null) throw new Error('The story has no bar.');
  return bar;
}

function items(): HTMLElement[] {
  return [...barOf().querySelectorAll<HTMLElement>('[data-overflow="item"]')];
}

function hidden(): string[] {
  return items().filter((item) => item.hasAttribute('data-collapsed')).map((item) => item.textContent.trim());
}

function widthOf(label: string): number {
  const item = items().find((candidate) => candidate.textContent.trim() === label);
  if (item === undefined) throw new Error(`No item ${label}`);
  return item.getBoundingClientRect().width;
}

function itemAt(index: number): HTMLElement {
  const item = items().at(index);
  if (item === undefined) throw new Error(`No item at ${index}`);
  return item;
}

function requireTrigger(): HTMLElement {
  const trigger = queryTrigger();
  if (trigger === null) throw new Error('The bar has no menu trigger.');
  return trigger;
}

function queryTrigger(): HTMLElement | null {
  return barOf().querySelector<HTMLElement>('[data-overflow="trigger"]');
}

/** The anchor width at which both actions fold: the bar minus Delete and half of Disable. */
function foldingWidth(): number {
  return barOf().getBoundingClientRect().width - widthOf('Delete') - widthOf('Disable') / 2;
}

/** The strip's rules reach the buttons through the list: no border or corner of their own, and a ring on focus. */
async function expectToolbarStyling(): Promise<void> {
  for (const item of items()) {
    await expect(item.parentElement).toHaveAttribute('data-toolbar', 'group');
    await expect(getComputedStyle(item).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(item).borderTopLeftRadius).toBe('0px');
  }
    await userEvent.keyboard('{Tab}{ArrowRight}');
    await expect(itemAt(0)).toHaveFocus();
    await expect(getComputedStyle(itemAt(0)).boxShadow).not.toBe('none');

}

export const Overflowing: Story = {
  args: { open: true, 'aria-label': 'Selected items' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Compose `Overflow` inside the bar. The actions that do not fit the anchor fold into a `More actions` '
          + 'menu, whatever the viewport; widening the anchor grows the bar back.',
      },
    },
  },
  render: (args) => <AnchoredBar width={WIDE} {...args} />,
  play: async ({ canvasElement }) => {
    const anchor = anchorOf(canvasElement);
    const wideViewport = window.innerWidth;
    await waitFor(() => expect(barOf().getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(hidden()).toEqual([]);
    await expect(queryTrigger()).toBeNull();
    const wideBar = barOf().getBoundingClientRect().width;
    await expectToolbarStyling();

    anchor.style.width = `${foldingWidth()}px`;
    await waitFor(() => expect(hidden()).toEqual(['Disable', 'Delete']));
    await expect(queryTrigger()).not.toBeNull();
    await expect(requireTrigger().parentElement).toHaveAttribute('data-toolbar', 'group');
    await expect(getComputedStyle(requireTrigger()).borderTopWidth).toBe('0px');
    await expect(window.innerWidth).toBe(wideViewport);
    await expect(barOf().getBoundingClientRect().width).toBeLessThan(wideBar);

    anchor.style.width = `${WIDE}px`;
    await waitFor(() => expect(hidden()).toEqual([]));
    await expect(queryTrigger()).toBeNull();
    await waitFor(() => expect(Math.abs(barOf().getBoundingClientRect().width - wideBar)).toBeLessThan(1));
  },
};

const onDisable = fn();
const onDelete = fn();

export const Handlers: Story = {
  tags: ['!autodocs'],
  args: { open: true, 'aria-label': 'Selected items' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: 'Disable and Delete call their own handler as buttons and as menu rows.' } },
  },
  render: (args) => <AnchoredBar width={WIDE} onDisable={onDisable} onDelete={onDelete} {...args} />,
  play: async ({ canvasElement }) => {
    onDisable.mockClear();
    onDelete.mockClear();
    await waitFor(() => expect(barOf().getBoundingClientRect().width).toBeGreaterThan(0));

    await userEvent.click(itemAt(0));
    await expect(onDisable).toHaveBeenCalledTimes(1);
    await expect(onDelete).not.toHaveBeenCalled();
    await userEvent.click(itemAt(1));
    await expect(onDelete).toHaveBeenCalledTimes(1);
    await expect(onDisable).toHaveBeenCalledTimes(1);

    anchorOf(canvasElement).style.width = `${foldingWidth()}px`;
    await waitFor(() => expect(hidden()).toEqual(['Disable', 'Delete']));

    await userEvent.click(requireTrigger());
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Disable' }));
    await expect(onDisable).toHaveBeenCalledTimes(2);
    await expect(onDelete).toHaveBeenCalledTimes(1);

    await userEvent.click(requireTrigger());
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Delete' }));
    await expect(onDelete).toHaveBeenCalledTimes(2);
    await expect(onDisable).toHaveBeenCalledTimes(2);
  },
};
