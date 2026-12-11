import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { SensitiveInput } from '@workspace/ds/sensitive-input';
import { expect, fn, spyOn, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const VARIANTS = ['field', 'outline', 'ghost'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const;
const SECRET = 'sk-test-4f9a2c71d8';

type SecretProps = Omit<SensitiveInput.Root.Props, 'children'> & {
  input?: SensitiveInput.Input.Props;
  copy?: SensitiveInput.Copy.Props;
};

/** The usual assembly: the input, then the toggle and the copy button. */
function Secret({ input, copy, ...props }: SecretProps): React.JSX.Element {
  return (
    <SensitiveInput.Root {...props}>
      <SensitiveInput.Input {...input} />
      <InputGroup.Addon align="inline-end">
        <SensitiveInput.Toggle aria-label="Show value">
          {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
        </SensitiveInput.Toggle>
        <SensitiveInput.Copy aria-label="Copy value" {...copy}>
          {({ isCopied }) => <Icon name={isCopied ? 'check' : 'copy'} />}
        </SensitiveInput.Copy>
      </InputGroup.Addon>
    </SensitiveInput.Root>
  );
}

const meta = {
  title: 'Components/SensitiveInput',
  component: SensitiveInput.Root,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS, description: 'The border and fill, as on `InputGroup.Root`. Default `field`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale. Default `md`.' },
    width: { control: 'select', options: WIDTHS, description: 'A step of the box size scale or `hug`. Omitted, it fills the parent.' },
    revealed: { control: 'boolean', description: 'Controls whether the value is shown.' },
    defaultRevealed: { table: { disable: true } },
    onRevealedChange: { description: 'Runs when the toggle is pressed.' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: [
          'A single-line field for a password or an API key, masked until shown. Use `Input` for a value that needs no',
          'masking.',
          '',
          '- `SensitiveInput.Root` is an `InputGroup.Root` that holds whether the value is shown.',
          '- `SensitiveInput.Input` asks password managers to leave it alone unless it gets `autoComplete`; pass',
          '  `current-password` or `new-password` for a login.',
          '- `SensitiveInput.Toggle` and `SensitiveInput.Copy` go in an `InputGroup.Addon`; give each your icon and an',
          '  `aria-label`.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof SensitiveInput.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A masked API key that can be shown and copied.' } } },
  render: (args) => <Secret {...args} input={{ defaultValue: SECRET, 'aria-label': 'API key' }} />,
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['field']}>
      {(variant) => <Secret variant={variant} input={{ defaultValue: SECRET, 'aria-label': variant }} />}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['field']}>
      {(size) => <Secret size={size} input={{ defaultValue: SECRET, 'aria-label': size }} />}
    </Matrix>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'Masked, revealed, empty, read-only and disabled.' } } },
  render: () => (
    <Matrix rows={['masked', 'revealed', 'empty', 'read-only', 'disabled']} columns={['field']}>
      {(state) => (
        <Secret
          defaultRevealed={state === 'revealed'}
          input={{
            'aria-label': state,
            placeholder: 'sk-...',
            defaultValue: state === 'empty' ? '' : SECRET,
            readOnly: state === 'read-only',
            disabled: state === 'disabled',
          }}
        />
      )}
    </Matrix>
  ),
};

export const InField: Story = {
  parameters: { docs: { description: { story: '`Field` gives the label, description and error, and passes down `invalid` and `disabled`.' } } },
  render: () => (
    <Field.Root invalid>
      <Field.Label>Password</Field.Label>
      <SensitiveInput.Root>
        <SensitiveInput.Input autoComplete="new-password" defaultValue="short" />
        <InputGroup.Addon align="inline-end">
          <SensitiveInput.Toggle aria-label="Show value">
            {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
          </SensitiveInput.Toggle>
        </InputGroup.Addon>
      </SensitiveInput.Root>
      <Field.Error>Use at least 12 characters.</Field.Error>
    </Field.Root>
  ),
};

export const ToggleRevealsValue: Story = {
  tags: ['!autodocs'],
  args: { onRevealedChange: fn() },
  parameters: { docs: { description: { story: 'The toggle shows and hides the value and leaves focus in the input.' } } },
  render: (args) => <Secret {...args} input={{ defaultValue: SECRET, 'aria-label': 'API key' }} />,
  play: async ({ canvas, args }) => {
    const input = canvas.getByLabelText('API key');
    await expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(input);
    await userEvent.click(canvas.getByRole('button', { name: 'Show value' }));
    await expect(input).toHaveAttribute('type', 'text');
    await expect(input).toHaveFocus();
    await expect(args.onRevealedChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(canvas.getByRole('button', { name: 'Show value', pressed: true }));
    await expect(input).toHaveAttribute('type', 'password');
  },
};

const onValueCopied = fn();

export const CopyWritesValue: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The copy button writes the typed value while it stays masked.' } } },
  render: () => <Secret input={{ 'aria-label': 'API key' }} copy={{ onValueCopied }} />,
  play: async ({ canvas }) => {
    onValueCopied.mockClear();
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    await userEvent.type(canvas.getByLabelText('API key'), SECRET);
    await userEvent.click(canvas.getByRole('button', { name: 'Copy value' }));
    await expect(writeText).toHaveBeenCalledWith(SECRET);
    await expect(canvas.getByRole('status')).toHaveTextContent('Copied');
    await expect(onValueCopied).toHaveBeenCalledTimes(1);
  },
};

const onCopyError = fn();

export const CopyFailureReported: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A refused clipboard write reaches `onCopyError` and is not announced as copied.' } } },
  render: () => <Secret input={{ defaultValue: SECRET, 'aria-label': 'API key' }} copy={{ onCopyError }} />,
  play: async ({ canvas }) => {
    const failure = new Error('denied');
    spyOn(navigator.clipboard, 'writeText').mockRejectedValue(failure);
    await userEvent.click(canvas.getByRole('button', { name: 'Copy value' }));
    await expect(onCopyError).toHaveBeenCalledWith(failure);
    await expect(canvas.getByRole('status')).toHaveTextContent('');
  },
};

export const DisabledFieldDisablesButtons: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A disabled `Field` disables the input and both buttons.' } } },
  render: () => (
    <Field.Root disabled>
      <Field.Label>API key</Field.Label>
      <Secret input={{ defaultValue: SECRET }} />
    </Field.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('API key')).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Show value' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Copy value' })).toBeDisabled();
  },
};
