import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Combobox } from '@workspace/ds/combobox';
import { Icon } from '@workspace/ds/icon';
import { Select } from '@workspace/ds/select';
import { Stack } from '@workspace/ds/stack';
import { Toolbar } from '@workspace/ds/toolbar';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { ComboboxField, ComboboxOption, ComboboxSurface } from '../support/combobox';
import { Captioned } from '../support/matrix';
import { SelectOption, SelectSurface } from '../support/select';

const RECORD_TYPES = [
  { label: 'A', value: 'a' },
  { label: 'AAAA', value: 'aaaa' },
  { label: 'CNAME', value: 'cname' },
  { label: 'MX', value: 'mx' },
  { label: 'TXT', value: 'txt' },
] as const;

const DOMAINS = ['example.com', 'example.org', 'octo.dev', 'octo.app', 'internal.octo.dev'] as const;

const meta = {
  title: 'Components/Toolbar',
  component: Toolbar.Root,
  tags: ['autodocs'],
  argTypes: {
    emphasis: { control: 'inline-radio', options: ['surface', 'control-soft', 'control-ghost'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    layout: { control: 'inline-radio', options: ['grouped', 'inset', 'separated'] },
  },
} satisfies Meta<typeof Toolbar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Button shape="icon" aria-label="Search">
        <Icon name="search" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithGroupsAndSeparator: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Group>
        <Toolbar.Button shape="icon" aria-label="Add">
          <Icon name="plus" />
        </Toolbar.Button>
        <Toolbar.Button shape="icon" aria-label="Edit">
          <Icon name="edit" />
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Group>
        <Toolbar.Button shape="icon" aria-label="Delete">
          <Icon name="trash" />
        </Toolbar.Button>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};

export const WithToggle: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Toggle aria-label="Favorite">
        <Icon name="star" />
      </Toolbar.Toggle>
      <Toolbar.Toggle pressed aria-label="Favorite pressed">
        <Icon name="star" />
      </Toolbar.Toggle>
      <Toolbar.Button>Share</Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithText: Story = {
  parameters: { docs: { description: { story: '`Toolbar.Text` puts static text, such as a selection count, in the strip with the padding of a button.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Text>3 selected</Toolbar.Text>
      <Toolbar.Separator bleed />
      <Toolbar.Button>Select all</Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithMenu: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'In `Toolbar.Menu`, buttons that do not fit fold into the menu; the strip `variant` paints all of its parts.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'More actions' }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByRole('menuitem', { name: 'Disable' })).toBeVisible());
    await expect(body.getByRole('menuitem', { name: 'Delete' })).toBeVisible();
  },
  render: () => (
    <Box style={{ width: 220 }}>
      <Toolbar.Root contrast aria-label="Selection" style={{ maxWidth: '100%' }}>
        <Toolbar.Text>3 selected</Toolbar.Text>
        <Toolbar.Menu>
          <Toolbar.Button value="disable"><Icon name="octagon-x" />Disable</Toolbar.Button>
          <Toolbar.Button value="delete" tone="destructive" emphasis="control-ghost"><Icon name="trash-2" />Delete</Toolbar.Button>
          <Toolbar.MenuTrigger aria-label="More actions" />
          <Toolbar.MenuContent>
            <Toolbar.MenuButton value="disable"><Icon name="octagon-x" />Disable</Toolbar.MenuButton>
            <Toolbar.MenuButton value="delete" tone="destructive" emphasis="control-ghost"><Icon name="trash-2" />Delete</Toolbar.MenuButton>
          </Toolbar.MenuContent>
        </Toolbar.Menu>
      </Toolbar.Root>
    </Box>
  ),
};

export const WithInput: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Input placeholder="Search" aria-label="Search" />
      <Toolbar.Button shape="icon" aria-label="Search">
        <Icon name="search" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithSelect: Story = {
  parameters: { docs: { description: { story: 'A `Select` trigger joins the strip like a button and shares its edges.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Select.Root items={RECORD_TYPES} defaultValue="a">
        <Select.Trigger aria-label="Record type">
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <SelectSurface>
            {RECORD_TYPES.map((type) => (
              <SelectOption key={type.value} value={type.value}>{type.label}</SelectOption>
            ))}
          </SelectSurface>
      </Select.Root>
      <Toolbar.Separator />
      <Toolbar.Button shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Combobox` input runs edge to edge in the strip, beside the buttons that act on it.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Combobox.Root items={DOMAINS}>
        <ComboboxField placeholder="Search domains" aria-label="Domain" />
        <ComboboxSurface>
            <Combobox.Empty>No domains found.</Combobox.Empty>
            <Combobox.List>
              {(domain: string) => <ComboboxOption key={domain} value={domain}>{domain}</ComboboxOption>}
            </Combobox.List>
          </ComboboxSurface>
      </Combobox.Root>
      <Toolbar.Button shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithSelectAndCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Select` and a `Combobox` in one strip, split by a separator.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Select.Root items={RECORD_TYPES} defaultValue="a">
        <Select.Trigger aria-label="Record type">
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <SelectSurface>
            {RECORD_TYPES.map((type) => (
              <SelectOption key={type.value} value={type.value}>{type.label}</SelectOption>
            ))}
          </SelectSurface>
      </Select.Root>
      <Toolbar.Separator />
      <Combobox.Root items={DOMAINS}>
        <ComboboxField placeholder="Search domains" aria-label="Domain" />
        <ComboboxSurface>
            <Combobox.Empty>No domains found.</Combobox.Empty>
            <Combobox.List>
              {(domain: string) => <ComboboxOption key={domain} value={domain}>{domain}</ComboboxOption>}
            </Combobox.List>
          </ComboboxSurface>
      </Combobox.Root>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const Separators: Story = {
  parameters: { docs: { description: { story: 'A separator stops short of the toolbar edges by default; `bleed` runs it the full height.' } } },
  render: (args) => (
    <Stack gap="lg">
      {([false, true] as const).map((bleed) => (
        <Captioned key={String(bleed)} caption={bleed ? 'bleed' : 'default'}>
          <Toolbar.Root {...args}>
            <Toolbar.Button shape="icon" aria-label="Add">
              <Icon name="plus" />
            </Toolbar.Button>
            <Toolbar.Separator bleed={bleed} />
            <Toolbar.Button shape="icon" aria-label="Edit">
              <Icon name="edit" />
            </Toolbar.Button>
          </Toolbar.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <Toolbar.Root key={size} {...args} size={size}>
          <Toolbar.Button shape="icon" aria-label="Add">
            <Icon name="plus" />
          </Toolbar.Button>
          <Toolbar.Toggle aria-label="Favorite">
            <Icon name="star" />
          </Toolbar.Toggle>
          <Toolbar.Separator />
          <Toolbar.Input placeholder="Search" aria-label="Search" />
        </Toolbar.Root>
      ))}
    </Stack>
  ),
};

export const Vertical: Story = {
  parameters: { docs: { description: { story: 'A vertical strip stacks its items, as a rail beside the page. Its separators run across it.' } } },
  render: (args) => (
    <Toolbar.Root {...args} orientation="vertical" aria-label="Rail">
      <Toolbar.Group>
        <Toolbar.Button shape="icon" aria-label="Search">
          <Icon name="search" />
        </Toolbar.Button>
        <Toolbar.Button shape="icon" aria-label="Settings">
          <Icon name="settings" />
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Group>
        <Toolbar.Toggle pressed aria-label="Favorite pressed">
          <Icon name="star" />
        </Toolbar.Toggle>
        <Toolbar.Toggle aria-label="Favorite">
          <Icon name="star" />
        </Toolbar.Toggle>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};

export const Layouts: Story = {
  parameters: { docs: { description: { story: '`grouped` and `inset` draw one frame around the strip; `separated` draws no frame and its items stand apart.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['grouped', 'inset', 'separated'] as const).map((layout) => (
        <Captioned key={layout} caption={layout}>
          <Toolbar.Root {...args} layout={layout} aria-label={layout}>
            <Toolbar.Button shape="icon" aria-label="Add">
              <Icon name="plus" />
            </Toolbar.Button>
            <Toolbar.Separator />
            <Toolbar.Button shape="icon" aria-label="Edit">
              <Icon name="edit" />
            </Toolbar.Button>
          </Toolbar.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const FocusedCombobox: Story = {
  parameters: { docs: { description: { story: 'The focus ring of a field in the strip is drawn over its neighbors on every side.' } } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('combobox', { name: 'Domain' })).toHaveFocus();
  },
  render: WithSelectAndCombobox.render,
};

/** A strip whose field fails validation, between two buttons so the ring's edges show against neighbors. */
function InvalidStrip(args: React.ComponentProps<typeof Toolbar.Root>): React.JSX.Element {
  return (
    <Toolbar.Root {...args}>
      <Toolbar.Button shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </Toolbar.Button>
      <Combobox.Root items={DOMAINS}>
        <ComboboxField placeholder="Search domains" aria-label="Domain" aria-invalid="true" />
      </Combobox.Root>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  );
}

export const InvalidCombobox: Story = {
  parameters: { docs: { description: { story: 'An invalid field in the strip draws an inset line and halo around its whole group.' } } },
  render: (args) => <InvalidStrip {...args} />,
};

export const FocusedInvalidCombobox: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A focused invalid field in the strip keeps one ring, in the invalid color.' } } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('combobox', { name: 'Domain' })).toHaveFocus();
  },
  render: (args) => <InvalidStrip {...args} />,
};
