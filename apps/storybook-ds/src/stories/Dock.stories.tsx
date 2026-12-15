import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dock } from '@workspace/ds/dock';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Toolbar } from '@workspace/ds/toolbar';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';

const meta = {
  title: 'Components/Dock',
  component: Dock.Root,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the dock is shown. While false it fades out and ignores input.' },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A surface pinned to the bottom of the viewport, centered on a `Dock.Anchor` region, for actions on a '
          + 'selection. It adds no strip of its own: put a `Toolbar.Root` inside. Use `Toolbar` alone for a strip that '
          + 'sits in the page flow.',
      },
    },
  },
} satisfies Meta<typeof Dock.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/* eslint-disable no-magic-numbers -- story data: widths are the content */
const WIDE = 900;

type BarProps = Readonly<{ open?: boolean, onDisable?: () => void, onDelete?: () => void }>;

/** The selection bar of the admin template: a count, Select all, two actions that fold into a menu, and Clear. */
function SelectionBar({ onDisable, onDelete, ...props }: BarProps): React.JSX.Element {
  return (
    <Dock.Root {...props}>
      <Toolbar.Root aria-label="Selected items">
        <Toolbar.Text>2 selected</Toolbar.Text>
        <Toolbar.Button>Select all</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Menu>
          <Toolbar.Button value="disable" onClick={onDisable}>Disable</Toolbar.Button>
          <Toolbar.Button value="delete" variant="destructive" onClick={onDelete}>
            <Icon name="trash-2" />
            Delete
          </Toolbar.Button>
          <Toolbar.MenuTrigger aria-label="More actions" />
          <Toolbar.MenuContent side="top">
            <Toolbar.MenuButton value="disable" onClick={onDisable}>Disable</Toolbar.MenuButton>
            <Toolbar.MenuButton value="delete" variant="destructive" onClick={onDelete}>
              <Icon name="trash-2" />
              Delete
            </Toolbar.MenuButton>
          </Toolbar.MenuContent>
        </Toolbar.Menu>
        <Toolbar.Separator />
        <Toolbar.Button shape="icon" aria-label="Clear selection"><Icon name="x" /></Toolbar.Button>
      </Toolbar.Root>
    </Dock.Root>
  );
}

/** The anchor the bar centers on and never outgrows; the `play` functions set its width. */
function AnchoredBar({ width, ...props }: BarProps & { width: number }): React.JSX.Element {
  return (
    <>
      <Dock.Anchor
        data-testid="anchor"
        bordered
        radius="md"
        p="lg"
        tone="primary"
        emphasis="solid-subtle"
        style={{ width, height: 240 }}
      >
        <Stack gap="xs">
          <Text variant="label">Dock.Anchor</Text>
          <Text>The dock centers on this region and never grows wider than it.</Text>
        </Stack>
      </Dock.Anchor>
      <SelectionBar {...props} />
    </>
  );
}

function anchorOf(canvasElement: HTMLElement): HTMLElement {
  const anchor = canvasElement.querySelector<HTMLElement>('[data-testid="anchor"]');
  if (anchor === null) throw new Error('The story has no anchor.');
  return anchor;
}

function barOf(): HTMLElement {
  const bar = document.querySelector<HTMLElement>('[data-dock="root"]');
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

/** How far the list reaches past the right edge of its last shown part: the empty room behind it. */
function roomBehindLastPart(): number {
  const list = barOf().querySelector<HTMLElement>('[data-overflow="list"]');
  if (list === null) throw new Error('The bar has no list.');
  const shown = [...list.querySelectorAll<HTMLElement>('[data-overflow="item"]:not([data-collapsed]), [data-overflow="trigger"]')];
  const last = shown.at(-1);
  if (last === undefined) throw new Error('The list shows nothing.');
  return list.getBoundingClientRect().right - last.getBoundingClientRect().right;
}

function queryTrigger(): HTMLElement | null {
  return barOf().querySelector<HTMLElement>('[data-overflow="trigger"]');
}

function requireTrigger(): HTMLElement {
  const trigger = queryTrigger();
  if (trigger === null) throw new Error('The bar has no menu trigger.');
  return trigger;
}

/** The anchor width at which both actions fold: the bar minus Delete and half of Disable. */
function foldingWidth(): number {
  return barOf().getBoundingClientRect().width - widthOf('Delete') - widthOf('Disable') / 2;
}

/** The bar's width once two frames in a row agree, so a layout still settling does not set the reference. */
async function settledWidth(): Promise<number> {
  let previous = -1;
  await waitFor(async () => {
    const { width } = barOf().getBoundingClientRect();
    const isSettled = width === previous;
    previous = width;
    await new Promise((resolve) => { requestAnimationFrame(resolve); });
    await expect(isSettled).toBe(true);
  });
  return previous;
}

export const Demo: Story = {
  args: { open: true },
  parameters: {
    layout: 'fullscreen',
    screenshot: 'page',
    docs: {
      description: {
        story: '`Dock.Root` pins a `Toolbar.Root` to the bottom of the viewport, centered on a `Dock.Anchor`. '
          + 'The actions that do not fit the anchor fold into a `More actions` menu; widening the anchor grows the bar back.',
      },
    },
  },
  render: ({ open }) => <AnchoredBar width={WIDE} open={open} />,
  play: async ({ canvasElement }) => {
    const anchor = anchorOf(canvasElement);
    await waitFor(() => expect(barOf().getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(hidden()).toEqual([]);
    await expect(queryTrigger()).toBeNull();
    const wideBar = await settledWidth();

    anchor.style.width = `${foldingWidth()}px`;
    await waitFor(() => expect(hidden()).toEqual(['Disable', 'Delete']));
    await expect(queryTrigger()).not.toBeNull();
    await expect(barOf().getBoundingClientRect().width).toBeLessThan(wideBar);
    await expect(roomBehindLastPart()).toBeLessThan(1);

    anchor.style.width = `${wideBar - widthOf('Delete') / 2}px`;
    await waitFor(() => expect(hidden()).toEqual(['Delete']));
    await expect(roomBehindLastPart()).toBeLessThan(1);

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
  args: { open: true },
  parameters: {
    layout: 'fullscreen',
    screenshot: 'page',
    docs: { description: { story: 'Disable and Delete call their own handler as buttons and as menu rows.' } },
  },
  render: ({ open }) => <AnchoredBar width={WIDE} open={open} onDisable={onDisable} onDelete={onDelete} />,
  play: async ({ canvasElement }) => {
    onDisable.mockClear();
    onDelete.mockClear();
    await waitFor(() => expect(barOf().getBoundingClientRect().width).toBeGreaterThan(0));

    await userEvent.click(itemAt(0));
    await expect(onDisable).toHaveBeenCalledTimes(1);
    await userEvent.click(itemAt(1));
    await expect(onDelete).toHaveBeenCalledTimes(1);

    anchorOf(canvasElement).style.width = `${foldingWidth()}px`;
    await waitFor(() => expect(hidden()).toEqual(['Disable', 'Delete']));

    await userEvent.click(requireTrigger());
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Disable' }));
    await expect(onDisable).toHaveBeenCalledTimes(2);

    await userEvent.click(requireTrigger());
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Delete' }));
    await expect(onDelete).toHaveBeenCalledTimes(2);
  },
};
