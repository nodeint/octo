import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Tooltip, TooltipContent, TooltipPopup, TooltipTrigger } from '@workspace/ds/tooltip';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/tooltip:
 * - The keyboard shortcut story shows the key as plain text, because `Kbd` lives in `@workspace/ui`.
 * - The disabled trigger wrapper uses an inline style instead of Tailwind classes.
 * - Each side is its own story, and the RTL story shows one side only.
 * - The RTL story passes `dir="rtl"` to the `TooltipPopup` (it renders in a portal) and uses a fixed Arabic
 *   string instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A short label that appears on hover or focus of its trigger. Use `Popover` for content the reader can interact with.',
      },
    },
  },
} satisfies Meta<typeof Tooltip>;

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
    <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
      <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
      <TooltipPopup>
        <TooltipContent>Add to library</TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const SideTop: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the top.' } } },
  render: (args, { viewMode }) => (
    <div style={{ paddingTop: '2.5rem' }}>
      <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>Top</TooltipTrigger>
        <TooltipPopup side="top" align="start">
          <TooltipContent>Add to library</TooltipContent>
        </TooltipPopup>
      </Tooltip>
    </div>
  ),
};

export const SideBottom: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the bottom.' } } },
  render: (args, { viewMode }) => (
    <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
      <TooltipTrigger render={<Button variant="outline" />}>Bottom</TooltipTrigger>
      <TooltipPopup side="bottom" align="start">
        <TooltipContent>Add to library</TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const SideLeft: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the left.' } } },
  render: (args, { viewMode }) => (
    <div style={{ paddingInlineStart: '10rem' }}>
      <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>Left</TooltipTrigger>
        <TooltipPopup side="left">
          <TooltipContent>Add to library</TooltipContent>
        </TooltipPopup>
      </Tooltip>
    </div>
  ),
};

export const SideRight: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'The popup opens above, below, left or right of its trigger; this one opens on the right.' } } },
  render: (args, { viewMode }) => (
    <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
      <TooltipTrigger render={<Button variant="outline" />}>Right</TooltipTrigger>
      <TooltipPopup side="right">
        <TooltipContent>Add to library</TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const DisabledTrigger: Story = {
  parameters: {
    ...OPEN_POPUP,
    docs: { description: { story: 'A disabled button takes no hover, so wrap it in an element that does.' } },
  },
  render: (args, { viewMode }) => (
    <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
      <TooltipTrigger render={<span style={{ display: 'inline-block', width: 'fit-content' }} />}>
        <Button variant="outline" disabled>Disabled</Button>
      </TooltipTrigger>
      <TooltipPopup side="bottom" align="start">
        <TooltipContent>This feature is currently unavailable</TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const Shortcut: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'An icon-only trigger whose label names its keyboard shortcut.' } } },
  render: (args, { viewMode }) => (
    <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
      <TooltipTrigger render={<Button variant="outline" size="sm" shape="icon" aria-label="Save" />}>
        <Icon name="download" />
      </TooltipTrigger>
      <TooltipPopup side="bottom" align="start">
        <TooltipContent>Save Changes ⌘S</TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const Rtl: Story = {
  parameters: { ...OPEN_POPUP, docs: { description: { story: 'In a right-to-left page the popup follows the inline direction.' } } },
  render: (args, { viewMode }) => (
    <div dir="rtl">
      <Tooltip defaultOpen={viewMode !== 'docs'} {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>نهاية السطر</TooltipTrigger>
        <TooltipPopup side="inline-end" dir="rtl">
          <TooltipContent>إضافة إلى المكتبة</TooltipContent>
        </TooltipPopup>
      </Tooltip>
    </div>
  ),
};
