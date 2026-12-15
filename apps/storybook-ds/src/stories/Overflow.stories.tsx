import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Overflow } from '@workspace/ds/overflow';
import { Stack } from '@workspace/ds/stack';
import { Toolbar } from '@workspace/ds/toolbar';
import * as React from 'react';
import { expect, screen, spyOn, userEvent, waitFor } from 'storybook/test';

import { browserPointer } from '../support/pointer';

/* eslint-disable no-magic-numbers -- story data: widths and frame counts are the content */
const ACTIONS = [
  { value: 'activate', label: 'Activate' },
  { value: 'archive', label: 'Archive' },
  { value: 'delete', label: 'Delete' },
] as const;

const FRAMES = 5;
const TRUNCATE = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const;
const HALF_PIXEL = 0.5;

function MenuRow({ value, label }: { value: string, label: string }): React.JSX.Element {
  return (
    <Overflow.MenuItem value={value} render={<DropdownMenu.Item />}>
      <List.ItemContent><List.ItemTitle>{label}</List.ItemTitle></List.ItemContent>
    </Overflow.MenuItem>
  );
}

/** The menu: a `More actions` trigger and one row per action, in the order of the items. */
function ActionsMenu({ children, trigger, rows = ACTIONS.map((action) => action.value) }: {
  children?: React.ReactNode
  trigger: React.ReactElement
  /** The values that get a row. All of them by default. */
  rows?: readonly string[]
}): React.JSX.Element {
  return (
    <Overflow.Menu>
      <DropdownMenu.Root>
        <Overflow.Trigger render={trigger}><Icon name="more-horizontal" /></Overflow.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Positioner side="top" align="end">
            <DropdownMenu.Popup>
              <DropdownMenu.Content>
                {ACTIONS.filter((action) => rows.includes(action.value))
                  .map((action) => <MenuRow key={action.value} {...action} />)}
                {children}
              </DropdownMenu.Content>
            </DropdownMenu.Popup>
          </DropdownMenu.Positioner>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </Overflow.Menu>
  );
}

const TOOLBAR_TRIGGER = (
  <DropdownMenu.Trigger render={<Toolbar.Button shape="icon" aria-label="More actions" />} />
);

/** A strip whose width the `play` functions set. Anything wider than the host is the host's problem, not the list's. */
function Host({ width, children, ...props }: { width: number, children: React.ReactNode } & React.ComponentProps<'div'>) {
  return <div data-testid="host" style={{ width }} {...props}>{children}</div>;
}

/**
 * `Select all` is pinned; the three actions fold, last first. With `foldFirst`, there is no pinned item and
 * `Activate`, the item that holds the toolbar's tab stop, folds first.
 */
function ToolbarRow({ extra, foldFirst = false, rows }: {
  extra?: React.ReactNode
  foldFirst?: boolean
  rows?: readonly string[]
}): React.JSX.Element {
  return (
    <Overflow.Root>
      <Toolbar.Root aria-label="Row actions" style={{ width: '100%' }}>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          {!foldFirst && <Overflow.Item value="select-all" render={<Toolbar.Button />}>Select all</Overflow.Item>}
          {ACTIONS.map((action) => (
            <Overflow.Item
              key={action.value}
              value={action.value}
              priority={foldFirst && action.value === 'activate' ? -1 : 0}
              collapse={['menu']}
              render={<Toolbar.Button />}
            >
              {action.label}
            </Overflow.Item>
          ))}
          <ActionsMenu trigger={TOOLBAR_TRIGGER} rows={rows}>{extra}</ActionsMenu>
        </Overflow.List>
      </Toolbar.Root>
    </Overflow.Root>
  );
}

const HEADER_TRIGGER = (
  <DropdownMenu.Trigger render={<Button variant="outline" shape="icon" aria-label="More actions" />} />
);

/** A header whose title truncates beside the list of actions; `isWrapping={false}` keeps them on one line. */
function HeaderRow({ isWrapping = true }: { isWrapping?: boolean }): React.JSX.Element {
  return (
    <Header.Root style={isWrapping ? undefined : { flexWrap: 'nowrap' }}>
      <Header.Content style={{ minWidth: 0 }}>
        <Header.Title style={TRUNCATE}>A title long enough to need the whole row for itself</Header.Title>
      </Header.Content>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="sm" />}>
          {ACTIONS.map((action) => (
            <Overflow.Item key={action.value} value={action.value} collapse={['menu']} render={<Button variant="outline" />}>
              {action.label}
            </Overflow.Item>
          ))}
          <ActionsMenu trigger={HEADER_TRIGGER} />
        </Overflow.List>
      </Overflow.Root>
    </Header.Root>
  );
}

function nextFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    const step = (left: number): void => {
      if (left === 0) resolve();
      else requestAnimationFrame(() => { step(left - 1); });
    };
    step(count);
  });
}

function hostOf(canvasElement: HTMLElement): HTMLElement {
  const host = canvasElement.querySelector<HTMLElement>('[data-testid="host"]');
  if (host === null) throw new Error('The story has no host.');
  return host;
}

function setWidth(canvasElement: HTMLElement, width: number): void {
  hostOf(canvasElement).style.width = `${width}px`;
}

function itemsOf(canvasElement: HTMLElement): HTMLElement[] {
  return [...canvasElement.querySelectorAll<HTMLElement>('[data-overflow="item"]')];
}

function hiddenLabels(canvasElement: HTMLElement): string[] {
  return itemsOf(canvasElement).filter((item) => item.hasAttribute('data-collapsed')).map((item) => item.textContent);
}

function shownLabels(canvasElement: HTMLElement): string[] {
  return itemsOf(canvasElement).filter((item) => !item.hasAttribute('data-collapsed')).map((item) => item.textContent);
}

function widthsOf(canvasElement: HTMLElement): Record<string, number> {
  return Object.fromEntries(
    itemsOf(canvasElement).map((item) => [item.textContent, item.getBoundingClientRect().width]),
  );
}

function requireItem(canvasElement: HTMLElement, label: string): HTMLElement {
  const item = itemsOf(canvasElement).find((candidate) => candidate.textContent === label);
  if (item === undefined) throw new Error(`No item labelled ${label}`);
  return item;
}

function requireElement(canvasElement: HTMLElement, selector: string): HTMLElement {
  const element = canvasElement.querySelector<HTMLElement>(selector);
  if (element === null) throw new Error(`Nothing matches ${selector}`);
  return element;
}

function shownItems(canvasElement: HTMLElement): HTMLElement[] {
  return itemsOf(canvasElement).filter((item) => !item.hasAttribute('data-collapsed'));
}

function isInsideList(canvasElement: HTMLElement): boolean {
  const list = listOf(canvasElement).getBoundingClientRect();
  const trigger = queryTrigger(canvasElement);
  const shown = trigger === null ? shownItems(canvasElement) : [...shownItems(canvasElement), trigger];
  return shown.every((element) => {
    const box = element.getBoundingClientRect();
    return box.left >= list.left - HALF_PIXEL && box.right <= list.right + HALF_PIXEL;
  });
}

async function expectOutOfFlow(canvasElement: HTMLElement, label: string, naturalWidth: number): Promise<void> {
  const item = requireItem(canvasElement, label);
  await expect(item).toHaveAttribute('aria-hidden', 'true');
  await expect(item).toHaveAttribute('inert');
  await expect(item).toBeDisabled();
  await expect(getComputedStyle(item).position).toBe('absolute');
  await expect(getComputedStyle(item).visibility).toBe('hidden');
  // The hidden item still reports the width it has when shown, which is what decides when it fits again.
  await expect(Math.abs(item.getBoundingClientRect().width - naturalWidth)).toBeLessThan(HALF_PIXEL);
}

function listOf(canvasElement: HTMLElement): HTMLElement {
  const list = canvasElement.querySelector<HTMLElement>('[data-overflow="list"]');
  if (list === null) throw new Error('The story has no list.');
  return list;
}

/** The width of every item and the gaps between them, which the list publishes. */
function contentSize(canvasElement: HTMLElement): number {
  return Number.parseFloat(listOf(canvasElement).style.getPropertyValue('--overflow-content-size'));
}

function queryTrigger(canvasElement: HTMLElement): HTMLElement | null {
  return canvasElement.querySelector<HTMLElement>('[data-overflow="trigger"]');
}

function requireTrigger(canvasElement: HTMLElement): HTMLElement {
  const trigger = queryTrigger(canvasElement);
  if (trigger === null) throw new Error('The menu trigger is not mounted.');
  return trigger;
}

/** A hidden set and the trigger, as one comparable value. */
function snapshot(canvasElement: HTMLElement): string {
  return `${hiddenLabels(canvasElement).join()}|${queryTrigger(canvasElement) === null ? 'no trigger' : 'trigger'}`;
}

/** Waits until the list has measured its items. */
async function untilMeasured(canvasElement: HTMLElement): Promise<void> {
  await waitFor(() => expect(contentSize(canvasElement)).toBeGreaterThan(0));
}

function menuRows(): string[] {
  return screen.queryAllByRole('menuitem').map((row) => row.textContent);
}

const meta = {
  title: 'Components/Overflow',
  component: Overflow.List,
  tags: ['autodocs'],
  argTypes: {
    render: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A row of actions that folds the ones that do not fit into a menu. It measures its own container, not the '
          + 'viewport, and hides only what does not fit, last first. It is headless: you render each item, the menu '
          + 'trigger and the menu rows, and pair an `Item` with its `MenuItem` by `value`. Render `List` as one '
          + 'non-wrapping horizontal row with no padding; put the `Trigger` in `Menu`, which is the last child of `List`. '
          + 'Use `Scrollable` for a strip that scrolls instead of folding.',
      },
    },
  },
} satisfies Meta<typeof Overflow.List>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'Drag the lower right corner of the box to change its width: the actions fold into the menu, last first.' } },
  },
  render: () => (
    <Host width={360} style={{ width: 360, resize: 'horizontal', overflow: 'hidden', padding: '0.25rem', minWidth: 120 }}>
      <ToolbarRow />
    </Host>
  ),
};

export const InHeader: Story = {
  parameters: {
    docs: { description: { story: 'In a `Header`, the list sizes itself from the box, so a long title truncates instead of pushing actions out.' } },
  },
  render: () => <Host width={420}><HeaderRow /></Host>,
};

export const CustomMenu: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'The trigger, `Positioner`, `Content` and extra rows are yours: this menu opens below its own `Button` and adds a '
          + 'row that is not an action of the row.',
      },
    },
    screenshot: 'popup',
  },
  render: () => (
    <Host width={300}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="xs" />}>
          {ACTIONS.map((action) => (
            <Overflow.Item key={action.value} value={action.value} collapse={['menu']} render={<Button variant="outline" />}>
              {action.label}
            </Overflow.Item>
          ))}
          <Overflow.Menu>
            <DropdownMenu.Root>
              <Overflow.Trigger render={<DropdownMenu.Trigger variant="default">More</DropdownMenu.Trigger>} />
              <DropdownMenu.Portal>
                <DropdownMenu.Positioner side="bottom" align="start" sideOffset={8}>
                  <DropdownMenu.Popup>
                    <DropdownMenu.Content width="sm">
                      {ACTIONS.map((action) => <MenuRow key={action.value} {...action} />)}
                      <DropdownMenu.Item>
                        <List.ItemContent><List.ItemTitle>Settings</List.ItemTitle></List.ItemContent>
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Popup>
                </DropdownMenu.Positioner>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </Overflow.Menu>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  ),
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    setWidth(canvasElement, 200);
    await userEvent.click(await canvas.findByRole('button', { name: 'More' }));
    const rows = await screen.findAllByRole('menuitem');
    await expect(rows.map((row) => row.textContent)).toEqual([...hiddenLabels(canvasElement), 'Settings']);
  },
};

export const HidesWhatDoesNotFit: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Narrowing the box hides the last actions first and lists them in the menu in order; the pinned item stays. '
          + 'A hidden item is out of the flow, inert and not in the accessibility tree, and keeps its natural width.',
      },
    },
  },
  render: () => <Host width={500}><ToolbarRow /></Host>,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    const natural = widthsOf(canvasElement);
    const total = contentSize(canvasElement);

    setWidth(canvasElement, total + 20);
    await nextFrames(2);
    await expect(hiddenLabels(canvasElement)).toEqual([]);
    await expect(queryTrigger(canvasElement)).toBeNull();

    setWidth(canvasElement, total - 1);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Delete']));
    const trigger = requireTrigger(canvasElement);
    await expectOutOfFlow(canvasElement, 'Delete', natural.Delete);

    setWidth(canvasElement, natural['Select all'] + natural.Activate + trigger.getBoundingClientRect().width + 10);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Archive', 'Delete']));
    await expect(shownLabels(canvasElement)).toEqual(['Select all', 'Activate']);

    await userEvent.click(await canvas.findByRole('button', { name: 'More actions' }));
    await waitFor(() => expect(menuRows()).toEqual(['Archive', 'Delete']));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(menuRows()).toEqual([]));
  },
};

export const CollapseWidenNarrowAgain: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Narrowing, widening until the trigger leaves, and narrowing to the same width hides the same actions again.',
      },
    },
  },
  render: () => <Host width={500}><ToolbarRow /></Host>,
  play: async ({ canvasElement }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);
    const narrow = total - 90;

    setWidth(canvasElement, narrow);
    await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
    await nextFrames(FRAMES);
    const first = snapshot(canvasElement);
    await expect(first.startsWith('|')).toBe(false);

    setWidth(canvasElement, total + 20);
    await waitFor(() => expect(queryTrigger(canvasElement)).toBeNull());
    await expect(hiddenLabels(canvasElement)).toEqual([]);

    setWidth(canvasElement, narrow);
    await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
    await nextFrames(FRAMES);
    await expect(snapshot(canvasElement)).toBe(first);
  },
};

export const KeyboardSkipsHiddenItems: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Arrow keys and Tab pass over a hidden action and stop on the menu button; Tab then leaves the toolbar.',
      },
    },
  },
  render: () => (
    <Host width={500}>
      <Button>Before</Button>
      <ToolbarRow />
      <Button>After</Button>
    </Host>
  ),
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    setWidth(canvasElement, contentSize(canvasElement) - 1);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Delete']));

    const focusedName = (): string => {
      const active = canvasElement.ownerDocument.activeElement;
      return active?.getAttribute('aria-label') ?? active?.textContent ?? '';
    };

    await userEvent.click(canvas.getByRole('button', { name: 'Before' }));
    await userEvent.tab();
    const visited = [focusedName()];
    for (let step = 0; step < 4; step += 1) {
      await userEvent.keyboard('{ArrowRight}');
      visited.push(focusedName());
    }
    await expect(visited).toEqual(['Select all', 'Activate', 'Archive', 'More actions', 'Select all']);

    await userEvent.tab();
    await expect(focusedName()).toBe('After');
  },
};

export const FocusMovesToTrigger: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'When the focused action folds into the menu, focus moves to the menu button.' } },
  },
  render: () => <Host width={500}><ToolbarRow /></Host>,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);
    canvas.getByRole('button', { name: 'Delete' }).focus();

    setWidth(canvasElement, total - 1);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Delete']));
    await expect(canvas.getByRole('button', { name: 'More actions' })).toHaveFocus();
  },
};

export const TabStopLeavesHiddenItem: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'When the first action, which holds the toolbar\'s tab stop, folds away while focus is elsewhere, '
          + 'Tab still enters the toolbar. The check runs only under Vitest, which presses a real Tab.',
      },
    },
  },
  render: () => (
    <Host width={500}>
      <Button>Before</Button>
      <ToolbarRow foldFirst />
      <Button>After</Button>
    </Host>
  ),
  play: async ({ canvasElement, canvas }) => {
    const keys = await browserPointer();
    if (keys === undefined) return;
    await untilMeasured(canvasElement);
    canvas.getByRole('button', { name: 'Before' }).focus();

    setWidth(canvasElement, contentSize(canvasElement) - 1);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Activate']));

    await keys.tab();
    const active = canvasElement.ownerDocument.activeElement;
    await expect(active?.closest('[data-toolbar="root"]')).not.toBeNull();
    await expect(active?.closest('[data-collapsed]')).toBeNull();
  },
};

export const OpenMenuClosesOnWidening: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Widening the box until every action fits closes the open menu and removes its button.' } },
  },
  render: () => <Host width={500}><ToolbarRow /></Host>,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);
    setWidth(canvasElement, total - 1);
    await userEvent.click(await canvas.findByRole('button', { name: 'More actions' }));
    await waitFor(() => expect(menuRows()).toEqual(['Delete']));

    setWidth(canvasElement, total + 20);
    await waitFor(() => expect(queryTrigger(canvasElement)).toBeNull());
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  },
};

export const ShrinkableSibling: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Beside a title that truncates, the hidden set and the menu button stay put from frame to frame, '
          + 'and every shown action stays inside the list.',
      },
    },
  },
  render: () => <Host width={500}><HeaderRow isWrapping={false} /></Host>,
  play: async ({ canvasElement }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);

    setWidth(canvasElement, total - 40);
    await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
    await nextFrames(FRAMES);
    const settled = snapshot(canvasElement);
    await expect(isInsideList(canvasElement)).toBe(true);
    await expect(isListWrapped(canvasElement)).toBe(false);
    await expect(hiddenLabels(canvasElement).length).toBeGreaterThan(0);

    for (const delta of [1, -1, 0]) {
      setWidth(canvasElement, total - 40 + delta);
      for (let frame = 0; frame < FRAMES; frame += 1) {
        await nextFrames(1);
        await expect(snapshot(canvasElement)).toBe(settled);
      }
      await expect(isInsideList(canvasElement)).toBe(true);
      await expect(isListWrapped(canvasElement)).toBe(false);
      await expect(queryTrigger(canvasElement)).not.toBeNull();
    }
  },
};

export const WrapBoundary: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Where the list moves to its own line, the menu button stays on the line of the actions '
          + 'and the hidden set does not change from frame to frame.',
      },
    },
  },
  render: () => <Host width={500}><HeaderRow /></Host>,
  play: async ({ canvasElement }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);
    const header = requireElement(canvasElement, '[data-header="root"]');
    const isWrapped = (): boolean => isListWrapped(canvasElement);

    // Widest first: the list sits beside the title. Narrow one pixel at a time until the list takes its own line.
    let width = total + 200;
    setWidth(canvasElement, width);
    await nextFrames(2);
    await expect(isWrapped()).toBe(false);
    while (!isWrapped() && width > total - 100) {
      width -= 1;
      setWidth(canvasElement, width);
      await nextFrames(1);
    }
    await expect(isWrapped()).toBe(true);
    await expect(header.getBoundingClientRect().width).toBeCloseTo(width, 0);
    // The list wraps while it still fits whole: no action is hidden at the boundary itself, and nothing moves there.
    await expect(queryTrigger(canvasElement)).toBeNull();
    await expect(hiddenLabels(canvasElement)).toEqual([]);
    await expectStable(canvasElement);

    await expectWrappedWithMenu(canvasElement, total - 40);
  },
};

async function expectWrappedWithMenu(canvasElement: HTMLElement, width: number): Promise<void> {
  // Narrower, still on its own line: the menu button is present and shares the line of the shown actions.
  setWidth(canvasElement, width);
  await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
  await nextFrames(2);
  await expect(isListWrapped(canvasElement)).toBe(true);
  await expect(hiddenLabels(canvasElement).length).toBeGreaterThan(0);
  await expectStable(canvasElement);
}

function isListWrapped(canvasElement: HTMLElement): boolean {
  const title = requireElement(canvasElement, '[data-header="content"]');
  return listOf(canvasElement).getBoundingClientRect().top >= title.getBoundingClientRect().bottom - 1;
}

async function expectStable(canvasElement: HTMLElement): Promise<void> {
  const settled = snapshot(canvasElement);
  for (let frame = 0; frame < FRAMES; frame += 1) {
    await nextFrames(1);
    await expect(snapshot(canvasElement)).toBe(settled);
    const trigger = queryTrigger(canvasElement);
    if (trigger === null) continue;
    const [firstShown] = shownItems(canvasElement);
    const offset = Math.abs(trigger.getBoundingClientRect().top - firstShown.getBoundingClientRect().top);
    await expect(offset).toBeLessThan(HALF_PIXEL * 4);
  }
}

function sizedButton(width: number): React.JSX.Element {
  return <Button variant="outline" style={{ width }} />;
}

export const ExplicitlySizedItems: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'An action with an explicit width keeps that width while hidden, so the hidden set settles '
          + 'instead of flipping between shown and hidden.',
      },
    },
  },
  render: () => (
    <Host width={190}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          <Overflow.Item value="pinned" render={sizedButton(120)}>Pinned</Overflow.Item>
          <Overflow.Item value="short" collapse={['menu']} render={sizedButton(100)}>Go</Overflow.Item>
          <ActionsMenu trigger={HEADER_TRIGGER} />
        </Overflow.List>
      </Overflow.Root>
    </Host>
  ),
  play: async ({ canvasElement }) => {
    await untilMeasured(canvasElement);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Go']));
    await expectStable(canvasElement);

    setWidth(canvasElement, 240);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual([]));
    await expectStable(canvasElement);

    setWidth(canvasElement, 190);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Go']));
    await expectStable(canvasElement);
  },
};

function ShrinkingContent(): React.JSX.Element {
  const [size, setSize] = React.useState(100);
  return (
    <Host width={190}>
      <Button onClick={() => { setSize(20); }}>Shrink the action</Button>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          <Overflow.Item value="pinned" render={sizedButton(120)}>Pinned</Overflow.Item>
          <Overflow.Item value="grows" collapse={['menu']} render={<Button variant="outline" />}>
            <span style={{ display: 'inline-block', width: size }} />
          </Overflow.Item>
          <ActionsMenu trigger={HEADER_TRIGGER} rows={[]} />
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

export const HiddenActionShrinks: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'A hidden action is measured as it would sit in the row: when its content shrinks enough to fit, '
          + 'it returns without the host getting wider.',
      },
    },
  },
  render: () => <ShrinkingContent />,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['']));
    await userEvent.click(canvas.getByRole('button', { name: 'Shrink the action' }));
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual([]));
    await expectStable(canvasElement);
  },
};

export const HiddenItemTakesNoSpace: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'A hidden action adds neither width nor a gap: the shown actions and the menu button '
          + 'are spaced by the list gap alone.',
      },
    },
  },
  render: () => <Host width={500}><HeaderRow /></Host>,
  play: async ({ canvasElement }) => {
    await untilMeasured(canvasElement);
    const list = listOf(canvasElement);
    const gap = Number.parseFloat(getComputedStyle(list).columnGap);
    await expect(gap).toBeGreaterThan(0);

    setWidth(canvasElement, contentSize(canvasElement) - 40);
    await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
    await nextFrames(FRAMES);

    const hidden = itemsOf(canvasElement).filter((item) => item.hasAttribute('data-collapsed'));
    await expect(hidden.length).toBeGreaterThan(0);
    for (const item of hidden) await expect(getComputedStyle(item).position).toBe('absolute');

    const visible = [...shownItems(canvasElement), requireTrigger(canvasElement)]
      .map((element) => element.getBoundingClientRect());
    for (let index = 1; index < visible.length; index += 1) {
      await expect(Math.abs(visible[index].left - visible[index - 1].right - gap)).toBeLessThan(HALF_PIXEL);
    }
    const span = (visible.at(-1)?.right ?? 0) - visible[0].left;
    const occupied = visible.reduce((sum, box) => sum + box.width, 0) + gap * (visible.length - 1);
    await expect(Math.abs(span - occupied)).toBeLessThan(HALF_PIXEL);
  },
};

const SPY_MESSAGE = 'The menu is open but no Overflow.MenuItem has value';

export const MissingRowWarns: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'In development, opening a menu that lacks the row of a hidden action warns with the missing `value`. '
          + 'Here the menu holds only a static row.',
      },
    },
  },
  render: () => (
    <Host width={300}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="xs" />}>
          {ACTIONS.map((action) => (
            <Overflow.Item key={action.value} value={action.value} collapse={['menu']} render={<Button variant="outline" />}>
              {action.label}
            </Overflow.Item>
          ))}
          <Overflow.Menu>
            <DropdownMenu.Root>
              <Overflow.Trigger render={<DropdownMenu.Trigger variant="default">More</DropdownMenu.Trigger>} />
              <DropdownMenu.Portal>
                <DropdownMenu.Positioner>
                  <DropdownMenu.Popup>
                    <DropdownMenu.Content>
                      <DropdownMenu.Item>
                        <List.ItemContent><List.ItemTitle>Settings</List.ItemTitle></List.ItemContent>
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Popup>
                </DropdownMenu.Positioner>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </Overflow.Menu>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  ),
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    setWidth(canvasElement, 200);
    const trigger = await canvas.findByRole('button', { name: 'More' });
    const warn = spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      await userEvent.click(trigger);
      await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.stringContaining(`${SPY_MESSAGE} "delete"`)));
    } finally {
      warn.mockRestore();
    }
  },
};

export const PairedRowsDoNotWarn: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'A menu with a row for every hidden action opens without a warning.' } },
  },
  render: () => <Host width={500}><ToolbarRow /></Host>,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    setWidth(canvasElement, contentSize(canvasElement) - 90);
    const warn = spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      await userEvent.click(await canvas.findByRole('button', { name: 'More actions' }));
      await waitFor(() => expect(menuRows().length).toBeGreaterThan(0));
      await nextFrames(FRAMES);
      await expect(warn).not.toHaveBeenCalled();
    } finally {
      warn.mockRestore();
    }
  },
};

export const ResizeWhileOpenWarns: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'A menu that is already open, with a row for the one hidden action, warns when a resize hides '
          + 'a second action that has no row.',
      },
    },
  },
  render: () => <Host width={500}><ToolbarRow rows={['delete']} /></Host>,
  play: async ({ canvasElement, canvas }) => {
    await untilMeasured(canvasElement);
    const total = contentSize(canvasElement);
    setWidth(canvasElement, total - 1);
    await waitFor(() => expect(hiddenLabels(canvasElement)).toEqual(['Delete']));
    const warn = spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      await userEvent.click(await canvas.findByRole('button', { name: 'More actions' }));
      await waitFor(() => expect(menuRows()).toEqual(['Delete']));
      await nextFrames(FRAMES);
      await expect(warn).not.toHaveBeenCalled();

      setWidth(canvasElement, total - 90);
      await waitFor(() => expect(hiddenLabels(canvasElement)).toContain('Archive'));
      await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.stringContaining(`${SPY_MESSAGE} "archive"`)));
    } finally {
      warn.mockRestore();
    }
  },
};

function DuplicateValue(): React.JSX.Element {
  const [added, setAdded] = React.useState(false);
  return (
    <Host width={400}>
      <Button onClick={() => { setAdded(true); }}>Add a duplicate</Button>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="xs" />}>
          <Overflow.Item value="activate" render={<Button variant="outline" />}>Activate</Overflow.Item>
          {added && <Overflow.Item value="activate" render={<Button variant="outline" />}>Activate again</Overflow.Item>}
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

export const DuplicateValueWarns: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'In development, two items with the same `value` warn, because their rows could not be told apart.' } },
  },
  render: () => <DuplicateValue />,
  play: async ({ canvas }) => {
    const warn = spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      await userEvent.click(canvas.getByRole('button', { name: 'Add a duplicate' }));
      await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.stringContaining('"activate"')));
    } finally {
      warn.mockRestore();
    }
  },
};
