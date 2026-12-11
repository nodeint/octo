import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@workspace/ds/popover';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/popover:
 * - Fixed widths use the `width` prop of `PopoverContent` instead of Tailwind width classes.
 * - The Demo fields use `Field orientation="horizontal"` instead of the Tailwind grid.
 * - The RTL story passes `dir="rtl"` to each `PopoverPopup` (it renders in a portal) and uses fixed Arabic
 *   strings instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The popover renders open so the screenshot captures its popup. The docs page renders it closed. */
const OPEN_POPUP = { screenshot: 'popup' } as const;

export const Demo: Story = {
  parameters: { ...OPEN_POPUP },
  render: (args, { viewMode }) => (
    <Popover defaultOpen={viewMode !== 'docs'} {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverPopup><PopoverContent width="xl">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <Field.Group>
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
        </Field.Group>
      </PopoverContent></PopoverPopup>
    </Popover>
  ),
};

export const Basic: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>Open Popover</PopoverTrigger>
      <PopoverPopup align="start"><PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent></PopoverPopup>
    </Popover>
  ),
};

export const Align: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1.5rem' }}>
      {(['start', 'center', 'end'] as const).map((align) => (
        <Popover key={align} {...args}>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            {align.charAt(0).toUpperCase() + align.slice(1)}
          </PopoverTrigger>
          <PopoverPopup align={align}><PopoverContent width="md">
            Aligned to {align}
          </PopoverContent></PopoverPopup>
        </Popover>
      ))}
    </div>
  ),
};

export const WithForm: Story = {
  name: 'With Form',
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>Open Popover</PopoverTrigger>
      <PopoverPopup align="start"><PopoverContent width="lg">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <Field.Group>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-width">Width</Field.Label>
            <Input id="popover-width" width="md" defaultValue="100%" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label htmlFor="popover-height">Height</Field.Label>
            <Input id="popover-height" width="md" defaultValue="25px" />
          </Field.Root>
        </Field.Group>
      </PopoverContent></PopoverPopup>
    </Popover>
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
    <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
      {RTL_SIDES.map(([side, label]) => (
        <Popover key={side} {...args}>
          <PopoverTrigger render={<Button variant="outline" />}>{label}</PopoverTrigger>
          <PopoverPopup side={side} dir="rtl"><PopoverContent>
            <PopoverHeader>
              <PopoverTitle>الأبعاد</PopoverTitle>
              <PopoverDescription>تعيين الأبعاد للطبقة.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent></PopoverPopup>
        </Popover>
      ))}
    </div>
  ),
};
