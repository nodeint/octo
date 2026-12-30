import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { Input } from '@workspace/ds/input';
import { Label } from '@workspace/ds/label';
import { expect, fn, userEvent } from 'storybook/test';

import { Captioned } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const TYPES = ['text', 'email', 'password', 'number', 'search', 'url', 'tel', 'file'] as const;

const TYPE_SAMPLES: Record<(typeof TYPES)[number], string> = {
  text: 'Jordan Lee',
  email: 'name@example.com',
  password: 'secret-value',
  number: '42',
  search: 'Search',
  url: 'https://example.com',
  tel: '+1 555 123 4567',
  file: '',
};

const LONG_VALUE = 'A value that is much longer than the field, so the text scrolls inside the box instead of growing it';

const TYPED = 'abc';

const stack = { display: 'grid', gap: '1rem' } as const;

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: TYPES, description: 'The native input type. Default `text`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'The size of the field, a step of the control scale. Default `md`.' },
    width: {
      control: 'select',
      options: WIDTHS,
      description: '`hug` fits the content, `full` fills the parent, a step (`xs` to `4xl`) fixes the width. Omitted, it fills the parent.',
    },
    placeholder: { control: 'text', description: 'Hint shown while the field is empty.' },
    defaultValue: { control: 'text', description: 'Initial value of an uncontrolled field.' },
    disabled: { control: 'boolean', description: 'Blocks input and pointer events and paints the disabled colors.' },
    readOnly: { control: 'boolean', description: 'Keeps the value selectable but not editable.' },
    required: { control: 'boolean', description: 'Marks the field as required for form validation.' },
    'aria-invalid': { control: 'boolean', description: 'Paints the invalid border and halo.' },
    onValueChange: {
      action: 'onValueChange',
      description: 'Called with the new string on every edit. Prefer it over the native `onChange` for a controlled field.',
    },
    className: { control: false, description: 'Merged after the built-in classes.' },
  },
  args: { placeholder: 'Enter text' },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: [
          'A single-line text field built on the Base UI input. Use it for short free text, numbers, search, and file',
          'choice; use a textarea for several lines, and a select or combobox to pick from a list.',
          '',
          '- The width is `100%` of its container unless `width` sets `hug` or a box size step.',
          '- `size` sets the height, inset and radius (`xs`, `sm`, `md`, `lg`), the same scale the other controls read.',
          '- Invalid paint follows `aria-invalid`; disabled paint follows `disabled`.',
          '- Inside an input group the group paints the border, fill and focus, and the field only keeps its text.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { type: 'text' },
  parameters: {
    docs: { description: { story: 'The default field. Use the controls to change its size, type and state.' } },
  },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every `size`, smallest first; each has its own height, padding and radius. Default `md`.' } } },
  render: (args) => (
    <Box style={stack}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Input {...args} size={size} aria-label={size} />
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
          <Input placeholder="Enter text" width={width} aria-label={width} />
        </Captioned>
      ))}
    </Box>
  ),
};

export const Types: Story = {
  parameters: {
    docs: { description: { story: 'Every `type` the field is used with; `file` shows the styled file button.' } },
  },
  render: (args) => (
    <Box style={stack}>
      {TYPES.map((type) => (
        <Captioned key={type} caption={type}>
          <Input {...args} type={type} defaultValue={TYPE_SAMPLES[type] || undefined} aria-label={type} />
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
        <Input {...args} placeholder="name@example.com" aria-label="placeholder" />
      </Captioned>
      <Captioned caption="value">
        <Input {...args} defaultValue="jordan@example.com" aria-label="value" />
      </Captioned>
    </Box>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field next to an enabled one, empty and filled.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="disabled: false">
        <Input {...args} aria-label="enabled" />
      </Captioned>
      <Captioned caption="disabled: true, empty">
        <Input {...args} disabled aria-label="disabled empty" />
      </Captioned>
      <Captioned caption="disabled: true, filled">
        <Input {...args} disabled defaultValue="Locked value" aria-label="disabled filled" />
      </Captioned>
    </Box>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` paints the invalid border and halo, also while focused.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="aria-invalid: false">
        <Input {...args} defaultValue="valid@example.com" aria-label="valid" />
      </Captioned>
      <Captioned caption="aria-invalid: true">
        <Input {...args} defaultValue="not-an-email" aria-invalid aria-label="invalid" />
      </Captioned>
    </Box>
  ),
};

export const ReadOnly: Story = {
  parameters: { docs: { description: { story: 'A read-only field looks like an enabled one but rejects edits.' } } },
  render: (args) => (
    <Box style={stack}>
      <Captioned caption="readOnly: false">
        <Input {...args} defaultValue="Editable" aria-label="editable" />
      </Captioned>
      <Captioned caption="readOnly: true">
        <Input {...args} readOnly defaultValue="Read only" aria-label="read only" />
      </Captioned>
    </Box>
  ),
};

export const Focused: Story = {
  parameters: { docs: { description: { story: 'Keyboard focus paints the focus border and halo.' } } },
  args: { defaultValue: 'Focused field' },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
};

export const WithLabel: Story = {
  parameters: { docs: { description: { story: 'A native `label` and `htmlFor` name the field and focus it on click.' } } },
  render: (args) => (
    <Box style={{ display: 'grid', gap: '0.5rem' }}>
      <Label htmlFor="input-with-label">Username</Label>
      <Input {...args} id="input-with-label" placeholder="Enter your username" />
    </Box>
  ),
};

export const LongValue: Story = {
  parameters: { docs: { description: { story: 'A value longer than the field scrolls inside it and never widens the box.' } } },
  args: { defaultValue: LONG_VALUE },
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the text and padding mirror.' } } },
  args: { dir: 'rtl', placeholder: 'اكتب هنا', defaultValue: 'مفتاح API' },
};

export const EditsCallOnValueChange: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Typing calls `onValueChange` with the full string after each edit.' } } },
  args: { onValueChange: fn(), placeholder: 'Type here' },
  play: async ({ canvas, args }) => {
    await userEvent.type(canvas.getByRole('textbox'), TYPED);
    await expect(args.onValueChange).toHaveBeenCalledTimes(TYPED.length);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(TYPED, expect.anything());
  },
};

export const DisabledRejectsTyping: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A disabled field keeps its value and never calls `onValueChange`.' } } },
  args: { onValueChange: fn(), disabled: true, defaultValue: 'Locked' },
  play: async ({ canvas, args }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'abc');
    await expect(input).toHaveValue('Locked');
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const ReadOnlyRejectsTyping: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A read-only field keeps its value and never calls `onValueChange`.' } } },
  args: { onValueChange: fn(), readOnly: true, defaultValue: 'Read only' },
  play: async ({ canvas, args }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'abc');
    await expect(input).toHaveValue('Read only');
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

