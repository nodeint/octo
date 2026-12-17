import type { Meta, StoryObj } from '@storybook/react-vite';
import type { OtpField as OtpFieldApi } from '@workspace/ds';
import { Field } from '@workspace/ds/field';
import { OtpField } from '@workspace/ds/otp-field';
import { createRef } from 'react';
import { expect, fn, userEvent } from 'storybook/test';

import { Captioned } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const CODE_LENGTH = 4;

/** `3rem` in pixels at the default root font size. */
const GROUPED_HEIGHT = 48;

const stack = { display: 'grid', gap: '1rem' } as const;

function Slots({ count }: { count: number }): React.JSX.Element {
  return (
    <>
      {Array.from({ length: count }, (_, index) => <OtpField.Input key={index} />)}
    </>
  );
}

function Grouped(props: Omit<OtpFieldApi.Root.Props, 'length'>): React.JSX.Element {
  return (
    <OtpField.Root length={6} {...props}>
      <OtpField.Group><Slots count={3} /></OtpField.Group>
      <OtpField.Separator />
      <OtpField.Group><Slots count={3} /></OtpField.Group>
    </OtpField.Root>
  );
}

const meta = {
  title: 'Components/OtpField',
  component: OtpField.Root,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The side of each slot. Default `md`.' },
    length: { control: 'number', description: 'The number of slots. Render one `OtpField.Input` for each.' },
    validationType: {
      control: 'select',
      options: ['numeric', 'alpha', 'alphanumeric', 'none'],
      description: 'Which characters a slot accepts. Default `numeric`.',
    },
    mask: { control: 'boolean', description: 'Hides the entered characters.' },
    disabled: { control: 'boolean', description: 'Blocks input and paints every slot as disabled.' },
    readOnly: { control: 'boolean', description: 'Keeps the code visible but not editable.' },
    required: { control: 'boolean', description: 'Marks the field as required for form validation.' },
    onValueChange: { action: 'onValueChange', description: 'Called with the code on every change.' },
    onValueComplete: { action: 'onValueComplete', description: 'Called when every slot is filled.' },
    value: { control: false, description: 'The code of a controlled field.' },
    defaultValue: { control: 'text', description: 'The initial code of an uncontrolled field.' },
    normalizeValue: { control: false, description: 'Rewrites the code after filtering, such as to upper case. Keep it idempotent.' },
    onValueInvalid: { action: 'onValueInvalid', description: 'Called with the text a slot rejected.' },
    autoSubmit: { control: 'boolean', description: 'Submits the owning form when the code is complete.' },
    inputMode: { control: 'select', options: ['numeric', 'text', 'tel'], description: 'The virtual keyboard hint of each slot.' },
    autoComplete: { control: 'text', description: 'The autocomplete hint of the first slot. Default `one-time-code`.' },
    name: { control: 'text', description: 'Names the field in a submitted form.' },
    form: { control: 'text', description: 'The id of the form the hidden input belongs to.' },
    id: { control: false, description: 'The id of the first slot; later slots derive theirs from it.' },
    render: { control: false, description: 'Replaces the element of the root.' },
    className: { control: false, description: 'Merged after the built-in classes.' },
    style: { control: false, table: { disable: true } },
    children: { control: false, description: 'The slots, groups and separators.' },
  },
  args: { length: 6 },
  parameters: {
    docs: {
      description: {
        component: [
          'A one-time code entered one character per box, built on the Base UI OTP field. Use it for verification and',
          'recovery codes; use `Input` for any other short text.',
          '',
          '- Render one `OtpField.Input` per slot, in `OtpField.Group` rows split by `OtpField.Separator`.',
          '- Each slot after the first is named "Character N of L". Override it with `aria-label` or `aria-labelledby`.',
          '- The first slot is named by the field label, such as `Field.Label`.',
          '- Slots stay square: a container narrower than the row makes it overflow.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof OtpField.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'The default field. Use the controls to change its size, length and state.' } } },
  render: (args) => (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <OtpField.Root {...args}><Slots count={args.length} /></OtpField.Root>
    </Field.Root>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first; each slot is as tall as a field of that size.' } } },
  render: () => (
    <div style={stack}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}><Grouped size={size} defaultValue="123" /></Captioned>
      ))}
    </div>
  ),
};

export const Grouping: Story = {
  parameters: { docs: { description: { story: 'Groups keep slots side by side; the separator draws a dash between them.' } } },
  render: () => (
    <div style={stack}>
      <Captioned caption="ungrouped"><OtpField.Root length={CODE_LENGTH}><Slots count={CODE_LENGTH} /></OtpField.Root></Captioned>
      <Captioned caption="grouped"><Grouped defaultValue="123456" /></Captioned>
    </div>
  ),
};

export const Filling: Story = {
  parameters: { docs: { description: { story: 'An empty, a partly filled and a complete code.' } } },
  render: () => (
    <div style={stack}>
      <Captioned caption="empty"><Grouped /></Captioned>
      <Captioned caption="partial"><Grouped defaultValue="12" /></Captioned>
      <Captioned caption="complete"><Grouped defaultValue="123456" /></Captioned>
      <Captioned caption="masked"><Grouped defaultValue="123456" mask /></Captioned>
    </div>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'Invalid, disabled and read-only fields. Invalid and disabled inside `Field.Root` paint every slot.' } } },
  render: () => (
    <div style={stack}>
      <Captioned caption="invalid">
        <Field.Root invalid><Field.Label>Code</Field.Label><Grouped defaultValue="123" /></Field.Root>
      </Captioned>
      <Captioned caption="disabled (Field.Root)">
        <Field.Root disabled><Field.Label>Code</Field.Label><Grouped defaultValue="123" /></Field.Root>
      </Captioned>
      <Captioned caption="disabled (root)"><Grouped defaultValue="123" disabled /></Captioned>
      <Captioned caption="read-only"><Grouped defaultValue="123456" readOnly /></Captioned>
    </div>
  ),
};

export const Constrained: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'In a container narrower than the row, slots stay square and the row overflows.' } },
  },
  render: () => <div style={{ overflow: 'hidden' }}><OtpField.Root length={6} size="lg"><Slots count={6} /></OtpField.Root></div>,
  play: async ({ canvas }) => {
    const slots = canvas.getAllByRole('textbox');
    for (const slot of slots) {
      const box = slot.getBoundingClientRect();
      await expect(Math.round(box.width)).toBe(Math.round(box.height));
    }
  },
};

export const TypingFillsSlots: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Typing digits fills the slots and reports the change and completion.' } } },
  args: { length: CODE_LENGTH, onValueChange: fn(), onValueComplete: fn() },
  render: (args) => <OtpField.Root {...args}><Slots count={CODE_LENGTH} /></OtpField.Root>,
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getAllByRole('textbox')[0]);
    await userEvent.keyboard('1234');
    await expect(args.onValueChange).toHaveBeenCalledTimes(CODE_LENGTH);
    await expect(args.onValueComplete).toHaveBeenCalledTimes(1);
    await expect(args.onValueComplete).toHaveBeenCalledWith('1234', expect.anything());
  },
};

export const PasteFillsSlots: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pasting a full code into the first slot fills every slot.' } } },
  args: { length: CODE_LENGTH },
  render: (args) => <OtpField.Root {...args}><Slots count={CODE_LENGTH} /></OtpField.Root>,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getAllByRole('textbox')[0]);
    await userEvent.paste('5678');
    const slots = canvas.getAllByRole('textbox');
    await expect(slots[0]).toHaveValue('5');
    await expect(slots[1]).toHaveValue('6');
    await expect(slots[2]).toHaveValue('7');
    await expect(slots[3]).toHaveValue('8');
  },
};

export const SlotNames: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Later slots are named "Character N of L"; the first by the label; an own name wins.' } },
  },
  render: () => (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <OtpField.Root length={4}>
        <OtpField.Input />
        <OtpField.Input />
        <OtpField.Input aria-label="Third digit" />
        <OtpField.Input render={<input />} />
      </OtpField.Root>
    </Field.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Verification code' })).toBeInTheDocument();
    await expect(canvas.getByRole('textbox', { name: 'Character 2 of 4' })).toBeInTheDocument();
    await expect(canvas.getByRole('textbox', { name: 'Third digit' })).toBeInTheDocument();
    await expect(canvas.getByRole('textbox', { name: 'Character 4 of 4' })).toBeInTheDocument();
  },
};

export const SlotLabelledBy: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An own `aria-labelledby` on a later slot wins over the automatic name.' } } },
  render: () => (
    <div>
      <span id="otp-custom-name">Backup digit</span>
      <OtpField.Root length={2}>
        <OtpField.Input aria-label="First" />
        <OtpField.Input aria-labelledby="otp-custom-name" />
      </OtpField.Root>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Backup digit' })).toBeInTheDocument();
  },
};

const elementRef = createRef<HTMLInputElement>();
let functionNode: HTMLInputElement | null = null;
const slotRef = createRef<HTMLInputElement>();
const functionSlotRef = createRef<HTMLInputElement>();

export const RenderKeepsRefsAndFocus: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'A slot with an element or function `render` still gets every ref, its name and keyboard focus.' } },
  },
  render: () => (
    <OtpField.Root length={3}>
      <OtpField.Input />
      <OtpField.Input ref={slotRef} render={<input ref={elementRef} />} />
      <OtpField.Input
        ref={functionSlotRef}
        render={(props) => <input {...props} ref={(node) => {
          functionNode = node;
          if (typeof props.ref === 'function') {
            props.ref(node);
          }
        }} />}
      />
    </OtpField.Root>
  ),
  play: async ({ canvas }) => {
    const [first, second, third] = canvas.getAllByRole('textbox');
    await expect(elementRef.current).toBe(second);
    await expect(slotRef.current).toBe(second);
    await expect(functionNode).toBe(third);
    await expect(functionSlotRef.current).toBe(third);
    await expect(second).toHaveAccessibleName('Character 2 of 3');
    await expect(third).toHaveAccessibleName('Character 3 of 3');

    await userEvent.click(first);
    await userEvent.keyboard('1');
    await expect(second).toHaveFocus();
    await userEvent.keyboard('2');
    await expect(third).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(second).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(third).toHaveFocus();
  },
};

export const InvalidMarksSlots: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An invalid `Field.Root` sets `aria-invalid` on every slot.' } } },
  render: () => (
    <Field.Root invalid>
      <Field.Label>Code</Field.Label>
      <OtpField.Root length={3}><Slots count={3} /></OtpField.Root>
    </Field.Root>
  ),
  play: async ({ canvas }) => {
    for (const slot of canvas.getAllByRole('textbox')) {
      await expect(slot).toHaveAttribute('aria-invalid', 'true');
    }
  },
};

export const GroupedSizeStaysSquare: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A slot inside a control group that sets its own field height stays square at that height.' } } },
  render: () => (
    <div className="otp-grouped">
      <style>{'.otp-grouped { --group-field-height: 3rem; }'}</style>
      <OtpField.Root length={3} size="xs"><Slots count={3} /></OtpField.Root>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const slot of canvas.getAllByRole('textbox')) {
      const box = slot.getBoundingClientRect();
      await expect(Math.round(box.height)).toBe(GROUPED_HEIGHT);
      await expect(Math.round(box.width)).toBe(GROUPED_HEIGHT);
    }
  },
};
