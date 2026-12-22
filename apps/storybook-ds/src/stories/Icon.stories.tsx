import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
import { phosphorIconPack } from '@workspace/ds/icons/phosphor';
import { tablerIconPack } from '@workspace/ds/icons/tabler';

import { extraIcons } from '../support/extra-icons';
import { Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly Icon.Size[];
const PACK_NAMES = ['lucide', 'phosphor', 'tabler'] as const;
const PACKS = {
  lucide: lucideIconPack,
  phosphor: phosphorIconPack,
  tabler: tablerIconPack,
} as const satisfies Record<(typeof PACK_NAMES)[number], Icon.CorePack>;
const TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const;
const EMPHASES = ['strong', 'subtle', 'muted'] as const;
function CustomMark(props: React.ComponentProps<'svg'>): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8v8" />
    </svg>
  );
}

const NAMES = ['calendar', 'check', 'info', 'moon', 'sun', 'triangle-alert', 'circle-check', 'panel-left'] as const;

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: NAMES,
      description: 'A catalog icon id. Empty renders nothing; an unknown id throws outside production.',
    },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the icon scale. Default `md`.' },
    tone: {
      control: 'select',
      options: [undefined, ...TONES],
      description: 'The color family of the icon. Left unset, the icon keeps the color it inherits.',
    },
    emphasis: {
      control: 'inline-radio',
      options: [undefined, ...EMPHASES],
      description: 'The color level within the tone, or within the inherited paint when `tone` is unset.',
    },
    render: {
      control: false,
      description: 'A custom SVG element painted instead of a catalog glyph. Use it instead of `name`.',
    },
    className: { table: { disable: true } },
  },
  args: { name: 'calendar', size: 'md' },
  parameters: {
    docs: {
      description: {
        component:
          'A glyph from the closed icon catalog, sized by the icon scale. Use it beside text or inside an `Action`; pass a catalog name, never an SVG. The drawing comes from the nearest `Icon.Provider`; there is no default pack.',
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A catalog icon. Use the controls to change its name and size.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: (args) => (
    <Matrix rows={['size']} columns={SIZES}>{(_row, size) => <Icon {...args} size={size} />}</Matrix>
  ),
};

export const Tones: Story = {
  parameters: { docs: { description: { story: 'Every tone at every emphasis, the same way `Text` colors its glyphs.' } } },
  render: (args) => (
    <Matrix rows={TONES} columns={EMPHASES}>
      {(tone, emphasis) => <Icon {...args} tone={tone} emphasis={emphasis} />}
    </Matrix>
  ),
};

export const Names: Story = {
  parameters: { docs: { description: { story: 'A selection of catalog icons at the default size.' } } },
  render: (args) => (
    <Flex gap="lg" wrap="wrap">
      {NAMES.map((name) => <Icon key={name} {...args} name={name} />)}
    </Flex>
  ),
};

export const Packs: Story = {
  parameters: { docs: { description: { story: 'The same catalog names drawn by each icon pack, one `Icon.Provider` per row.' } } },
  render: (args) => (
    <Matrix rows={PACK_NAMES} columns={NAMES}>
      {(packName, name) => (
        <Icon.Provider pack={PACKS[packName]} extra={extraIcons}>
          <Icon {...args} name={name} />
        </Icon.Provider>
      )}
    </Matrix>
  ),
};

export const CustomSvg: Story = {
  parameters: { docs: { description: { story: 'A custom SVG passed through `render` takes the same size and tone as a catalog icon.' } } },
  render: () => (
    <Flex gap="lg" wrap="wrap">
      <Icon render={<CustomMark />} size="lg" />
      <Icon render={<CustomMark />} size="lg" tone="primary" />
      <Icon render={<CustomMark />} size="lg" tone="destructive" emphasis="subtle" />
    </Flex>
  ),
};
