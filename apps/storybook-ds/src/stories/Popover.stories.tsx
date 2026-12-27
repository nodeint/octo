import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Popover } from '@workspace/ds/popover';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/popover:
 * - Fixed widths use the `width` prop of `Popover.Content` instead of Tailwind width classes.
 * - The Demo fields use `Field orientation="horizontal"` instead of the Tailwind grid.
 * - The RTL story passes `dir="rtl"` to each `Popover.Popup` (it renders in a portal) and uses fixed Arabic
 *   strings instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Popover',
  component: Popover.Root,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The popover renders open so the screenshot captures its popup. The docs page renders it closed. */
const OPEN_POPUP = { screenshot: 'popup' } as const;

export const Demo: Story = {
  parameters: { ...OPEN_POPUP },
  render: (args, { viewMode }) => (
    <Popover.Root defaultOpen={viewMode !== 'docs'} {...args}>
      <Popover.Trigger render={<Button variant="outline" />}>Open popover</Popover.Trigger>
      <Popover.Portal><Popover.Positioner><Popover.Popup><Popover.Content width="xl">
        <Popover.Header>
          <Popover.HeaderContent>
            <Popover.Title>Dimensions</Popover.Title>
            <Popover.Description>Set the dimensions for the layer.</Popover.Description>
          </Popover.HeaderContent>
        </Popover.Header>
        <Popover.Body><Field.Group>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-demo-width">Width</Field.Label>
            <Input id="popover-demo-width" width="md" defaultValue="100%" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-demo-max-width">Max. width</Field.Label>
            <Input id="popover-demo-max-width" width="md" defaultValue="300px" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-demo-height">Height</Field.Label>
            <Input id="popover-demo-height" width="md" defaultValue="25px" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-demo-max-height">Max. height</Field.Label>
            <Input id="popover-demo-max-height" width="md" defaultValue="none" />
          </Field.Root>
        </Field.Group></Popover.Body>
      </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  ),
};

export const Basic: Story = {
  render: (args) => (
    <Popover.Root {...args}>
      <Popover.Trigger render={<Button variant="outline" />}>Open Popover</Popover.Trigger>
      <Popover.Portal><Popover.Positioner align="start"><Popover.Popup><Popover.Content>
        <Popover.Header>
          <Popover.HeaderContent>
            <Popover.Title>Dimensions</Popover.Title>
            <Popover.Description>Set the dimensions for the layer.</Popover.Description>
          </Popover.HeaderContent>
        </Popover.Header>
      </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  ),
};

export const Align: Story = {
  render: (args) => (
    <Box style={{ display: 'flex', gap: '1.5rem' }}>
      {(['start', 'center', 'end'] as const).map((align) => (
        <Popover.Root key={align} {...args}>
          <Popover.Trigger render={<Button variant="outline" size="sm" />}>
            {align.charAt(0).toUpperCase() + align.slice(1)}
          </Popover.Trigger>
          <Popover.Portal><Popover.Positioner align={align}><Popover.Popup><Popover.Content width="md">
            Aligned to {align}
          </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
        </Popover.Root>
      ))}
    </Box>
  ),
};

export const WithForm: Story = {
  name: 'With Form',
  render: (args) => (
    <Popover.Root {...args}>
      <Popover.Trigger render={<Button variant="outline" />}>Open Popover</Popover.Trigger>
      <Popover.Portal><Popover.Positioner align="start"><Popover.Popup><Popover.Content width="lg">
        <Popover.Header>
          <Popover.HeaderContent>
            <Popover.Title>Dimensions</Popover.Title>
            <Popover.Description>Set the dimensions for the layer.</Popover.Description>
          </Popover.HeaderContent>
        </Popover.Header>
        <Popover.Body><Field.Group>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-width">Width</Field.Label>
            <Input id="popover-width" width="md" defaultValue="100%" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-height">Height</Field.Label>
            <Input id="popover-height" width="md" defaultValue="25px" />
          </Field.Root>
        </Field.Group></Popover.Body>
      </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  ),
};

export const WithFooter: Story = {
  name: 'With Footer',
  render: (args) => (
    <Popover.Root {...args}>
      <Popover.Trigger render={<Button variant="outline" />}>Open Popover</Popover.Trigger>
      <Popover.Portal><Popover.Positioner align="start"><Popover.Popup><Popover.Content width="lg">
        <Popover.Header>
          <Popover.HeaderContent>
            <Popover.Title>Discard changes</Popover.Title>
            <Popover.Description>Unsaved changes to the layer are lost.</Popover.Description>
          </Popover.HeaderContent>
        </Popover.Header>
        <Popover.Footer>
          <Button variant="outline" size="sm">Cancel</Button>
          <Button size="sm">Discard</Button>
        </Popover.Footer>
      </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  ),
};

const RTL_SIDES = [
  ['left', 'يسار'],
  ['top', 'أعلى'],
  ['bottom', 'أسفل'],
  ['right', 'يمين'],
  ['inline-start', 'بداية السطر'],
  ['inline-end', 'نهاية السطر'],
] as const;

export const Rtl: Story = {
  name: 'RTL',
  render: (args) => (
    <Box dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
      {RTL_SIDES.map(([side, label]) => (
        <Popover.Root key={side} {...args}>
          <Popover.Trigger render={<Button variant="outline" />}>{label}</Popover.Trigger>
          <Popover.Portal><Popover.Positioner side={side}><Popover.Popup dir="rtl"><Popover.Content>
            <Popover.Header>
              <Popover.HeaderContent>
                <Popover.Title>الأبعاد</Popover.Title>
                <Popover.Description>تعيين الأبعاد للطبقة.</Popover.Description>
              </Popover.HeaderContent>
            </Popover.Header>
          </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
        </Popover.Root>
      ))}
    </Box>
  ),
};
