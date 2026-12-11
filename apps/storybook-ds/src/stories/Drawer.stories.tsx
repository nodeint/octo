import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Drawer } from '@workspace/ds/drawer';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';


const meta = {
  title: 'Components/Drawer',
  component: Drawer.Root,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A panel that slides in from a screen edge over a scrim; swiping toward that edge closes it. '
          + '`side` on `Drawer.Root` picks the edge. Use `Dialog` for a centered modal. '
          + 'The story canvas shows only the trigger; the drawer opens in a portal.',
      },
    },
  },
} satisfies Meta<typeof Drawer.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const openProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Open drawer');
};

function Profile({ side, showCloseButton = true, dir, closeRender }: {
  side?: Drawer.Side;
  showCloseButton?: boolean;
  dir?: 'rtl';
  closeRender?: Drawer.CloseButton.Props['render'];
}): React.JSX.Element {
  return (
    <Drawer.Root side={side}>
      <Drawer.Trigger render={<Button variant="outline">Open drawer</Button>} />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup dir={dir}>
            <Drawer.Content>
              <Drawer.Header><Drawer.HeaderContent><Drawer.Title>Edit profile</Drawer.Title>
                <Drawer.Description>
                  Make changes to your profile here. Click save when you&apos;re done.
                </Drawer.Description>
              </Drawer.HeaderContent></Drawer.Header>
              <Drawer.Body><ScrollArea.Viewport><Field.Group>
                <Field.Root>
                  <Field.Label htmlFor="drawer-name">Name</Field.Label>
                  <Input id="drawer-name" defaultValue="Pedro Duarte" />
                </Field.Root>
                <Field.Root>
                  <Field.Label htmlFor="drawer-username">Username</Field.Label>
                  <Input id="drawer-username" defaultValue="@peduarte" />
                </Field.Root>
              </Field.Group></ScrollArea.Viewport>
                <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
                <ScrollArea.Corner />
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close render={<Button variant="outline" />}>Cancel</Drawer.Close>
                <Button>Save changes</Button>
              </Drawer.Footer>
              {showCloseButton
                ? (
                    <Float placement="top-end" inside offset="sm" data-modal="close-button">
                      <Drawer.CloseButton render={closeRender}><Icon name="x" /></Drawer.CloseButton>
                    </Float>
                  )
                : null}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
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
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'The corner close action, shown. With a custom `render` it keeps the name `Close`.' } },
  },
  render: () => <Profile showCloseButton closeRender={<Button variant="ghost" size="sm" shape="icon" />} />,
  play: async (context) => {
    await openProfile(context);
    const body = within(context.canvasElement.ownerDocument.body);
    await expect(body.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  },
};

export const CloseButtonHidden: Story = {
  parameters: { screenshot: 'page', docs: { description: { story: 'The corner close action, hidden. An outside press still closes it.' } } },
  render: () => <Profile showCloseButton={false} />,
  play: openProfile,
};

function NestedProfile({ side }: { side: Drawer.Side }): React.JSX.Element {
  return (
    <Drawer.Root side={side}>
      <Drawer.Trigger render={<Button variant="outline">Open drawer</Button>} />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Header><Drawer.HeaderContent><Drawer.Title>Account</Drawer.Title>
                <Drawer.Description>Manage your account settings.</Drawer.Description>
              </Drawer.HeaderContent></Drawer.Header>
              <Drawer.Root side={side}>
                <Drawer.Trigger render={<Button variant="outline">Change password</Button>} />
                <Drawer.Portal>
                  <Drawer.Viewport>
                    <Drawer.Popup>
                      <Drawer.Content>
                        <Drawer.Header><Drawer.HeaderContent><Drawer.Title>Change password</Drawer.Title>
                          <Drawer.Description>Enter a new password for your account.</Drawer.Description>
                        </Drawer.HeaderContent></Drawer.Header>
                        <Drawer.Body><ScrollArea.Viewport>
                          <Field.Root>
                            <Field.Label htmlFor="drawer-nested-password">New password</Field.Label>
                            <Input id="drawer-nested-password" type="password" />
                          </Field.Root>
                        </ScrollArea.Viewport>
                          <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
                          <ScrollArea.Corner />
                        </Drawer.Body>
                        <Drawer.Footer>
                          <Drawer.Close render={<Button variant="outline" />}>Back</Drawer.Close>
                          <Button>Update password</Button>
                        </Drawer.Footer>
                      </Drawer.Content>
                      <Float placement="top-end" inside offset="sm" data-modal="close-button">
                        <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
                      </Float>
                    </Drawer.Popup>
                  </Drawer.Viewport>
                </Drawer.Portal>
              </Drawer.Root>
            </Drawer.Content>
            <Float placement="top-end" inside offset="sm" data-modal="close-button">
              <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
            </Float>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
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
    <Drawer.Root side="right">
      <Drawer.Trigger render={<Button variant="outline">Open drawer</Button>} />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.HeaderContent>
                  <Drawer.Title>Edit profile</Drawer.Title>
                  <Drawer.Description>The header and footer stay in view while the body scrolls.</Drawer.Description>
                </Drawer.HeaderContent>
              </Drawer.Header>
              <Drawer.Body><ScrollArea.Viewport>
                <Field.Group>
                  {LONG_FIELDS.map((label) => (
                    <Field.Root key={label}>
                      <Field.Label htmlFor={`drawer-long-${label}`}>{label}</Field.Label>
                      <Input id={`drawer-long-${label}`} />
                    </Field.Root>
                  ))}
                </Field.Group>
              </ScrollArea.Viewport>
                <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
                <ScrollArea.Corner />
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close render={<Button variant="outline" />}>Cancel</Drawer.Close>
                <Button>Save changes</Button>
              </Drawer.Footer>
            </Drawer.Content>
            <Float placement="top-end" inside offset="sm" data-modal="close-button">
              <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
            </Float>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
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
