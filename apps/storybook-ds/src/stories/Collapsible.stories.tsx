import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Collapsible, CollapsibleContent, CollapsibleIcon, CollapsibleTrigger } from '@workspace/ds/collapsible';
import { Flex } from '@workspace/ds/flex';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { Framed } from '../support/matrix';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/collapsible:
 * - Icons come from the `@workspace/ds` catalog (`chevron-down`, `chevron-right`) instead of lucide.
 * - Settings Panel is reduced to its controlled open state: a `Box` surface and a text trigger, without the input grid.
 * - The File Tree example is replaced by Nested, which shows the same guide line on a smaller tree.
 */

const GAPS = ['0', 'xs', 'sm', 'md', 'lg', 'xl'] as const;

const PANEL_TEXT = 'This panel can be expanded or collapsed to reveal additional content.';
const LONG_TEXT = 'A long paragraph that wraps over several lines inside the panel, so the measured height has to follow '
  + 'the content rather than a fixed value, and the panel keeps animating smoothly as it opens and closes. '
  + 'Resizing the window changes where each line breaks, and so the height the panel opens to.';
const TRIGGER_NAME = 'Product details';
const FIRST_CALL = 1;
const SECOND_CALL = 2;

/** `CSSProperties` has no key for a custom property, so the object is typed by its own shape. */
const RIGHT_CHEVRON_TURN: Record<string, string> = { '--collapsible-icon-open-rotate': '90deg' };

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the panel is open. Pass `onOpenChange` with it.' },
    defaultOpen: {
      control: 'boolean',
      description: 'Whether the panel starts open, when the open state is not controlled.',
    },
    disabled: { control: 'boolean', description: 'Ignores the trigger. The panel keeps its current state.' },
    onOpenChange: { control: false, description: 'Called with the next open state when the trigger is pressed.' },
    gap: {
      control: 'select',
      options: [undefined, ...GAPS],
      description: 'The space between the trigger and the panel. Default `sm`.',
    },
    render: { table: { disable: true } },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'A region that a trigger opens and closes, with the panel animating its height. Use it to hide '
          + 'secondary content in place; use `Tabs` to switch between peers, and `Dialog` to interrupt. The root is a '
          + '`Stack` and takes its `gap`. The trigger is a plain row: put a '
          + '`CollapsibleIcon` in it to show the state, or compose it with `Button` through `render` for a control. '
          + '`guide` on the panel draws a guide line and indents the content.',
      },
    },
  },
} satisfies Meta<typeof Collapsible>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A trigger, with the label first and the icon after it, above a panel of text and a link. */
function Details({ asButton = false }: { asButton?: boolean }): React.JSX.Element {
  return (
    <>
      <CollapsibleTrigger render={asButton ? <Button variant="plain" /> : undefined}>
        <Text>{TRIGGER_NAME}</Text>
        <CollapsibleIcon />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Stack align="start">
          <Text>{PANEL_TEXT}</Text>
          <LinkButton href="#">Learn more</LinkButton>
        </Stack>
      </CollapsibleContent>
    </>
  );
}

export const Demo: Story = {
  args: { defaultOpen: false, disabled: false },
  parameters: {
    docs: {
      description: {
        story: 'A trigger composed with `Button` through `render`. Use the controls to open it, disable the trigger, '
          + 'or change the gap.',
      },
    },
  },
  render: (args) => (
    <Collapsible {...args}>
      <Details asButton />
    </Collapsible>
  ),
};

export const OpenStates: Story = {
  parameters: { docs: { description: { story: 'The panel closed, open from the start, and with the trigger disabled.' } } },
  render: () => (
    <Stack gap="xl">
      <Framed caption="closed (default)">
        <Collapsible><Details /></Collapsible>
      </Framed>
      <Framed caption="defaultOpen">
        <Collapsible defaultOpen><Details /></Collapsible>
      </Framed>
      <Framed caption="disabled">
        <Collapsible disabled><Details /></Collapsible>
      </Framed>
      <Framed caption="disabled and defaultOpen">
        <Collapsible disabled defaultOpen><Details /></Collapsible>
      </Framed>
    </Stack>
  ),
};

export const Icons: Story = {
  parameters: {
    docs: {
      description: {
        story: '`CollapsibleIcon` is a `chevron-down` that turns half a turn. `name` picks another glyph, and '
          + '`--collapsible-icon-open-rotate` sets the turn.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      <Framed caption="default: chevron-down, 180deg">
        <Collapsible defaultOpen>
          <CollapsibleTrigger><Text>Release notes</Text><CollapsibleIcon /></CollapsibleTrigger>
          <CollapsibleContent><Text>{PANEL_TEXT}</Text></CollapsibleContent>
        </Collapsible>
      </Framed>
      <Framed caption='name="chevron-right", 90deg, before the label'>
        <Collapsible defaultOpen>
          <CollapsibleTrigger>
            <CollapsibleIcon name="chevron-right" style={RIGHT_CHEVRON_TURN} />
            <Text>Release notes</Text>
          </CollapsibleTrigger>
          <CollapsibleContent><Text>{PANEL_TEXT}</Text></CollapsibleContent>
        </Collapsible>
      </Framed>
      <Framed caption="closed: the glyph at rest">
        <Collapsible>
          <CollapsibleTrigger><Text>Release notes</Text><CollapsibleIcon /></CollapsibleTrigger>
          <CollapsibleContent><Text>{PANEL_TEXT}</Text></CollapsibleContent>
        </Collapsible>
      </Framed>
    </Stack>
  ),
};

export const Guides: Story = {
  parameters: {
    docs: {
      description: {
        story: '`guide` on the panel draws a line along its inline start edge and indents the content from it. '
          + '`borderWidth` and `borderType` style the line.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      <Collapsible defaultOpen>
        <CollapsibleTrigger><Text>Details</Text><CollapsibleIcon /></CollapsibleTrigger>
        <CollapsibleContent guide><Text>{PANEL_TEXT}</Text></CollapsibleContent>
      </Collapsible>
    </Stack>
  ),
};

export const HeaderTrigger: Story = {
  parameters: { docs: { description: { story: 'A trigger that spans a title row, above a panel of details.' } } },
  render: () => (
    <Collapsible>
      <CollapsibleTrigger>
        <Flex flex="grow"><Text render={<h4 />} variant="title-sm">Order #4189</Text></Flex>
        <CollapsibleIcon />
      </CollapsibleTrigger>
      <Flex radius="sm" bordered justify="space-between" px="lg" py="md">
        <Text variant="description">Status</Text>
        <Text>Shipped</Text>
      </Flex>
      <CollapsibleContent>
        <Box radius="sm" bordered px="lg" py="md">
          <Text render={<p />}>Shipping address</Text>
          <Text render={<p />} variant="description">100 Market St, San Francisco</Text>
        </Box>
      </CollapsibleContent>
    </Collapsible>
  ),
};

function Controlled(): React.JSX.Element {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger>
        <Text>{isOpen ? 'Show less' : 'Show more'}</Text>
        <CollapsibleIcon />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Text variant="description">Bottom corners follow the top ones until you set them apart.</Text>
      </CollapsibleContent>
    </Collapsible>
  );
}

export const ControlledOpen: Story = {
  parameters: { docs: { description: { story: 'A controlled root: the open state also picks the trigger label.' } } },
  render: () => <Controlled />,
};

function NestedLevel({ title, children }: { title: string; children?: React.ReactNode }): React.JSX.Element {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>
        <CollapsibleIcon name="chevron-right" style={RIGHT_CHEVRON_TURN} />
        <Text>{title}</Text>
      </CollapsibleTrigger>
      <CollapsibleContent guide>
        <Stack gap="xs">{children ?? <Text variant="description">No further levels.</Text>}</Stack>
      </CollapsibleContent>
    </Collapsible>
  );
}

export const Nested: Story = {
  parameters: {
    docs: { description: { story: 'Collapsibles nest: each level is a root with its own state and its own guide line.' } },
  },
  render: () => (
    <NestedLevel title="Workspace">
      <NestedLevel title="Packages">
        <NestedLevel title="ds" />
        <NestedLevel title="ui" />
      </NestedLevel>
      <NestedLevel title="Apps" />
    </NestedLevel>
  ),
};

export const Rtl: Story = {
  parameters: {
    docs: { description: { story: 'Inside `dir="rtl"` the trigger, the icon and the guide line mirror to the inline edges.' } },
  },
  render: () => (
    <Collapsible dir="rtl" defaultOpen>
      <CollapsibleTrigger>
        <Flex flex="grow"><Text render={<h4 />} variant="title-sm">الطلب #4189</Text></Flex>
        <CollapsibleIcon />
      </CollapsibleTrigger>
      <CollapsibleContent guide>
        <Box py="md">
          <Text render={<p />}>عنوان الشحن</Text>
          <Text render={<p />} variant="description">100 Market St, San Francisco</Text>
        </Box>
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const LongContent: Story = {
  parameters: {
    docs: { description: { story: 'The panel opens to the height of wrapped text, not to a fixed value.' } },
  },
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger><Text>Terms</Text><CollapsibleIcon /></CollapsibleTrigger>
      <CollapsibleContent guide><Text>{LONG_TEXT}</Text></CollapsibleContent>
    </Collapsible>
  ),
};

export const Toggle: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing the trigger opens the panel, and pressing it again closes it.' } } },
  render: () => (
    <Collapsible>
      <Details />
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: TRIGGER_NAME });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.getByText(PANEL_TEXT)).toBeVisible());
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
  },
};

export const Keyboard: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A focused trigger opens the panel with Enter and closes it with Space.' } } },
  render: () => (
    <Collapsible>
      <Details />
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: TRIGGER_NAME });
    trigger.focus();

    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));

    await userEvent.keyboard(' ');
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
  },
};

export const DisabledTrigger: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A disabled root disables its trigger and keeps the panel closed.' } } },
  render: () => (
    <Collapsible disabled>
      <Details />
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: TRIGGER_NAME });
    await expect(trigger).toBeDisabled();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

export const OpenChange: Story = {
  tags: ['!autodocs'],
  args: { onOpenChange: fn() },
  parameters: { docs: { description: { story: '`onOpenChange` receives the next open state: `true` to open, then `false` to close.' } } },
  render: (args) => (
    <Collapsible {...args}>
      <Details />
    </Collapsible>
  ),
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole('button', { name: TRIGGER_NAME });

    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenNthCalledWith(FIRST_CALL, true, expect.anything());

    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenNthCalledWith(SECOND_CALL, false, expect.anything());
  },
};

export const KeepMounted: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'With `keepMounted`, a closed panel stays in the document, hidden, so its content keeps its state.' } },
  },
  render: () => (
    <Collapsible>
      <CollapsibleTrigger><Text>{TRIGGER_NAME}</Text><CollapsibleIcon /></CollapsibleTrigger>
      <CollapsibleContent keepMounted><Text>{PANEL_TEXT}</Text></CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    const text = canvas.getByText(PANEL_TEXT);
    await expect(text).toBeInTheDocument();
    await expect(text).not.toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_NAME }));
    await waitFor(() => expect(text).toBeVisible());
  },
};
