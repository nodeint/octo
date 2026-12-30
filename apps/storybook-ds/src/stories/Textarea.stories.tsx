import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Textarea } from '@workspace/ds/textarea';
import { expect, fn, userEvent } from 'storybook/test';

import { Captioned } from '../support/matrix';

const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const LONG_VALUE = Array.from({ length: 6 }, (_, index) => `Line ${index + 1} of a value taller than the field.`).join('\n');

const TYPED = 'abc';

const stack = { display: 'grid', gap: '1rem' } as const;

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The size of the field, a step of the control scale. Default `md`.' },
    width: {
      control: 'select',
      options: WIDTHS,
      description: '`hug` fits the content, `full` fills the parent, a step (`xs` to `4xl`) fixes the width. Omitted, it fills the parent.',
    },
    placeholder: { control: 'text', description: 'Hint shown while the field is empty.' },
    defaultValue: { control: 'text', description: 'Initial value of an uncontrolled field.' },
    rows: { control: 'number', description: 'Minimum visible lines; the field grows with its content.' },
    disabled: { control: 'boolean', description: 'Blocks input and pointer events and paints the disabled colors.' },
    readOnly: { control: 'boolean', description: 'Keeps the value selectable but not editable.' },
    'aria-invalid': { control: 'boolean', description: 'Paints the invalid border and halo.' },
    className: { control: false, description: 'Merged after the built-in classes.' },
  },
  args: { placeholder: 'Type your message here.' },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: [
          'A multi-line text field. Use it for free text that runs over several lines; use `Input` for one line.',
          '',
          '- The width is `100%` of its container unless `width` sets `hug` or a box size step.',
          '- The height follows the content (`field-sizing: content`), with a minimum, and the user can resize it.',
          '- `size` sets the padding and type size (`xs`, `sm`, `md`, `lg`), the same scale as `Input`.',
          '- Invalid paint follows `aria-invalid`; disabled paint follows `disabled`.',
          '- Inside an input group the group paints the border, fill and focus, and the field only keeps its text.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'The default field. Use the controls to change its state and content.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every `size`, smallest first; each has its own padding and type size. Default `md`.' } } },
  render: (args) => (
    <Box style={stack}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Textarea {...args} size={size} aria-label={size} />
        </Captioned>
      ))}
    </Box>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`hug` fits the content, a step fixes the width, `full` fills the parent. Omitted, it fills the parent.' } } },
  render: () => (
    <Box style={stack}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Textarea placeholder="Type your message here." width={width} aria-label={width} />
        </Captioned>
      ))}
    </Box>
  ),
};

export const Placeholder: Story = {
  parameters: { docs: { description: { story: 'An empty field shows the placeholder; a filled one shows its value.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="placeholder">
        <Textarea {...args} aria-label="placeholder" />
      </Captioned>
      <Captioned caption="value">
        <Textarea {...args} defaultValue="Thanks for the quick reply." aria-label="value" />
      </Captioned>
    </Box>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field next to an enabled one, empty and filled.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="disabled: false">
        <Textarea {...args} aria-label="enabled" />
      </Captioned>
      <Captioned caption="disabled: true, empty">
        <Textarea {...args} disabled aria-label="disabled empty" />
      </Captioned>
      <Captioned caption="disabled: true, filled">
        <Textarea {...args} disabled defaultValue="Locked value" aria-label="disabled filled" />
      </Captioned>
    </Box>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` paints the invalid border and halo, also while focused.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="aria-invalid: false">
        <Textarea {...args} defaultValue="A valid message." aria-label="valid" />
      </Captioned>
      <Captioned caption="aria-invalid: true">
        <Textarea {...args} defaultValue="" aria-invalid aria-label="invalid" />
      </Captioned>
    </Box>
  ),
};

export const ReadOnly: Story = {
  parameters: { docs: { description: { story: 'A read-only field looks like an enabled one but rejects edits.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="readOnly: false">
        <Textarea {...args} defaultValue="Editable" aria-label="editable" />
      </Captioned>
      <Captioned caption="readOnly: true">
        <Textarea {...args} readOnly defaultValue="Read only" aria-label="read only" />
      </Captioned>
    </Box>
  ),
};

export const WithField: Story = {
  parameters: { docs: { description: { story: 'Inside a `Field`, a label and a description name and explain the field.' } } },
  render: (args) => (
    <Field.Root>
      <Field.Header>
        <Field.Label htmlFor="textarea-message">Message</Field.Label>
        <Field.Description>Enter your message below.</Field.Description>
      </Field.Header>
      <Textarea {...args} id="textarea-message" />
    </Field.Root>
  ),
};

export const WithAction: Story = {
  parameters: { docs: { description: { story: 'A field with an action below it, as in a message form.' } } },
  render: (args) => (
    <Box style={{ display: 'grid', gap: '0.5rem' }}>
      <Textarea {...args} aria-label="Message" />
      <Button variant="primary">Send message</Button>
    </Box>
  ),
};

export const LongValue: Story = {
  parameters: { docs: { description: { story: 'A value taller than the minimum makes the field grow with its content.' } } },
  args: { defaultValue: LONG_VALUE },
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the text and padding mirror.' } } },
  args: { dir: 'rtl', placeholder: 'اكتب ملاحظاتك هنا.', rows: 4 },
};

export const EditsCallOnChange: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Typing calls `onChange` once per character and fills the field.' } } },
  args: { onChange: fn(), placeholder: 'Type here' },
  play: async ({ canvas, args }) => {
    const field = canvas.getByRole('textbox');
    await userEvent.type(field, TYPED);
    await expect(args.onChange).toHaveBeenCalledTimes(TYPED.length);
    await expect(field).toHaveValue(TYPED);
  },
};

export const DisabledRejectsTyping: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A disabled field keeps its value and never calls `onChange`.' } } },
  args: { onChange: fn(), disabled: true, defaultValue: 'Locked' },
  play: async ({ canvas, args }) => {
    const field = canvas.getByRole('textbox');
    await userEvent.type(field, TYPED);
    await expect(field).toHaveValue('Locked');
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};
