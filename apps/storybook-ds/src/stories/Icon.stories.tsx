import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flex } from '@workspace/ds/flex';
import { Icon, type IconPack, IconProvider, type IconSize } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
import { phosphorIconPack } from '@workspace/ds/icons/phosphor';
import { tablerIconPack } from '@workspace/ds/icons/tabler';

import { Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly IconSize[];
const PACK_NAMES = ['lucide', 'phosphor', 'tabler'] as const;
const PACKS = {
  lucide: lucideIconPack,
  phosphor: phosphorIconPack,
  tabler: tablerIconPack,
} as const satisfies Record<(typeof PACK_NAMES)[number], IconPack>;
const NAMES = ['search', 'settings', 'star', 'heart', 'user', 'trash', 'download', 'terminal'] as const;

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
    className: { table: { disable: true } },
  },
  args: { name: 'star', size: 'md' },
  parameters: {
    docs: {
      description: {
        component:
          'A glyph from the closed icon catalog, sized by the icon scale. Use it beside text or inside an `Action`; pass a catalog name, never an SVG. The drawing comes from the nearest `IconProvider`; there is no default pack.',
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

export const Names: Story = {
  parameters: { docs: { description: { story: 'A selection of catalog icons at the default size.' } } },
  render: (args) => (
    <Flex gap="lg" wrap="wrap">
      {NAMES.map((name) => <Icon key={name} {...args} name={name} />)}
    </Flex>
  ),
};

export const Packs: Story = {
  parameters: { docs: { description: { story: 'The same catalog names drawn by each icon pack, one `IconProvider` per row.' } } },
  render: (args) => (
    <Matrix rows={PACK_NAMES} columns={NAMES}>
      {(packName, name) => (
        <IconProvider pack={PACKS[packName]}>
          <Icon {...args} name={name} />
        </IconProvider>
      )}
    </Matrix>
  ),
};
