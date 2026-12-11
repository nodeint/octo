import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from '@workspace/ds/breadcrumb';
import { Button } from '@workspace/ds/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPopup, DropdownMenuTrigger } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb.Root,
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The path to the current page, as a list of links ending in the page itself. '
          + 'Put a `Breadcrumb.Separator` between items and a `Breadcrumb.Ellipsis` where levels are hidden. '
          + 'Use `Tabs` to switch views of one page instead.',
      },
    },
  },
} satisfies Meta<typeof Breadcrumb.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'Two links and the current page, joined by the default separator.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Components</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const CustomSeparator: Story = {
  parameters: { docs: { description: { story: '`Breadcrumb.Separator` shows its children, so pass text or an icon to replace the chevron.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator>/</Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Components</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator>/</Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const Collapsed: Story = {
  parameters: { docs: { description: { story: 'A `Breadcrumb.Ellipsis` stands in for the levels that are hidden.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Ellipsis><Icon name="more-horizontal" /></Breadcrumb.Ellipsis>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Components</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const WithDropdown: Story = {
  parameters: { docs: { description: { story: 'The ellipsis as the trigger of a menu that lists the hidden levels.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="sm" shape="icon" variant="muted" />}>
              <Breadcrumb.Ellipsis><Icon name="more-horizontal" /></Breadcrumb.Ellipsis>
              <span className="sr-only">Toggle menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuPopup align="start">
              <DropdownMenuContent>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Themes</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenuPopup>
          </DropdownMenu>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const Buttons: Story = {
  parameters: { docs: { description: { story: 'A `Breadcrumb.Button` is a level that runs an action instead of navigating, such as the trigger of a menu of its siblings.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Breadcrumb.Button />}>Components</DropdownMenuTrigger>
            <DropdownMenuPopup align="start">
              <DropdownMenuContent>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Themes</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenuPopup>
          </DropdownMenu>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const CustomLink: Story = {
  parameters: { docs: { description: { story: 'Pass a router link to `Breadcrumb.Link` through `render`.' } } },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link render={<a href="#custom-link" />}>Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Link render={<a href="#custom-link" />}>Components</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'Under `dir="rtl"` the items run right to left.' } } },
  render: (args) => (
    <div dir="rtl">
      <Breadcrumb.Root {...args}>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="#">الرئيسية</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="#">المكونات</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Separator><Icon name="chevron-right" /></Breadcrumb.Separator>
          <Breadcrumb.Item>
            <Breadcrumb.Page>مسار التنقل</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
    </div>
  ),
};
