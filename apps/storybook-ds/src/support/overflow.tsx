/** Fixtures and DOM helpers for `Overflow.stories.tsx`: the rows its checks resize, and how they read the result. */
import { Button } from '@workspace/ds/button';
import { Overflow } from '@workspace/ds/overflow';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, screen, spyOn, userEvent, waitFor } from 'storybook/test';

/* eslint-disable no-magic-numbers -- story data: widths and frame counts are the content */
const FRAMES = 5;
const HALF_PIXEL = 0.5;

/** A strip whose width the `play` functions set. Anything wider than the host is the host's problem, not the list's. */
function Host({ width, children, ...props }: {
  width: number
  children: React.ReactNode
} & React.ComponentProps<'div'>): React.JSX.Element {
  return <div data-testid="host" style={{ width }} {...props}>{children}</div>;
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

/** A button of a fixed width, so the widths a check sets decide the states exactly. */
function fixedButton(width: number): React.JSX.Element {
  return <Button variant="outline" style={{ width, paddingInline: 0 }} />;
}

/** `Keep` is pinned; `Filters` has a compact form, `F`, and leaves the row as `collapse` says. */
function CompactRow({ collapse }: { collapse?: readonly ('menu' | 'hide')[] }): React.JSX.Element {
  return (
    <Host width={400}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          <Overflow.Item value="keep" render={fixedButton(100)}>Keep</Overflow.Item>
          <Overflow.Item
            value="filters"
            collapse={collapse}
            collapsed="F"
            render={<Button variant="outline" style={{ paddingInline: 0 }} />}
          >
            <span style={{ display: 'inline-block', width: 160 }}>Filters</span>
          </Overflow.Item>
          <Overflow.Item value="last" render={fixedButton(60)}>Last</Overflow.Item>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

/** Three actions of 100 px; only `hides` leaves the row, without a menu. `isPlain` makes the others unfocusable. */
function HidingRow({ hides, isPlain = false }: { hides: string, isPlain?: boolean }): React.JSX.Element {
  return (
    <Host width={400}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          {['First', 'Middle', 'Final'].map((label) => (
            <Overflow.Item
              key={label}
              value={label}
              collapse={label === hides ? ['hide'] : undefined}
              render={isPlain && label !== hides ? <span style={{ width: 100 }} /> : fixedButton(100)}
            >
              {label}
            </Overflow.Item>
          ))}
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

/** An action that hides without a menu, before one whose only focusable element is a native `summary`. */
function DisclosureRow(): React.JSX.Element {
  return (
    <Host width={400}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          <Overflow.Item value="First" priority={1} render={fixedButton(100)}>First</Overflow.Item>
          <Overflow.Item value="Middle" collapse={['hide']} render={fixedButton(100)}>Middle</Overflow.Item>
          <Overflow.Item value="Details" priority={1} render={<details style={{ width: 100 }} />}>
            <summary>Details</summary>
            More
          </Overflow.Item>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

/** A filling list in a scrollable host, whose hidden action and inactive full form are wider than a narrow host. */
function ScrollableFillingRow(): React.JSX.Element {
  return (
    <Host width={800} style={{ width: 800, overflowX: 'auto' }}>
      <Overflow.Root>
        <Overflow.List fill render={<Stack orientation="horizontal" gap="0" />}>
          <Overflow.Item value="Hides" collapse={['hide']} render={fixedButton(300)}>Hides</Overflow.Item>
          <Overflow.Item
            value="Full"
            priority={1}
            collapsed="F"
            render={<Button variant="outline" style={{ paddingInline: 0 }} />}
          >
            <span style={{ display: 'inline-block', width: 298 }}>Full</span>
          </Overflow.Item>
          <Overflow.Item value="End" priority={2} render={fixedButton(100)}>End</Overflow.Item>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

function plainTrigger(width: number): React.JSX.Element {
  return <button type="button" aria-label="More actions" style={{ width, padding: 0, border: 0, flexShrink: 0 }} />;
}

/** Three actions of `width` px that fold into a menu whose trigger is `triggerWidth` px. */
function MeasuredTriggerRow({ width, triggerWidth }: { width: number, triggerWidth: number }): React.JSX.Element {
  return (
    <Overflow.Root>
      <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
        {['A', 'B', 'C'].map((label) => (
          <Overflow.Item key={label} value={label} collapse={['menu']} render={fixedButton(width)}>{label}</Overflow.Item>
        ))}
        <Overflow.Menu>
          <Overflow.Trigger render={plainTrigger(triggerWidth)} />
        </Overflow.Menu>
      </Overflow.List>
    </Overflow.Root>
  );
}

function SwitchableTrigger(): React.JSX.Element {
  const [triggerWidth, setTriggerWidth] = React.useState(60);
  return (
    <>
      <Button onClick={() => { setTriggerWidth(10); }}>Shorten the menu button</Button>
      <Host width={400}><MeasuredTriggerRow width={50} triggerWidth={triggerWidth} /></Host>
    </>
  );
}

/** Two actions that hide, then one pinned to the end of the row. */
function FillingList(): React.JSX.Element {
  return (
    <Overflow.Root>
      <Overflow.List fill render={<Stack orientation="horizontal" gap="0" />}>
        <Overflow.Item value="first" priority={1} collapse={['hide']} render={fixedButton(100)}>First</Overflow.Item>
        <Overflow.Item value="second" collapse={['hide']} render={fixedButton(100)}>Second</Overflow.Item>
        <Overflow.Item
          value="end"
          render={<Button variant="outline" style={{ width: 100, paddingInline: 0, marginInlineStart: 'auto' }} />}
        >
          End
        </Overflow.Item>
      </Overflow.List>
    </Overflow.Root>
  );
}

function FillingHosts(): React.JSX.Element {
  const [isColumn, setIsColumn] = React.useState(false);
  return (
    <>
      <Button onClick={() => { setIsColumn(true); }}>Use a flex column</Button>
      <Host width={360} style={{ width: 360, display: isColumn ? 'flex' : 'block', flexDirection: 'column' }}>
        <FillingList />
      </Host>
    </>
  );
}

/** A part that reports whether its item is shown, and hands focus on when it is not, as a part with a popup would. */
function ItemStatus(): React.JSX.Element {
  const { isShown, moveFocusOut } = Overflow.useItem();
  React.useLayoutEffect(() => {
    if (!isShown) moveFocusOut();
  }, [isShown, moveFocusOut]);
  return <output data-testid="status">{isShown ? 'shown' : 'not shown'}</output>;
}

function StatusRow({ labels }: { labels: readonly string[] }): React.JSX.Element {
  return (
    <Host width={400}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          {labels.map((label) => (label === 'Status' ? (
            <Overflow.Item key={label} value={label} collapse={['hide']} render={<div style={{ width: 120 }} />}>
              <ItemStatus />
            </Overflow.Item>
          ) : (
            <Overflow.Item key={label} value={label} render={fixedButton(100)}>{label}</Overflow.Item>
          )))}
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

function LateItem({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [isMounted, setIsMounted] = React.useState(false);
  const [renders, setRenders] = React.useState(0);
  return (
    <Host width={400}>
      <Button onClick={() => { setIsMounted(true); setRenders(renders + 1); }}>Render the action</Button>
      <Overflow.Root>
        <Overflow.List data-renders={renders} render={<Stack orientation="horizontal" gap="xs" />}>
          {isMounted && children}
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

/** The trigger holds a 40 px block per folded action, so every plan changes the width the next one reads. */
function GrowingTriggerRow(): React.JSX.Element {
  const labels = ['A', 'B', 'C', 'D', 'E'];
  return (
    <Host width={400}>
      <Overflow.Root>
        <Overflow.List render={<Stack orientation="horizontal" gap="0" />}>
          {labels.map((label) => (
            <Overflow.Item key={label} value={label} collapse={['menu']} render={fixedButton(50)}>{label}</Overflow.Item>
          ))}
          <Overflow.Menu>
            <Overflow.Trigger
              render={<button type="button" aria-label="More actions" style={{ display: 'flex', padding: 0, border: 0 }} />}
            >
              {labels.map((label) => (
                <Overflow.MenuItem key={label} value={label} render={<span style={{ width: 40, height: 20 }} />} />
              ))}
            </Overflow.Trigger>
          </Overflow.Menu>
        </Overflow.List>
      </Overflow.Root>
    </Host>
  );
}

/**
 * Sets the host width and waits for the first frame that can see the result: sizes are observed after the callbacks of
 * the frame that lays them out, so that is the second one.
 */
async function resizeOnce(canvasElement: HTMLElement, width: number): Promise<void> {
  setWidth(canvasElement, width);
  await nextFrames(2);
}

/** What is shown at each width, visited in order, each in the first frame that can see it. */
async function shownAtWidths(canvasElement: HTMLElement, widths: readonly number[]): Promise<Record<number, string>> {
  const shown: Record<number, string> = {};
  for (const width of widths) {
    await resizeOnce(canvasElement, width);
    shown[width] = shownLabels(canvasElement).join();
  }
  return shown;
}

async function expectFillingRestore(canvasElement: HTMLElement): Promise<void> {
  const narrowing = [360, 330, 310, 290, 270, 230, 210, 190, 170, 130];
  const left = await shownAtWidths(canvasElement, narrowing);
  await expect(left).toMatchObject({ 310: 'First,Second,End', 290: 'First,End', 210: 'First,End', 190: 'End' });
  await expect(await shownAtWidths(canvasElement, [...narrowing].reverse())).toEqual(left);

  const host = hostOf(canvasElement).getBoundingClientRect();
  const list = listOf(canvasElement);
  await expect(list.getBoundingClientRect().width).toBeCloseTo(host.width, 0);
  await expect(list.style.getPropertyValue('--overflow-content-size')).toBe('');
  await resizeOnce(canvasElement, 250);
  const end = requireItem(canvasElement, 'End').getBoundingClientRect();
  await expect(end.right).toBeCloseTo(hostOf(canvasElement).getBoundingClientRect().right, 0);
}

async function expectFoldedBesideTitle(canvasElement: HTMLElement, width: number): Promise<void> {
  // Narrower: the list is as wide as what it shows, so it fits beside the title again; the menu button is present and
  // shares the line of the shown actions.
  setWidth(canvasElement, width);
  await waitFor(() => expect(queryTrigger(canvasElement)).not.toBeNull());
  await nextFrames(2);
  await expect(isListWrapped(canvasElement)).toBe(false);
  await expect(hiddenLabels(canvasElement).length).toBeGreaterThan(0);
  await expectStable(canvasElement);
  await expectHiddenTakeNoSpace(canvasElement);
}

/** A hidden action adds neither width nor a gap: the shown actions and the menu button keep the list gap alone. */
async function expectHiddenTakeNoSpace(canvasElement: HTMLElement): Promise<void> {
  const gap = Number.parseFloat(getComputedStyle(listOf(canvasElement)).columnGap);
  await expect(gap).toBeGreaterThan(0);

  const hidden = itemsOf(canvasElement).filter((item) => item.hasAttribute('data-collapsed'));
  for (const item of hidden) await expect(getComputedStyle(item).position).toBe('absolute');

  const visible = [...shownItems(canvasElement), requireTrigger(canvasElement)]
    .map((element) => element.getBoundingClientRect());
  for (let index = 1; index < visible.length; index += 1) {
    await expect(Math.abs(visible[index].left - visible[index - 1].right - gap)).toBeLessThan(HALF_PIXEL);
  }
  const span = (visible.at(-1)?.right ?? 0) - visible[0].left;
  const occupied = visible.reduce((sum, box) => sum + box.width, 0) + gap * (visible.length - 1);
  await expect(Math.abs(span - occupied)).toBeLessThan(HALF_PIXEL);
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

async function untilShown(canvasElement: HTMLElement, labels: readonly string[]): Promise<void> {
  await waitFor(() => expect(shownLabels(canvasElement)).toEqual(labels));
}

async function expectOneWarning(canvasElement: HTMLElement, message: string): Promise<void> {
  const button = requireElement(canvasElement, 'button');
  const warn = spyOn(console, 'warn').mockImplementation(() => undefined);
  try {
    await userEvent.click(button);
    await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.stringContaining(message)));
    await userEvent.click(button);
    await nextFrames(FRAMES);
    await expect(warn).toHaveBeenCalledTimes(1);
  } finally {
    warn.mockRestore();
  }
}

/** At each width the host does not scroll sideways, and the action that hides is planned from its natural width. */
async function expectContainedInHost(canvasElement: HTMLElement): Promise<void> {
  const host = hostOf(canvasElement);
  for (const width of [800, 680, 200, 680, 720, 200]) {
    setWidth(canvasElement, width);
    await nextFrames(FRAMES);
    await expect(host.scrollWidth).toBe(host.clientWidth);
    await expect(requireItem(canvasElement, 'Hides').hasAttribute('data-collapsed')).toBe(width < 700);
  }
}

export {
  CompactRow,
  contentSize,
  DisclosureRow,
  expectContainedInHost,
  expectFillingRestore,
  expectFoldedBesideTitle,
  expectOneWarning,
  expectOutOfFlow,
  expectStable,
  FillingHosts,
  fixedButton,
  FRAMES,
  GrowingTriggerRow,
  hiddenLabels,
  HidingRow,
  Host,
  hostOf,
  isInsideList,
  isListWrapped,
  LateItem,
  listOf,
  MeasuredTriggerRow,
  menuRows,
  nextFrames,
  queryTrigger,
  requireElement,
  requireItem,
  requireTrigger,
  resizeOnce,
  ScrollableFillingRow,
  setWidth,
  shownLabels,
  snapshot,
  StatusRow,
  SwitchableTrigger,
  untilMeasured,
  untilShown,
  widthsOf,
};
