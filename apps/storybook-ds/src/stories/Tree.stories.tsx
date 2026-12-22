import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@workspace/ds/badge';
import { Box } from '@workspace/ds/box';
import { Collapsible } from '@workspace/ds/collapsible';
import { Guide } from '@workspace/ds/guide';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Tree } from '@workspace/ds/tree';
import { expect, userEvent, waitFor } from 'storybook/test';

const TREE_LABEL = 'Files';
const HALF = 0.5;

const meta = {
  title: 'Components/Tree',
  component: Tree.Root,
  tags: ['autodocs'],
  argTypes: {
    'aria-label': { control: 'text', description: 'Names the tree for assistive technology.' },
    'aria-labelledby': { control: false, description: 'Names the tree by the id of a visible label.' },
    children: { control: false, description: 'Tree.Item and Tree.Branch rows.' },
    render: { control: false, description: 'Replaces the default `ul`.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'Primitives for a tree of folders and files, or any nested navigation: `Tree.Root` owns the '
          + 'keyboard, `Tree.Branch` opens onto a `Tree.Group`, `Tree.Item` is a leaf, and `Tree.Button`, '
          + '`Tree.ItemIcon`, `Tree.Trigger` and `Tree.Chevron` lay out a row. It holds no data: the caller maps its '
          + 'own nodes onto these parts. Use Sidebar for the navigation of an app shell, and Collapsible for one '
          + 'region that opens.',
      },
    },
  },
} satisfies Meta<typeof Tree.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The label of a row, with its trigger. */
function RowTrigger(props: Tree.Trigger.Props): React.JSX.Element {
  return (
    <List.ItemContent>
      <List.ItemTitle>
        <Tree.Trigger {...props} />
      </List.ItemTitle>
    </List.ItemContent>
  );
}

/** The rows under a branch, with its guide line. */
function Branches({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Tree.Group>
      <Tree.Guide>
        <Tree.GroupList>{children}</Tree.GroupList>
      </Tree.Guide>
    </Tree.Group>
  );
}

type FolderProps = {
  name: string
  icon?: Icon.Name
  defaultOpen?: boolean
  selected?: boolean
  children: React.ReactNode
};

function Folder({ name, icon = 'folder', defaultOpen = false, selected, children }: FolderProps): React.JSX.Element {
  return (
    <Tree.Branch defaultOpen={defaultOpen} selected={selected}>
      <Tree.Button>
        <Tree.ItemIcon name={icon} />
        <Collapsible.Trigger render={<RowTrigger>{name}</RowTrigger>} />
        <Tree.Chevron />
      </Tree.Button>
      <Branches>{children}</Branches>
    </Tree.Branch>
  );
}

type FileProps = {
  name: string
  selected?: boolean
  badge?: string
  icon?: Icon.Name | false
};

function File({ name, selected, badge, icon = 'file' }: FileProps): React.JSX.Element {
  return (
    <Tree.Item selected={selected}>
      <Tree.Button>
        {icon !== false && <Tree.ItemIcon name={icon} />}
        <RowTrigger>{name}</RowTrigger>
        {badge !== undefined && <Tree.ButtonAddon><Badge>{badge}</Badge></Tree.ButtonAddon>}
      </Tree.Button>
    </Tree.Item>
  );
}

function ProjectFiles(props: Tree.Root.Props): React.JSX.Element {
  return (
    <Tree.Root aria-label={TREE_LABEL} {...props}>
      <Folder name="src" defaultOpen>
        <Folder name="components" defaultOpen>
          <File name="Button.tsx" />
          <File name="Tree.tsx" selected />
        </Folder>
        <File name="index.ts" badge="M" />
      </Folder>
      <Folder name="docs">
        <File name="README.md" />
      </Folder>
      <File name="package.json" />
    </Tree.Root>
  );
}

export const Demo: Story = {
  args: { 'aria-label': TREE_LABEL },
  parameters: {
    docs: { description: { story: 'A file tree. The guide of each folder runs through the center of its icon.' } },
  },
  render: (args) => <ProjectFiles {...args} />,
};

export const WithoutIcons: Story = {
  parameters: {
    docs: { description: { story: 'Rows with no leading icon: a leading `Tree.Chevron` in a `Guide.Anchor` carries the guide through its center.' } },
  },
  render: () => (
    <Tree.Root aria-label="Sections">
      <Tree.Branch defaultOpen>
        <Tree.Button>
          <Guide.Anchor><Tree.Chevron /></Guide.Anchor>
          <Collapsible.Trigger render={<RowTrigger>Compute</RowTrigger>} />
        </Tree.Button>
        <Branches>
          <Tree.Branch defaultOpen>
            <Tree.Button>
              <Guide.Anchor><Tree.Chevron /></Guide.Anchor>
              <Collapsible.Trigger render={<RowTrigger>Workers and Pages</RowTrigger>} />
            </Tree.Button>
            <Branches>
              <File name="Overview" icon={false} />
              <File name="Workers" icon={false} selected />
              <File name="Pages" icon={false} />
            </Branches>
          </Tree.Branch>
          <File name="Containers" icon={false} />
        </Branches>
      </Tree.Branch>
    </Tree.Root>
  ),
};

export const Rtl: Story = {
  parameters: {
    docs: { description: { story: 'In a right-to-left layout the guide, the indent and the arrow keys follow the inline axis.' } },
  },
  render: () => (
    <Box dir="rtl" lang="ar">
      <Tree.Root aria-label="الملفات">
        <Folder name="المصدر" defaultOpen>
          <File name="الزر.tsx" />
          <File name="الشجرة.tsx" selected />
        </Folder>
        <File name="package.json" />
      </Tree.Root>
    </Box>
  ),
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'The focus ring of a row inside a folder shows whole: its group does not clip it.' } },
  },
  render: () => <ProjectFiles />,
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowUp}');
    await expect(canvas.getByRole('button', { name: 'Button.tsx' })).toHaveFocus();
  },
};

export const KeyboardNavigation: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: { story: 'One row is in the tab order; the arrow keys move among rows and open or close folders.' },
    },
  },
  render: () => <ProjectFiles />,
  play: async ({ canvas }) => {
    const rowOf = (name: string): HTMLElement => canvas.getByRole('button', { name });
    // The selected row is the one tab stop.
    await expect(rowOf('Tree.tsx')).toHaveAttribute('tabindex', '0');
    await expect(rowOf('src')).toHaveAttribute('tabindex', '-1');

    rowOf('Tree.tsx').focus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(rowOf('Button.tsx')).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(rowOf('components')).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Button.tsx' })).toBeNull());
    await expect(rowOf('components').closest('[role="treeitem"]')).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Button.tsx' })).toBeVisible());
    await userEvent.keyboard('{ArrowRight}');
    await expect(rowOf('Button.tsx')).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(rowOf('package.json')).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(rowOf('src')).toHaveFocus();
  },
};

export const GuideRunsThroughIcon: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'The guide of a folder is centered on the leading icon of its row.' } },
  },
  render: () => <ProjectFiles />,
  play: async ({ canvasElement }) => {
    const branch = canvasElement.querySelector('[data-tree="branch"]');
    const icon = branch?.querySelector('[data-tree="item-icon"]');
    const guide = branch?.querySelector('[data-tree="guide"] [data-guide="line"]');
    if (!icon || !guide) {
      throw new Error('The first branch has no icon or guide');
    }
    await waitFor(async () => {
      const iconRect = icon.getBoundingClientRect();
      const guideRect = guide.getBoundingClientRect();
      await expect(guideRect.left + guideRect.width * HALF).toBeCloseTo(iconRect.left + iconRect.width * HALF, 0);
    });
  },
};

export const ClickTogglesBranch: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Pressing anywhere on a folder row, its icon and chevron included, opens or closes it. A pointer test needs'
          + ' hit-testing, so the row is probed at each part before the click.',
      },
    },
  },
  render: () => <ProjectFiles />,
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('button', { name: 'docs' });
    const row = trigger.closest("[data-tree='button']");
    for (const part of ['[data-tree="item-icon"]', '[data-list="item-title"]', '[data-tree="chevron"]']) {
      const rect = row?.querySelector(part)?.getBoundingClientRect();
      if (!rect) {
        throw new Error(`The row has no ${part}`);
      }
      const hit = canvasElement.ownerDocument.elementFromPoint(
        rect.left + rect.width * HALF,
        rect.top + rect.height * HALF,
      );
      await expect(hit?.closest('button')).toBe(trigger);
    }
    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'README.md' })).toBeVisible());
    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'README.md' })).toBeNull());
  },
};
