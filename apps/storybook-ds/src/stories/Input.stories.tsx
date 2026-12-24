import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Input } from '@workspace/ds/input';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { browserCdp } from '../support/browser-media';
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
          '- Size comes from the `data-field-size` attribute (`xs`, `sm`, `md`, `lg`), the same scale the other text fields read.',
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
  parameters: { docs: { description: { story: 'Every `data-field-size`, smallest first; each has its own height, padding and radius. Default `md`.' } } },
  render: (args) => (
    <div style={stack}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Input {...args} {...{ 'data-field-size': size }} aria-label={size} />
        </Captioned>
      ))}
    </div>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`hug` fits the content, a step fixes the width, `full` fills the parent. Omitted, it fills the parent.' } } },
  render: () => (
    <div style={stack}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Input placeholder="Enter text" width={width} aria-label={width} />
        </Captioned>
      ))}
    </div>
  ),
};

export const Types: Story = {
  parameters: {
    docs: { description: { story: 'Every `type` the field is used with; `file` shows the styled file button.' } },
  },
  render: (args) => (
    <div style={stack}>
      {TYPES.map((type) => (
        <Captioned key={type} caption={type}>
          <Input {...args} type={type} defaultValue={TYPE_SAMPLES[type] || undefined} aria-label={type} />
        </Captioned>
      ))}
    </div>
  ),
};

export const Placeholder: Story = {
  parameters: { docs: { description: { story: 'An empty field shows the placeholder; a filled one shows its value.' } } },
  render: (args) => (
    <div style={stack}>
      <Captioned caption="placeholder">
        <Input {...args} placeholder="name@example.com" aria-label="placeholder" />
      </Captioned>
      <Captioned caption="value">
        <Input {...args} defaultValue="jordan@example.com" aria-label="value" />
      </Captioned>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field next to an enabled one, empty and filled.' } } },
  render: (args) => (
    <div style={stack}>
      <Captioned caption="disabled: false">
        <Input {...args} aria-label="enabled" />
      </Captioned>
      <Captioned caption="disabled: true, empty">
        <Input {...args} disabled aria-label="disabled empty" />
      </Captioned>
      <Captioned caption="disabled: true, filled">
        <Input {...args} disabled defaultValue="Locked value" aria-label="disabled filled" />
      </Captioned>
    </div>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` paints the invalid border and halo, also while focused.' } } },
  render: (args) => (
    <div style={stack}>
      <Captioned caption="aria-invalid: false">
        <Input {...args} defaultValue="valid@example.com" aria-label="valid" />
      </Captioned>
      <Captioned caption="aria-invalid: true">
        <Input {...args} defaultValue="not-an-email" aria-invalid aria-label="invalid" />
      </Captioned>
    </div>
  ),
};

export const ReadOnly: Story = {
  parameters: { docs: { description: { story: 'A read-only field looks like an enabled one but rejects edits.' } } },
  render: (args) => (
    <div style={stack}>
      <Captioned caption="readOnly: false">
        <Input {...args} defaultValue="Editable" aria-label="editable" />
      </Captioned>
      <Captioned caption="readOnly: true">
        <Input {...args} readOnly defaultValue="Read only" aria-label="read only" />
      </Captioned>
    </div>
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
    <div style={{ display: 'grid', gap: '0.5rem' }}>
      <label htmlFor="input-with-label">Username</label>
      <Input {...args} id="input-with-label" placeholder="Enter your username" />
    </div>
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

/** Runs `check` with the given `data-appearance-ring-*` values on the root, then restores the toolbar's. */
async function withRingAxes(axes: Readonly<Record<string, string>>, check: () => Promise<void>): Promise<void> {
  const { dataset } = document.documentElement;
  const previous = Object.keys(axes).map((name) => [name, dataset[name]] as const);
  Object.assign(dataset, axes);
  try {
    await check();
  } finally {
    for (const [name, value] of previous) {
      if (value === undefined) delete dataset[name];
      else dataset[name] = value;
    }
  }
}

export const RingHaloCoversInvalid: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The halo axis sizes the halo of an invalid field as it does a focused one.' } } },
  args: { 'aria-invalid': true, 'aria-label': 'invalid' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    for (const [halo, spread] of [['none', '0px'], ['thin', '2px'], ['wide', '5px']] as const) {
      await withRingAxes({ appearanceRingHalo: halo }, async () => {
        await waitFor(() => expect(getComputedStyle(input).boxShadow).toMatch(new RegExp(`0px 0px 0px ${spread}$`)));
      });
    }
  },
};

export const RingAxesShapeFocusOutline: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The outline, offset and color axes reach a focused field inside a nested `.dark`.' } } },
  args: { 'aria-label': 'focused' },
  render: (args) => <div className="dark"><Input {...args} /></div>,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await withRingAxes({ appearanceRingOutline: 'thick', appearanceRingOffset: 'gap', appearanceRingColor: 'neutral' }, async () => {
      const style = getComputedStyle(input);
      await expect(style.outlineWidth).toBe('2px');
      await expect(style.outlineOffset).toBe('2px');
      const probe = input.parentElement?.appendChild(document.createElement('span'));
      if (probe === undefined) throw new Error('The field has no parent to resolve --base-fg in.');
      probe.style.color = 'var(--base-fg)';
      await waitFor(() => expect(style.outlineColor).toBe(getComputedStyle(probe).color));
      probe.remove();
    });
  },
};

export const RingShowsInForcedColors: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'With the halo off and forced colors on, a focused field still has an outline. The check runs only under Vitest.',
      },
    },
  },
  args: { 'aria-label': 'focused' },
  play: async ({ canvas }) => {
    const cdp = await browserCdp();
    if (cdp === undefined) return;
    const input = canvas.getByRole('textbox');
    const emulate = (value: 'active' | 'none'): Promise<unknown> => cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'forced-colors', value }],
    });
    try {
      await emulate('active');
      await userEvent.tab();
      await withRingAxes({ appearanceRingHalo: 'none' }, async () => {
        await expect(getComputedStyle(input).outlineStyle).toBe('solid');
        await expect(getComputedStyle(input).outlineWidth).toBe('1px');
      });
    } finally {
      await cdp().send('Emulation.setEmulatedMedia', { features: [] });
    }
  },
};
