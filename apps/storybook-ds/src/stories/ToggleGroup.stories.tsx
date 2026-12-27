import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@workspace/ds/field';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';
import * as React from 'react';
import { expect, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const VARIANTS = ['ghost', 'outline', 'secondary'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const ORIENTATIONS = ['horizontal', 'vertical'] as const;
const LAYOUTS = ['separated', 'grouped'] as const;

/* The icon catalog has no bold, italic or underline glyph, so these use the closest names: pencil, type, minus. */
const FORMATS = [
  { value: 'bold', icon: 'pencil' },
  { value: 'italic', icon: 'type' },
  { value: 'underline', icon: 'minus' },
] as const;

const SIDES = ['Top', 'Bottom', 'Left', 'Right'] as const;

const FONT_WEIGHTS = [
  { value: 'light', label: 'Light', weight: 300 },
  { value: 'normal', label: 'Normal', weight: 400 },
  { value: 'medium', label: 'Medium', weight: 500 },
  { value: 'bold', label: 'Bold', weight: 700 },
] as const;

const RTL_VIEWS = [
  { value: 'list', label: 'قائمة' },
  { value: 'grid', label: 'شبكة' },
  { value: 'cards', label: 'بطاقات' },
] as const;

function FormatToggles({ prefix = 'Toggle' }: { prefix?: string }): React.JSX.Element {
  return (
    <>
      {FORMATS.map((format) => (
        <Toggle key={format.value} value={format.value} shape="icon" aria-label={`${prefix} ${format.value}`}>
          <Icon name={format.icon} />
        </Toggle>
      ))}
    </>
  );
}

const meta = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS, description: 'Sets the fill, text and border of the toggles inside, over their own variant. Default `ghost`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale. The toggles inside take it and cannot override it.' },
    layout: { control: 'inline-radio', options: LAYOUTS, description: 'Stands the toggles apart, or joins them in one frame. Default `separated`.' },
    orientation: { control: 'inline-radio', options: ORIENTATIONS, description: 'The direction the toggles lay out in. Default `horizontal`.' },
    wrap: { control: 'boolean', description: 'Toggles wrap onto the next line, and the group can shrink below its content width.' },
    multiple: { control: 'boolean', description: 'Allow more than one toggle to be pressed at once.' },
    disabled: { control: 'boolean', description: 'Disables every toggle inside.' },
    value: { control: false, description: 'Controlled list of pressed toggle values.' },
    defaultValue: { control: false, description: 'Initial list of pressed toggle values when uncontrolled.' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { variant: 'outline' },
  parameters: {
    docs: {
      description: {
        component: [
          'Groups `Toggle`s that share a value: one pressed at a time, or several with `multiple`.',
          'Use it for related options; use `ButtonGroup` to join actions and `RadioGroup` for a choice in a form.',
          '',
          '- Each `Toggle` inside needs a unique `value`.',
          '- The group `variant` and `size` override those of its toggles.',
          '- `layout` stands the toggles apart or joins them in one frame. With a frame, `outline` draws its border on the frame.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof ToggleGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'Three formatting toggles that can be pressed together. Use the controls to change the variant, size and orientation.' } } },
  args: { multiple: true, 'aria-label': 'Text format' },
  render: (args) => (
    <ToggleGroup {...args}>
      <FormatToggles />
    </ToggleGroup>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'A group `variant` sets the fill, text and border of the toggles inside. The last toggle is disabled.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['group']}>
      {(variant) => (
        <ToggleGroup variant={variant} multiple defaultValue={['bold', 'italic']} aria-label={variant}>
          <FormatToggles prefix={variant} />
          <Toggle value="disabled" shape="icon" aria-label={`${variant} disabled`} disabled>
            <Icon name="check" />
          </Toggle>
        </ToggleGroup>
      )}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['group']}>
      {(size) => (
        <ToggleGroup variant="outline" size={size} defaultValue={['Top']} aria-label={size}>
          {SIDES.map((side) => <Toggle key={side} value={side} aria-label={`${size} ${side}`}>{side}</Toggle>)}
        </ToggleGroup>
      )}
    </Matrix>
  ),
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'A vertical group is a list of rows whose toggles fill the width.' } } },
  render: () => (
    <Matrix rows={['pressed']} columns={ORIENTATIONS}>
      {(_row, orientation) => (
        <ToggleGroup variant="outline" orientation={orientation} multiple defaultValue={['bold', 'italic']} aria-label={orientation}>
          <FormatToggles prefix={orientation} />
        </ToggleGroup>
      )}
    </Matrix>
  ),
};

export const Layouts: Story = {
  parameters: { docs: { description: { story: 'Every `layout` in every `variant`, horizontal and vertical, with the first toggle pressed.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={LAYOUTS}>
      {(variant, layout) => (
        <Flex gap="md" align="flex-start">
          {ORIENTATIONS.map((orientation) => (
            <ToggleGroup
              key={orientation}
              variant={variant}
              layout={layout}
              orientation={orientation}
              defaultValue={['bold']}
              aria-label={`${variant} ${layout} ${orientation}`}
            >
              <FormatToggles prefix={`${variant} ${layout} ${orientation}`} />
            </ToggleGroup>
          ))}
        </Flex>
      )}
    </Matrix>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'A disabled group blocks every toggle inside.' } } },
  args: { disabled: true, 'aria-label': 'Disabled text format' },
  render: (args) => (
    <ToggleGroup {...args}>
      <FormatToggles prefix="Disabled" />
    </ToggleGroup>
  ),
};

function FontWeightSelector(args: React.ComponentProps<typeof ToggleGroup>): React.JSX.Element {
  const [fontWeight, setFontWeight] = React.useState<string>('normal');
  return (
    <Field.Root>
      <Field.Label>Font Weight</Field.Label>
      <ToggleGroup
        {...args}
        value={[fontWeight]}
        onValueChange={(value) => {
          const [next] = value;
          if (next) {
            setFontWeight(next);
          }
        }}
      >
        {FONT_WEIGHTS.map((item) => (
          <Toggle
            key={item.value}
            value={item.value}
            aria-label={item.label}
            style={{ flexDirection: 'column', justifyContent: 'center', width: '4rem', height: '4rem' }}
          >
            <Text style={{ fontSize: '1.5rem', lineHeight: 1, fontWeight: item.weight }}>Aa</Text>
            <Text style={{ fontSize: '0.75rem', color: 'var(--paint-fg-subtle)' }}>{item.label}</Text>
          </Toggle>
        ))}
      </ToggleGroup>
      <Field.Description>
        Use <Text variant="code" render={<code />}>font-{fontWeight}</Text> to set the font weight.
      </Field.Description>
    </Field.Root>
  );
}

export const Custom: Story = {
  parameters: { docs: { description: { story: 'Controlled single selection with custom toggle content inside a `Field`.' } } },
  args: { size: 'lg', style: { gap: '0.5rem' } },
  render: (args) => <FontWeightSelector {...args} />,
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'The toggles run right to left under `dir="rtl"`.' } } },
  args: { defaultValue: ['list'], dir: 'rtl' },
  render: (args) => (
    <ToggleGroup {...args}>
      {RTL_VIEWS.map((view) => (
        <Toggle key={view.value} value={view.value} aria-label={view.label}>{view.label}</Toggle>
      ))}
    </ToggleGroup>
  ),
};

export const SingleSelection: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Without `multiple`, pressing a toggle releases the one that was pressed.' } } },
  args: { defaultValue: ['Top'], 'aria-label': 'Side' },
  render: (args) => (
    <ToggleGroup {...args}>
      {SIDES.map((side) => <Toggle key={side} value={side}>{side}</Toggle>)}
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Left' }));
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', { name: 'Top' })).toHaveAttribute('aria-pressed', 'false');
  },
};
