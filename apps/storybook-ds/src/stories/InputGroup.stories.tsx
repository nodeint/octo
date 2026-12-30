import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { ControlGroup } from '@workspace/ds/control-group';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';

import { Captioned, Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const VARIANTS = ['field', 'outline', 'ghost', 'glass'] as const;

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
      description: 'One step of the control scale. The items inside take the step below it. Default `md`.',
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
          'A field with items beside its input: an icon, text, or a button. It is a `ControlGroup` in its `inset` layout,',
          'so the items sit inside one frame. The group draws the border, the fill and the focus ring, and the `Input`',
          'inside keeps only its text. Use it to attach a hint or an action to one field; use `Field` to label a field',
          'and `Select` to pick from a list.',
          '',
          '- Put icons, `ControlGroup.Text` and `Button`s directly in the group, beside the `Input`.',
          '- The group is a row: it has no block layout. A multi-line field stacks its own actions outside the group.',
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
      <Icon name="search" />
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
            <Icon name="search" />
            <Input placeholder={variant} aria-label={variant} />
            <Button variant="ghost" size="xs">Search</Button>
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
          <Icon name="search" />
          <Input placeholder={size} aria-label={size} />
          <Button variant="ghost" shape="icon" aria-label={`Clear ${size}`}>
            <Icon name="x" />
          </Button>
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
            <Icon name="search" size="sm" />
          </InputGroup.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Icons: Story = {
  parameters: { docs: { description: { story: 'Icons before the input, after it, and several in a row.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <Icon name="search" />
        <Input placeholder="Search..." aria-label="Search" />
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Icon name="hash" />
        <Input placeholder="Card number" aria-label="Card number" />
        <Icon name="check" />
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Rating" aria-label="Rating" />
        <Icon name="star" />
        <Icon name="info" />
      </InputGroup.Root>
    </Box>
  ),
};

export const Text: Story = {
  parameters: { docs: { description: { story: '`ControlGroup.Text` gives a prefix or suffix: a currency, a scheme, a domain.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <ControlGroup.Text>$</ControlGroup.Text>
        <Input placeholder="0.00" aria-label="Amount" />
        <ControlGroup.Text>USD</ControlGroup.Text>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <ControlGroup.Text>https://</ControlGroup.Text>
        <Input placeholder="example.com" aria-label="Domain" />
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="username" aria-label="Username" />
        <ControlGroup.Text>@company.com</ControlGroup.Text>
      </InputGroup.Root>
    </Box>
  ),
};

export const Buttons: Story = {
  parameters: { docs: { description: { story: 'A `Button` beside the input: an icon button, a labelled button, and a dropdown trigger.' } } },
  render: (args) => (
    <Box style={stack}>
      <InputGroup.Root {...args}>
        <Input defaultValue="https://example.com/octo" readOnly aria-label="Link" />
        <Button variant="ghost" shape="icon" aria-label="Copy">
          <Icon name="copy" />
        </Button>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Type to search..." aria-label="Search" />
        <Button variant="base">Search</Button>
      </InputGroup.Root>
      <InputGroup.Root {...args}>
        <Input placeholder="Pick an option" aria-label="Option" />
        <Button variant="ghost">
          Options <Icon name="chevron-down" />
        </Button>
      </InputGroup.Root>
    </Box>
  ),
};

export const Keyboard: Story = {
  parameters: { docs: { description: { story: 'A key hint at the end of the group, written with a native `kbd`.' } } },
  render: (args) => (
    <InputGroup.Root {...args}>
      <Icon name="search" />
      <Input placeholder="Search..." aria-label="Search" />
      <kbd>⌘K</kbd>
    </InputGroup.Root>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled field dims the whole group, its border and its items.' } } },
  render: (args) => (
    <Box style={stack}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <InputGroup.Root {...args} variant={variant}>
            <Input disabled placeholder="Disabled" aria-label={`Disabled ${variant}`} />
            <Icon name="search" />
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
      <Icon name="info" />
    </InputGroup.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the items swap sides with the input.' } } },
  render: (args) => (
    <Box dir="rtl">
      <InputGroup.Root {...args}>
        <Icon name="search" />
        <Input placeholder="بحث..." aria-label="بحث" />
        <ControlGroup.Text>١٢ نتيجة</ControlGroup.Text>
      </InputGroup.Root>
    </Box>
  ),
};
