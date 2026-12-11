import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import type { DrawerSide } from '@workspace/ds/drawer';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerCloseButton,
  DrawerContent,
  DrawerContentPopup,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerHeaderContent,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from '@workspace/ds/drawer';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Input } from '@workspace/ds/input';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';


const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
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
} satisfies Meta<typeof Drawer>;

export default meta;

type Story = StoryObj<typeof meta>;

const openProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Open drawer');
};

function Profile({ side, showCloseButton = true, dir }: {
  side?: DrawerSide;
  showCloseButton?: boolean;
  dir?: 'rtl';
}): React.JSX.Element {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerViewport>
          <DrawerContentPopup dir={dir}>
            <DrawerContent>
              <DrawerHeader><DrawerHeaderContent><DrawerTitle>Edit profile</DrawerTitle>
                <DrawerDescription>
                  Make changes to your profile here. Click save when you&apos;re done.
                </DrawerDescription>
              </DrawerHeaderContent></DrawerHeader>
              <DrawerBody><Field.Group>
                <Field.Root>
                  <Field.Label htmlFor="drawer-name">Name</Field.Label>
                  <Input id="drawer-name" defaultValue="Pedro Duarte" />
                </Field.Root>
                <Field.Root>
                  <Field.Label htmlFor="drawer-username">Username</Field.Label>
                  <Input id="drawer-username" defaultValue="@peduarte" />
                </Field.Root>
              </Field.Group></DrawerBody>
              <DrawerFooter>
                <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
                <Button>Save changes</Button>
              </DrawerFooter>
              {showCloseButton ? <Float placement="top-end" inside offset="sm" data-modal="close-button"><DrawerCloseButton /></Float> : null}
            </DrawerContent>
          </DrawerContentPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A form drawer from the right edge. Use the controls to change it.' } } },
  render: () => <Profile />,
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

function NestedProfile({ side }: { side: DrawerSide }): React.JSX.Element {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerViewport>
          <DrawerContentPopup>
            <DrawerContent>
              <DrawerHeader><DrawerHeaderContent><DrawerTitle>Account</DrawerTitle>
                <DrawerDescription>Manage your account settings.</DrawerDescription>
              </DrawerHeaderContent></DrawerHeader>
              <Drawer side={side}>
                <DrawerTrigger render={<Button variant="outline">Change password</Button>} />
                <DrawerPortal>
                  <DrawerViewport>
                    <DrawerContentPopup>
                      <DrawerContent>
                        <DrawerHeader><DrawerHeaderContent><DrawerTitle>Change password</DrawerTitle>
                          <DrawerDescription>Enter a new password for your account.</DrawerDescription>
                        </DrawerHeaderContent></DrawerHeader>
                        <DrawerBody>
                          <Field.Root>
                            <Field.Label htmlFor="drawer-nested-password">New password</Field.Label>
                            <Input id="drawer-nested-password" type="password" />
                          </Field.Root>
                        </DrawerBody>
                        <DrawerFooter>
                          <DrawerClose render={<Button variant="outline" />}>Back</DrawerClose>
                          <Button>Update password</Button>
                        </DrawerFooter>
                      </DrawerContent>
                      <Float placement="top-end" inside offset="sm" data-modal="close-button"><DrawerCloseButton /></Float>
                    </DrawerContentPopup>
                  </DrawerViewport>
                </DrawerPortal>
              </Drawer>
            </DrawerContent>
            <Float placement="top-end" inside offset="sm" data-modal="close-button"><DrawerCloseButton /></Float>
          </DrawerContentPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}

const openNestedProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  const body = within(canvasElement.ownerDocument.body);
  await openDialog(canvasElement, 'Open drawer');
  await userEvent.click(await body.findByRole('button', { name: 'Change password' }));
  await waitFor(() => expect(body.getByText('Change password', { selector: '[data-drawer="title"]' })).toBeVisible());
};

export const Nested: Story = {
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A drawer opened from inside another, both from the right edge; the parent steps back behind it.' } },
  },
  render: () => <NestedProfile side="right" />,
  play: openNestedProfile,
};

export const NestedLeft: Story = {
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'Nested drawers from the left edge.' } },
  },
  render: () => <NestedProfile side="left" />,
  play: openNestedProfile,
};

export const NestedTop: Story = {
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'Nested drawers from the top edge.' } },
  },
  render: () => <NestedProfile side="top" />,
  play: openNestedProfile,
};

export const NestedBottom: Story = {
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'Nested drawers from the bottom edge.' } },
  },
  render: () => <NestedProfile side="bottom" />,
  play: openNestedProfile,
};

const LONG_FIELDS = Array.from({ length: 16 }, (_unused, index) => `Field ${index + 1}`);

function LongProfile(): React.JSX.Element {
  return (
    <Drawer side="right">
      <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerViewport>
          <DrawerContentPopup>
            <DrawerContent>
              <DrawerHeader>
                <DrawerHeaderContent>
                  <DrawerTitle>Edit profile</DrawerTitle>
                  <DrawerDescription>The header and footer stay in view while the body scrolls.</DrawerDescription>
                </DrawerHeaderContent>
              </DrawerHeader>
              <DrawerBody>
                <Field.Group>
                  {LONG_FIELDS.map((label) => (
                    <Field.Root key={label}>
                      <Field.Label htmlFor={`drawer-long-${label}`}>{label}</Field.Label>
                      <Input id={`drawer-long-${label}`} />
                    </Field.Root>
                  ))}
                </Field.Group>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
                <Button>Save changes</Button>
              </DrawerFooter>
            </DrawerContent>
            <Float placement="top-end" inside offset="sm" data-modal="close-button"><DrawerCloseButton /></Float>
          </DrawerContentPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}

export const ScrollContent: Story = {
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A body taller than the screen scrolls inside the drawer, and the footer stays in view.' } },
  },
  render: () => <LongProfile />,
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await openDialog(canvasElement, 'Open drawer');
    const viewport = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-drawer="body"] [data-scroll-area="viewport"]');
    await expect(viewport).not.toBeNull();
    await expect(viewport?.scrollHeight).toBeGreaterThan(viewport?.clientHeight ?? 0);
    await expect(body.getByRole('button', { name: 'Save changes' })).toBeVisible();
  },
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
