import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from '@workspace/ds/input-group';
import { Textarea } from '@workspace/ds/textarea';
import { expect, userEvent } from 'storybook/test';

import { Captioned, Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const VARIANTS = ['field', 'outline', 'ghost'] as const;
const ALIGNS = ['inline-start', 'inline-end', 'block-start', 'block-end'] as const;

const stack = { display: 'grid', gap: '1rem' } as const;

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: 'The border and fill of the group. `field` paints like a bare `Input`. Default `outline`.',
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'One step of the control scale. The field inside takes it too. Default `md`.',
    },
    width: {
      control: 'select',
      options: WIDTHS,
      description: '`hug` fits the content, `full` fills the parent, a step (`xs` to `4xl`) fixes the width. Omitted, it fills the parent.',
    },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { variant: 'outline', size: 'md' },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: [
          'A field with addons on its edges: an icon, text, or a button. The group draws the border, fill and focus',
          'ring, and the `Input` inside keeps only its text. Use it to attach a hint or an action to one field; use',
          '`Field` to label a field and `Select` to pick from a list.',
          '',
          '- `InputGroupAddon` takes `align`: `inline-start`, `inline-end`, `block-start` or `block-end`.',
          '- A block addon turns the group into a column, for a multi-line field.',
          '- `InputGroupButton` is an `Action`; it takes the group size, one step below the group.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof InputGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A search field with a leading icon. Use the controls to change the variant and size.' } } },
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon>
        <Icon name="search" />
      </InputGroupAddon>
      <Input placeholder="Search..." aria-label="Search" />
    </InputGroup>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant, with an icon, a field and a button.' } } },
  render: (args) => (
    <div style={stack}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <InputGroup {...args} variant={variant}>
            <InputGroupAddon>
              <Icon name="search" />
            </InputGroupAddon>
            <Input placeholder={variant} aria-label={variant} />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>Search</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Captioned>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first; the group, its field and its button share one step.' } } },
  render: (args) => (
    <Matrix rows={SIZES} columns={['group']}>
      {(size) => (
        <InputGroup {...args} size={size}>
          <InputGroupAddon>
            <Icon name="search" />
          </InputGroupAddon>
          <Input placeholder={size} aria-label={size} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton shape="icon" aria-label={`Clear ${size}`}>
              <Icon name="x" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: 'The group takes the width; the input inside fills it.' } } },
  render: () => (
    <div style={stack}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <InputGroup width={width}>
            <Input placeholder="Search" aria-label={width} />
            <InputGroupAddon align="inline-end"><Icon name="search" size="sm" /></InputGroupAddon>
          </InputGroup>
        </Captioned>
      ))}
    </div>
  ),
};

export const Addons: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Every `align` of an addon; a block addon stacks above or below the field.' } },
  },
  render: (args) => (
    <div style={stack}>
      {ALIGNS.map((align) => (
        <Captioned key={align} caption={align}>
          <InputGroup {...args}>
            {align === 'block-start' || align === 'block-end' ? <Textarea aria-label={align} placeholder="Message" /> : <Input aria-label={align} placeholder="Value" />}
            <InputGroupAddon align={align}>
              <InputGroupText>{align}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </Captioned>
      ))}
    </div>
  ),
};

export const Icons: Story = {
  parameters: { docs: { description: { story: 'Icon addons at the start, at the end, on both sides, and several in one addon.' } } },
  render: (args) => (
    <div style={stack}>
      <InputGroup {...args}>
        <Input placeholder="Search..." aria-label="Search" />
        <InputGroupAddon>
          <Icon name="search" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <Input placeholder="Card number" aria-label="Card number" />
        <InputGroupAddon>
          <Icon name="hash" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Icon name="check" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <Input placeholder="Rating" aria-label="Rating" />
        <InputGroupAddon align="inline-end">
          <Icon name="star" />
          <Icon name="info" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const Text: Story = {
  parameters: { docs: { description: { story: '`InputGroupText` in an addon gives a prefix or suffix: a currency, a scheme, a domain.' } } },
  render: (args) => (
    <div style={stack}>
      <InputGroup {...args}>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <Input placeholder="0.00" aria-label="Amount" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <Input placeholder="example.com" aria-label="Domain" />
      </InputGroup>
      <InputGroup {...args}>
        <Input placeholder="username" aria-label="Username" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@company.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const Buttons: Story = {
  parameters: { docs: { description: { story: '`InputGroupButton` as an icon button, a labelled button, and a paint other than the default.' } } },
  render: (args) => (
    <div style={stack}>
      <InputGroup {...args}>
        <Input defaultValue="https://example.com/octo" readOnly aria-label="Link" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton shape="icon" aria-label="Copy">
            <Icon name="copy" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <Input placeholder="Type to search..." aria-label="Search" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <Input placeholder="Pick an option" aria-label="Option" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>
            Options <Icon name="chevron-down" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const Keyboard: Story = {
  parameters: { docs: { description: { story: 'A key hint at the end of the group, written with a native `kbd`.' } } },
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon>
        <Icon name="search" />
      </InputGroupAddon>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroupAddon align="inline-end">
        <kbd>⌘K</kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const MultiLineField: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'A multi-line field with a block addon above and below; the group grows to fit.' } },
  },
  render: (args) => (
    <InputGroup {...args}>
      <Textarea placeholder="console.log('Hello, world!');" aria-label="Code" rows={4} />
      <InputGroupAddon align="block-start">
        <InputGroupText>
          <Icon name="code-2" />
          script.js
        </InputGroupText>
        <InputGroupButton shape="icon" aria-label="Copy" style={{ marginInlineStart: 'auto' }}>
          <Icon name="copy" />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupAddon align="block-end">
        <InputGroupText>Line 1, Column 1</InputGroupText>
        <InputGroupButton variant="primary" size="sm" style={{ marginInlineStart: 'auto' }}>
          Run
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field dims the whole group, its border and its addons.' } } },
  render: (args) => (
    <div style={stack}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <InputGroup {...args} variant={variant}>
            <Input disabled placeholder="Disabled" aria-label={`Disabled ${variant}`} />
            <InputGroupAddon>
              <Icon name="search" />
            </InputGroupAddon>
          </InputGroup>
        </Captioned>
      ))}
    </div>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` on the field paints the invalid border and halo on the group.' } } },
  render: (args) => (
    <InputGroup {...args}>
      <Input aria-invalid defaultValue="Invalid value" aria-label="Invalid" />
      <InputGroupAddon align="inline-end">
        <Icon name="info" />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the start and end addons swap sides.' } } },
  render: (args) => (
    <div dir="rtl">
      <InputGroup {...args}>
        <InputGroupAddon>
          <Icon name="search" />
        </InputGroupAddon>
        <Input placeholder="بحث..." aria-label="بحث" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>١٢ نتيجة</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const AddonClickFocusesField: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing an icon addon moves focus to the field.' } } },
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon>
        <Icon name="search" data-testid="addon-icon" />
      </InputGroupAddon>
      <Input placeholder="Search..." aria-label="Search" />
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByTestId('addon-icon'));
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
};
