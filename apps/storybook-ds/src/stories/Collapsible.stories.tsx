import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Collapsible } from '@workspace/ds/collapsible';
import { Grid } from '@workspace/ds/grid';
import { Guide } from '@workspace/ds/guide';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';
import { type ReactNode, useId, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect, userEvent, waitFor } from 'storybook/test';

import { Framed } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const DETAILS_LABEL = 'Deployment details';
const RIGHT_CHEVRON_TURN: Readonly<Record<string, string>> = { '--collapsible-icon-open-rotate': '90deg' };

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible.Root,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'The current open state when controlled by the caller.' },
    defaultOpen: { control: false, description: 'The initial open state in uncontrolled mode.' },
    disabled: { control: 'boolean', description: 'Disables the trigger while preserving the current open state.' },
    onOpenChange: { control: false, description: 'Receives the requested open state and event details.' },
    children: { control: false, description: 'The trigger and panel, with an optional icon and guide.' },
    render: { control: false, description: 'Replaces the default Stack root, giving the caller control of its layout.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'An inline disclosure that animates the height of one panel. Use it for secondary details, '
          + 'such as deployment metadata, and use Tabs to switch between peer views. Compose the trigger with '
          + 'Button through `render` for a styled control, add Collapsible.Icon for a visual state cue, and put '
          + 'Collapsible.Guide in Collapsible.Panel, and any block padding on an element inside it so the panel can collapse to zero height.',
      },
    },
  },
} satisfies Meta<typeof Collapsible.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

function DeploymentMetadata(): React.JSX.Element {
  return (
    <Grid<'dl'> render={<dl />} columns={2} gap="md" p="md" radius="sm" variant="subtle" style={{ margin: 0 }}>
      <div>
        <Text<'dt'> render={<dt />} variant="caption">Environment</Text>
        <Text<'dd'> render={<dd />} variant="label" style={{ margin: 0 }}>Production</Text>
      </div>
      <div>
        <Text<'dt'> render={<dt />} variant="caption">Region</Text>
        <Text<'dd'> render={<dd />} variant="label" style={{ margin: 0 }}>Singapore</Text>
      </div>
    </Grid>
  );
}

export const Demo: Story = {
  args: { open: true, disabled: false },
  parameters: {
    docs: {
      description: { story: 'Toggle the deployment details with the trigger or use the controls to set the open and disabled states.' },
    },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<Collapsible.Root.Props>();
    return (
      <Stack bordered radius="lg" p="lg" gap="lg">
        <Stack gap="xs">
          <Text render={<h3 />} variant="title-sm" style={{ margin: 0 }}>Web dashboard</Text>
          <Text variant="description">Latest deployment · v2.14.0</Text>
        </Stack>
        <Collapsible.Root
          {...args}
          onOpenChange={(open, details) => {
            args.onOpenChange?.(open, details);
            updateArgs({ open });
          }}
        >
          <Collapsible.Trigger render={<Button variant="outline" justify="space-between" />}>
            {DETAILS_LABEL}
            <Collapsible.Icon />
          </Collapsible.Trigger>
          <Collapsible.Panel><Box pt="xs"><Box pt="sm"><DeploymentMetadata /></Box></Box></Collapsible.Panel>
        </Collapsible.Root>
      </Stack>
    );
  },
};

export const OpenStates: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Compare initially closed and open panels, with their triggers enabled or disabled.' } },
  },
  render: () => (
    <Grid columns={2} gap="lg">
      {(['Enabled', 'Disabled'] as const).map((availability) => (
        <Stack key={availability} gap="md">
          {(['Closed', 'Open'] as const).map((state) => (
            <Framed key={state} caption={`${availability} · ${state}`}>
              <Collapsible.Root defaultOpen={state === 'Open'} disabled={availability === 'Disabled'}>
                <Collapsible.Trigger render={<TextButton variant="ghost" />}>
                  <Collapsible.Icon />
                  <Text variant="label">Build settings</Text>
                </Collapsible.Trigger>
                <Collapsible.Panel><Box pt="xs">
                  <Box pt="sm"><Text variant="description">Build command <code>pnpm build</code></Text></Box>
                </Box></Collapsible.Panel>
              </Collapsible.Root>
            </Framed>
          ))}
        </Stack>
      ))}
    </Grid>
  ),
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'The plain trigger draws a focus ring during keyboard navigation, verified under Vitest with a real Tab press.' } },
  },
  render: () => (
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger render={<TextButton variant="ghost" />}>
        <Collapsible.Icon />
        <Text variant="label">Deployment region</Text>
      </Collapsible.Trigger>
      <Collapsible.Panel><Box pt="xs"><Box pt="sm"><Text variant="description">Singapore</Text></Box></Box></Collapsible.Panel>
    </Collapsible.Root>
  ),
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const trigger = canvas.getByRole('button', { name: 'Deployment region' });

    await pointer.tab();
    await expect(trigger).toHaveFocus();
    await expect(getComputedStyle(trigger).boxShadow).not.toBe('none');
    await expect(getComputedStyle(trigger).outlineStyle).toBe('solid');
    await expect(getComputedStyle(trigger).outlineWidth).toBe('1px');
  },
};

function ControlledDeployment(): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap="md" align="start">
      <Button variant="outline" size="sm" onClick={() => setOpen(!open)}>
        {open ? 'Hide details' : 'Show details'}
      </Button>
      <Collapsible.Root
        aria-label="Deployment"
        open={open}
        onOpenChange={setOpen}
        render={<Stack<'section'> render={<section />} bordered radius="md" p="md" gap="sm" />}
        style={{ alignSelf: 'stretch' }}
      >
        <Collapsible.Trigger render={<TextButton variant="ghost" />} style={{ justifyContent: 'space-between' }}>
          <Text variant="label">{DETAILS_LABEL}</Text>
          <Collapsible.Icon />
        </Collapsible.Trigger>
        <Collapsible.Panel><Box pt="xs"><Box pt="sm"><DeploymentMetadata /></Box></Box></Collapsible.Panel>
      </Collapsible.Root>
    </Stack>
  );
}

export const ControlledOpen: Story = {
  parameters: {
    docs: { description: { story: 'An external button and the disclosure trigger share one open state through `open` and `onOpenChange`.' } },
  },
  render: () => <ControlledDeployment />,
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: DETAILS_LABEL });
    await userEvent.click(canvas.getByRole('button', { name: 'Show details' }));
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(trigger);
    await expect(canvas.getByRole('button', { name: 'Show details' })).toBeVisible();
  },
};

function Group({ label, children }: { label: string; children: ReactNode }): React.JSX.Element {
  return (
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger render={<TextButton variant="ghost" />}>
        <Guide.Anchor><Collapsible.Icon name="chevron-right" style={RIGHT_CHEVRON_TURN} /></Guide.Anchor>
        <Text variant="label">{label}</Text>
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <Collapsible.Guide>
          <Box py="sm">{children}</Box>
        </Collapsible.Guide>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

export const Nested: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Each nested group manages its own panel, with an inline-start guide and a right chevron that turns 90 degrees.',
      },
    },
  },
  render: () => (
    <Box bordered radius="md" p="lg">
      <Group label="Deployment configuration">
        <Group label="Environment variables">
          <Stack gap="xs">
            <Text variant="code">APP_ENV=production</Text>
            <Text variant="code">LOG_LEVEL=info</Text>
          </Stack>
        </Group>
      </Group>
    </Box>
  ),
};

function ReleaseNotes({ children, label }: { children: ReactNode; label: string }): React.JSX.Element {
  return (
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger render={<TextButton variant="ghost" />} style={{ justifyContent: 'space-between' }}>
        <Text variant="label">{label}</Text>
        <Collapsible.Icon />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <Collapsible.Guide>
          <Box py="sm">
            <Text render={<p />} variant="body-sm" style={{ margin: 0 }}>{children}</Text>
          </Box>
        </Collapsible.Guide>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

export const Rtl: Story = {
  parameters: {
    docs: { description: { story: 'In a right-to-left layout, the guide follows the inline start edge and the chevron sits after the label.' } },
  },
  render: () => (
    <Box dir="rtl" lang="ar" bordered radius="md" p="lg">
      <ReleaseNotes label="ملاحظات الإصدار">
        يتضمن هذا الإصدار تحسينات في سرعة تحميل لوحة التحكم وتصدير التقارير.
      </ReleaseNotes>
    </Box>
  ),
};

export const LongContent: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'A narrow release-notes panel expands to the measured height of its wrapped text.' } },
  },
  render: () => (
    <ReleaseNotes label="Release notes">
      Reports now open with the date range you last used. If you share a report by copying its URL, recipients
      see the filters included in the link. Scheduled exports continue to use the filters saved with the schedule.
    </ReleaseNotes>
  ),
};

export const HiddenUntilFound: Story = {
  parameters: {
    docs: { description: { story: 'In a browser that supports find-in-page for hidden content, searching for “DEP-2140” reveals the audit record.' } },
  },
  render: () => (
    <Box bordered radius="md" p="md">
      <Collapsible.Root>
        <Collapsible.Trigger render={<TextButton variant="ghost" />} style={{ justifyContent: 'space-between' }}>
          <Text variant="label">Audit record</Text>
          <Collapsible.Icon />
        </Collapsible.Trigger>
        <Collapsible.Panel hiddenUntilFound><Box pt="xs">
          <Box pt="sm"><Text variant="description">Deployment ID <code>DEP-2140</code></Text></Box>
        </Box></Collapsible.Panel>
      </Collapsible.Root>
    </Box>
  ),
};

export const KeepMounted: Story = {
  parameters: {
    docs: { description: { story: 'A draft typed into the panel survives closing and reopening because `keepMounted` preserves the field.' } },
  },
  render: function Render() {
    const summaryId = useId();

    return (
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger render={<Button variant="outline" />}>
          Release notes draft
          <Collapsible.Icon />
        </Collapsible.Trigger>
        <Collapsible.Panel keepMounted><Box pt="xs">
          <Stack gap="xs" pt="sm">
            <Text<'label'> render={<label />} variant="label" htmlFor={summaryId}>Summary</Text>
            <Input id={summaryId} placeholder="Summarize this release" />
          </Stack>
        </Box></Collapsible.Panel>
      </Collapsible.Root>
    );
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Release notes draft' });
    const summary = canvas.getByRole('textbox', { name: 'Summary' });
    const draft = 'Faster report exports';

    await userEvent.type(summary, draft);
    await userEvent.click(trigger);
    await waitFor(() => expect(summary).not.toBeVisible());
    await userEvent.click(trigger);
    await expect(canvas.getByRole('textbox', { name: 'Summary' })).toHaveValue(draft);
  },
};

export const Keyboard: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Enter expands the focused trigger and Space collapses it again.' } },
  },
  render: () => (
    <Collapsible.Root>
      <Collapsible.Trigger render={<Button variant="outline" justify="flex-start" />}>
        <Collapsible.Icon />
        {DETAILS_LABEL}
      </Collapsible.Trigger>
      <Collapsible.Panel><Box pt="xs"><Box pt="sm"><DeploymentMetadata /></Box></Box></Collapsible.Panel>
    </Collapsible.Root>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: DETAILS_LABEL });
    trigger.focus();

    await userEvent.keyboard('{Enter}');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText('Singapore')).toBeVisible());

    await userEvent.keyboard(' ');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(canvas.queryByText('Singapore')).not.toBeInTheDocument());
  },
};
