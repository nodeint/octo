import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import type { DrawerSide } from '@workspace/ds/drawer';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@workspace/ds/drawer';
import { Field, FieldGroup, FieldLabel } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';

import { openDialog } from '../support/dialog';


const meta = {
  title: 'Components/Drawer',
  component: DrawerContent,
  tags: ['autodocs'],
  argTypes: {
    showCloseButton: { control: 'boolean', description: 'Draws a close action in the corner. Default `true`.' },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A panel that slides in from a screen edge over a scrim; swiping toward that edge closes it. '
          + '`side` on `Drawer` picks the edge. Use `Dialog` for a centered modal. '
          + 'The story canvas shows only the trigger; the drawer opens in a portal.',
      },
    },
  },
} satisfies Meta<typeof DrawerContent>;

export default meta;

type Story = StoryObj<typeof meta>;

const openProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Open drawer');
};

function Profile({ side, showCloseButton, dir }: {
  side?: DrawerSide;
  showCloseButton?: boolean;
  dir?: 'rtl';
}): React.JSX.Element {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
      <DrawerContent showCloseButton={showCloseButton} dir={dir}>
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>Make changes to your profile here. Click save when you&apos;re done.</DrawerDescription>
        </DrawerHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="drawer-name">Name</FieldLabel>
            <Input id="drawer-name" defaultValue="Pedro Duarte" />
          </Field>
          <Field>
            <FieldLabel htmlFor="drawer-username">Username</FieldLabel>
            <Input id="drawer-username" defaultValue="@peduarte" />
          </Field>
        </FieldGroup>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
          <Button>Save changes</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export const Demo: Story = {
  args: { showCloseButton: true },
  parameters: { docs: { description: { story: 'A form drawer from the right edge. Use the controls to change it.' } } },
  render: (args) => <Profile showCloseButton={args.showCloseButton} />,
};

export const SideTop: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'Opens from the top edge, opened.' } } },
  render: () => <Profile side="top" />,
  play: openProfile,
};

export const SideRight: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'Opens from the right edge, the default, opened.' } } },
  render: () => <Profile side="right" />,
  play: openProfile,
};

export const SideBottom: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'Opens from the bottom edge, opened.' } } },
  render: () => <Profile side="bottom" />,
  play: openProfile,
};

export const SideLeft: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'Opens from the left edge, opened.' } } },
  render: () => <Profile side="left" />,
  play: openProfile,
};

export const CloseButtonShown: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'The corner close action, shown.' } } },
  render: () => <Profile showCloseButton />,
  play: openProfile,
};

export const CloseButtonHidden: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'The corner close action, hidden. An outside press still closes it.' } } },
  render: () => <Profile showCloseButton={false} />,
  play: openProfile,
};

export const Rtl: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'A drawer inside a right-to-left tree, opened.' } } },
  render: () => (
    <div dir="rtl">
      <Profile side="left" dir="rtl" />
    </div>
  ),
  play: openProfile,
};
