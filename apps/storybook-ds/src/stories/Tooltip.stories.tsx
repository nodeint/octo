import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Tooltip } from '@workspace/ds/tooltip';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/tooltip:
 * - The keyboard shortcut story shows the key as plain text.
 * - The disabled trigger wrapper uses an inline style instead of Tailwind classes.
 * - Each side is its own story, and the RTL story shows one side only.
 * - The RTL story passes `dir="rtl"` to the `Tooltip.Popup` (it renders in a portal) and uses a fixed Arabic
 *   string instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip.Root,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A short label that appears on hover or focus of its trigger. Use `Popover` for content the reader can interact with.',
      },
    },
  },
} satisfies Meta<typeof Tooltip.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The tooltip renders open so the screenshot captures its popup. The docs page renders it closed. A popup flips to the
 * opposite side when the viewport has no room, so `SideTop` and `SideLeft` pad the side they open toward. A popup wider
 * than its trigger starts at the trigger edge, so the screenshot never reaches past the left edge of the page.
 */
const OPEN_POPUP = { screenshot: 'popup' } as const;

export const Demo: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A tooltip on a button. Hover or focus the button to read it.' } },
  },
  render: (args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Tooltip.Trigger render={<Button variant="outline" />}>Hover</Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Positioner><Tooltip.Popup>
        <Tooltip.Content>Add to library<Tooltip.Arrow /></Tooltip.Content>
      </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const SideTop: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the top.' } } },
  render: (args, { viewMode }) => (
    <div style={{ paddingTop: '2.5rem' }}>
      <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
        <Tooltip.Trigger render={<Button variant="outline" />}>Top</Tooltip.Trigger>
        <Tooltip.Portal><Tooltip.Positioner side="top" align="start"><Tooltip.Popup>
          <Tooltip.Content>Add to library<Tooltip.Arrow /></Tooltip.Content>
        </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
      </Tooltip.Root>
    </div>
  ),
};

export const SideBottom: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the bottom.' } } },
  render: (args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Tooltip.Trigger render={<Button variant="outline" />}>Bottom</Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Positioner side="bottom" align="start"><Tooltip.Popup>
        <Tooltip.Content>Add to library<Tooltip.Arrow /></Tooltip.Content>
      </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const SideLeft: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the left.' } } },
  render: (args, { viewMode }) => (
    <div style={{ paddingInlineStart: '10rem' }}>
      <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
        <Tooltip.Trigger render={<Button variant="outline" />}>Left</Tooltip.Trigger>
        <Tooltip.Portal><Tooltip.Positioner side="left"><Tooltip.Popup>
          <Tooltip.Content>Add to library<Tooltip.Arrow /></Tooltip.Content>
        </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
      </Tooltip.Root>
    </div>
  ),
};

export const SideRight: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the right.' } } },
  render: (args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Tooltip.Trigger render={<Button variant="outline" />}>Right</Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Positioner side="right"><Tooltip.Popup>
        <Tooltip.Content>Add to library<Tooltip.Arrow /></Tooltip.Content>
      </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const DisabledTrigger: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A disabled button takes no hover, so wrap it in an element that does.' } },
  },
  render: (args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Tooltip.Trigger render={<span style={{ display: 'inline-block', width: 'fit-content' }} />}>
        <Button variant="outline" disabled>Disabled</Button>
      </Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Positioner side="bottom" align="start"><Tooltip.Popup>
        <Tooltip.Content>This feature is currently unavailable<Tooltip.Arrow /></Tooltip.Content>
      </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const Shortcut: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'An icon-only trigger whose label names its keyboard shortcut.' } } },
  render: (args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Tooltip.Trigger render={<Button variant="outline" size="sm" shape="icon" aria-label="Save" />}>
        <Icon name="download" />
      </Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Positioner side="bottom" align="start"><Tooltip.Popup>
        <Tooltip.Content>Save Changes ⌘S<Tooltip.Arrow /></Tooltip.Content>
      </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const Rtl: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'In a right-to-left page the popup follows the inline direction.' } } },
  render: (args, { viewMode }) => (
    <div dir="rtl">
      <Tooltip.Root defaultOpen={viewMode !== 'docs'} {...args}>
        <Tooltip.Trigger render={<Button variant="outline" />}>نهاية السطر</Tooltip.Trigger>
        <Tooltip.Portal><Tooltip.Positioner side="inline-end"><Tooltip.Popup dir="rtl">
          <Tooltip.Content>إضافة إلى المكتبة<Tooltip.Arrow /></Tooltip.Content>
        </Tooltip.Popup></Tooltip.Positioner></Tooltip.Portal>
      </Tooltip.Root>
    </div>
  ),
};

/** A corner radius far beyond the arrow's default padding, so the measured padding shows in the arrow's place. */
const LARGE_RADIUS = 16;

const callerPositionerRef = React.createRef<HTMLDivElement>();

export const CallerRefKeepsArrowOffCorner: Story = {
  tags: ['!autodocs'],
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'With a caller `ref` on the positioner, the arrow still keeps off the rounded corner.' } },
  },
  render: (args) => (
    <Tooltip.Root defaultOpen {...args}>
      <Tooltip.Trigger render={<Button variant="outline" size="sm" shape="icon" aria-label="Save" />}>
        <Icon name="download" />
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner ref={callerPositionerRef} side="bottom" align="start">
          <Tooltip.Popup>
            <Tooltip.Content style={{ borderRadius: LARGE_RADIUS }}>
              Save changes to the library
              <Tooltip.Arrow />
            </Tooltip.Content>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  ),
  play: async ({ canvasElement }) => {
    const { body } = canvasElement.ownerDocument;
    await within(body).findByText('Save changes to the library');
    const content = body.querySelector<HTMLElement>('[data-tooltip="content"]');
    const arrow = body.querySelector<HTMLElement>('[data-tooltip="arrow"]');
    if (content === null || arrow === null) throw new Error('The tooltip is not open.');
    await waitFor(() => expect(callerPositionerRef.current).toContainElement(content));
    await waitFor(() => expect(arrow.getBoundingClientRect().left - content.getBoundingClientRect().left)
      .toBeGreaterThanOrEqual(LARGE_RADIUS));
  },
};

const followedPositionerRef = React.createRef<HTMLDivElement>();

/** An open tooltip whose positioner element is replaced by another. */
function ReplaceablePositioner(): React.JSX.Element {
  const [replaced, setReplaced] = React.useState(false);
  return (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger render={<Button variant="outline" size="sm" shape="icon" aria-label="Save" />}>
        <Icon name="download" />
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner
          ref={followedPositionerRef}
          side="bottom"
          align="start"
          render={replaced ? <section /> : <div />}
        >
          <Tooltip.Popup>
            <Tooltip.Content style={{ borderRadius: LARGE_RADIUS }}>
              <button type="button" onClick={() => setReplaced(true)}>Replace element</button>
              <Tooltip.Arrow />
            </Tooltip.Content>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export const CallerRefFollowsRender: Story = {
  tags: ['!autodocs'],
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A caller `ref` holds the current positioner element after `render` replaces it.' } },
  },
  render: () => <ReplaceablePositioner />,
  play: async ({ canvasElement }) => {
    const { body } = canvasElement.ownerDocument;
    const button = await within(body).findByRole('button', { name: 'Replace element' });
    const positioner = (): Element | null => body.querySelector('[data-tooltip="positioner"]');
    await waitFor(() => expect(followedPositionerRef.current).toBe(positioner()));
    await userEvent.click(button);
    await waitFor(() => expect(positioner()?.tagName).toBe('SECTION'));
    await expect(followedPositionerRef.current).toBe(positioner());
  },
};
