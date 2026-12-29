import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Textarea } from '@workspace/ds/textarea';
import { expect, userEvent } from 'storybook/test';

import { Captioned, Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const VARIANTS = ['field', 'outline', 'ghost', 'glass'] as const;
const ALIGNS = ['inline-start', 'inline-end', 'block-start', 'block-end'] as const;

const stack = { display: 'grid', gap: '1rem' } as const;

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup.Root,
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
          '- `InputGroup.Addon` takes `align`: `inline-start`, `inline-end`, `block-start` or `block-end`.',
          '- A block addon turns the group into a column, for a multi-line field.',
          '- `InputGroup.Button` is an `Action`; it takes the group size, one step below the group.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof InputGroup.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A search field with a leading icon. Use the controls to change the variant and size.' } } },
  render: (args) => (
    <InputGroup.Root {...args}>
      <InputGroup.Addon>
        <Icon name="search" />
      </InputGroup.Addon>
      <Input placeholder="Search..." aria-label="Search" />
    </InputGroup.Root>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant, with an icon, a field and a button.' } } },
  render: (args) => (
    <Box style={stack}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <InputGroup.Root {...args} variant={variant}>
            <InputGroup.Addon>
              <Icon name="search" />
            </InputGroup.Addon>
            <Input placeholder={variant} aria-label={variant} />
            <InputGroup.Addon align="inline-end">
              <InputGroup.Button>Search</InputGroup.Button>
            </InputGroup.Addon>
          </InputGroup.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first; the group, its field and its button share one step.' } } },
  render: (args) => (
    <Matrix rows={SIZES} columns={['group']}>
      {(size) => (
        <InputGroup.Root {...args} size={size}>
          <InputGroup.Addon>
            <Icon name="search" />
          </InputGroup.Addon>
          <Input placeholder={size} aria-label={size} />
          <InputGroup.Addon align="inline-end">
            <InputGroup.Button shape="icon" aria-label={`Clear ${size}`}>
              <Icon name="x" />
            </InputGroup.Button>
          </InputGroup.Addon>
        </InputGroup.Root>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: 'The group takes the width; the input inside fills it.' } } },
  render: () => (
    <Box style={stack}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <InputGroup.Root width={width}>
            <Input placeholder="Search" aria-label={width} />
            <InputGroup.Addon align="inline-end"><Icon name="search" size="sm" /></InputGroup.Addon>
          </InputGroup.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Addons: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Every `align` of an addon; a block addon stacks above or below the field.' } },
  },
  render: (args) => (
    <Box style={stack}>
      {ALIGNS.map((align) => (
        <Captioned key={align} caption={align}>
          <InputGroup.Root {...args}>
            {align === 'block-start' || align === 'block-end' ? <Textarea aria-label={align} placeholder="Message" /> : <Input aria-label={align} placeholder="Value" />}
            <InputGroup.Addon align={align}>
              <InputGroup.Text>{align}</InputGroup.Text>
            </InputGroup.Addon>
          </InputGroup.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Icons: Story = {
  parameters: { docs: { description: { story: 'Icon addons at the start, at the end, on both sides, and several in one addon.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <Input placeholder="Search..." aria-label="Search" />
        <InputGroup.Addon>
          <Icon name="search" />
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Card number" aria-label="Card number" />
        <InputGroup.Addon>
          <Icon name="hash" />
        </InputGroup.Addon>
        <InputGroup.Addon align="inline-end">
          <Icon name="check" />
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Rating" aria-label="Rating" />
        <InputGroup.Addon align="inline-end">
          <Icon name="star" />
          <Icon name="info" />
        </InputGroup.Addon>
      </InputGroup.Root>
    </Box>
  ),
};

export const Text: Story = {
  parameters: { docs: { description: { story: '`InputGroup.Text` in an addon gives a prefix or suffix: a currency, a scheme, a domain.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <InputGroup.Addon>
          <InputGroup.Text>$</InputGroup.Text>
        </InputGroup.Addon>
        <Input placeholder="0.00" aria-label="Amount" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Text>USD</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <InputGroup.Addon>
          <InputGroup.Text>https://</InputGroup.Text>
        </InputGroup.Addon>
        <Input placeholder="example.com" aria-label="Domain" />
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="username" aria-label="Username" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Text>@company.com</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Box>
  ),
};

export const Buttons: Story = {
  parameters: { docs: { description: { story: '`InputGroup.Button` as an icon button, a labelled button, and a paint other than the default.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <Input defaultValue="https://example.com/octo" readOnly aria-label="Link" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Button shape="icon" aria-label="Copy">
            <Icon name="copy" />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Type to search..." aria-label="Search" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Button variant="base">Search</InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Pick an option" aria-label="Option" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Button>
            Options <Icon name="chevron-down" />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Box>
  ),
};

export const Keyboard: Story = {
  parameters: { docs: { description: { story: 'A key hint at the end of the group, written with a native `kbd`.' } } },
  render: (args) => (
    <InputGroup.Root {...args}>
      <InputGroup.Addon>
        <Icon name="search" />
      </InputGroup.Addon>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroup.Addon align="inline-end">
        <kbd>⌘K</kbd>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const MultiLineField: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'A multi-line field with a block addon above and below; the group grows to fit.' } },
  },
  render: (args) => (
    <InputGroup.Root {...args}>
      <Textarea placeholder="console.log('Hello, world!');" aria-label="Code" rows={4} />
      <InputGroup.Addon align="block-start">
        <InputGroup.Text>
          <Icon name="code-2" />
          script.js
        </InputGroup.Text>
        <InputGroup.Button shape="icon" aria-label="Copy" style={{ marginInlineStart: 'auto' }}>
          <Icon name="copy" />
        </InputGroup.Button>
      </InputGroup.Addon>
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>Line 1, Column 1</InputGroup.Text>
        <InputGroup.Button variant="primary" size="sm" style={{ marginInlineStart: 'auto' }}>
          Run
        </InputGroup.Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field dims the whole group, its border and its addons.' } } },
  render: (args) => (
    <Box style={stack}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <InputGroup.Root {...args} variant={variant}>
            <Input disabled placeholder="Disabled" aria-label={`Disabled ${variant}`} />
            <InputGroup.Addon>
              <Icon name="search" />
            </InputGroup.Addon>
          </InputGroup.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` on the field paints the invalid border and halo on the group.' } } },
  render: (args) => (
    <InputGroup.Root {...args}>
      <Input aria-invalid defaultValue="Invalid value" aria-label="Invalid" />
      <InputGroup.Addon align="inline-end">
        <Icon name="info" />
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the start and end addons swap sides.' } } },
  render: (args) => (
    <Box dir="rtl">
      <InputGroup.Root {...args}>
        <InputGroup.Addon>
          <Icon name="search" />
        </InputGroup.Addon>
        <Input placeholder="بحث..." aria-label="بحث" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Text>١٢ نتيجة</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Box>
  ),
};

export const AddonClickFocusesField: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing an icon addon moves focus to the field.' } } },
  render: (args) => (
    <InputGroup.Root {...args}>
      <InputGroup.Addon>
        <Icon name="search" data-testid="addon-icon" />
      </InputGroup.Addon>
      <Input placeholder="Search..." aria-label="Search" />
    </InputGroup.Root>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByTestId('addon-icon'));
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
};
