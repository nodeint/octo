import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Action,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderContent,
  DialogHeaderMedia,
  DialogTitle,
  DialogTrigger,
  Input,
  Stack,
  Text,
} from '@workspace/ds/components';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Captioned } from '../support/matrix';

const SIZES = ['sm', 'md', 'lg', 'xl', 'full'] as const;
/** The least gap, in px, between a dialog scrolled to the end and the screen edge. */
const MIN_EDGE_GAP = 8;
const SCROLLS = ['none', 'inside', 'outside'] as const;
const LAYOUTS = ['end', 'stack'] as const;

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et '
  + 'dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea '
  + 'commodo consequat.';
const PARAGRAPHS = Array.from({ length: 40 }, (_, index) => ({ id: index, text: LOREM }));

const meta = {
  title: 'Components/Dialog',
  component: DialogContent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The width of the dialog. Default `md`.' },
    showCloseButton: { control: 'boolean', description: 'Draws a close action in the corner. Default `true`.' },
    scroll: {
      control: 'inline-radio',
      options: SCROLLS,
      description: 'Where a tall dialog scrolls: `inside` scrolls `DialogBody`, `outside` scrolls the viewport. Default `none`.',
    },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A modal that holds content or a form and closes on an outside press or Escape. '
          + 'It is a `Panel` over a scrim, so its header, body and footer are the `Panel` parts. '
          + 'Use `AlertDialog` to interrupt the flow for a decision. '
          + 'The story canvas shows only the trigger; the dialog opens in a portal.',
      },
    },
  },
} satisfies Meta<typeof DialogContent>;

export default meta;

type Story = StoryObj<typeof meta>;

function Profile({ size, showCloseButton, scroll }: {
  size?: (typeof SIZES)[number];
  showCloseButton?: boolean;
  scroll?: (typeof SCROLLS)[number];
}): React.JSX.Element {
  return (
    <Dialog>
      <DialogTrigger render={<Action variant="outline">Open dialog</Action>} />
      <DialogContent size={size} showCloseButton={showCloseButton} scroll={scroll}>
        <DialogHeader>
          <DialogHeaderContent>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
          </DialogHeaderContent>
        </DialogHeader>
        <DialogBody>
          <Stack gap="sm">
            <Text>Name</Text>
            <Input aria-label="Name" defaultValue="Pedro Duarte" />
            <Text>Username</Text>
            <Input aria-label="Username" defaultValue="@peduarte" />
          </Stack>
        </DialogBody>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Action>Save changes</Action>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Demo: Story = {
  args: { size: 'md', showCloseButton: true, scroll: 'none' },
  parameters: { docs: { description: { story: 'A form dialog with a header, body and footer. Use the controls to change it.' } } },
  render: (args) => <Profile size={args.size} showCloseButton={args.showCloseButton} scroll={args.scroll} />,
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every width, narrowest first.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {SIZES.map((size) => (
        <Captioned key={size} caption={`size="${size}"`}>
          <Profile size={size} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const CloseButton: Story = {
  parameters: { docs: { description: { story: 'The corner close action, shown and hidden.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {[true, false].map((show) => (
        <Captioned key={String(show)} caption={`showCloseButton={${show}}`}>
          <Profile showCloseButton={show} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const FooterLayouts: Story = {
  parameters: { docs: { description: { story: '`end` right-aligns the actions in a row; `stack` keeps a column.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {LAYOUTS.map((layout) => (
        <Captioned key={layout} caption={`layout="${layout}"`}>
          <Dialog>
            <DialogTrigger render={<Action variant="outline">Open dialog</Action>} />
            <DialogContent size="sm">
              <DialogHeader>
                <DialogHeaderMedia size="lg">!</DialogHeaderMedia>
                <DialogHeaderContent>
                  <DialogTitle>Share link</DialogTitle>
                  <DialogDescription>Anyone who has this link will be able to view this.</DialogDescription>
                </DialogHeaderContent>
              </DialogHeader>
              <DialogFooter layout={layout}>
                <DialogClose>Cancel</DialogClose>
                <Action>Copy link</Action>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Captioned>
      ))}
    </Stack>
  ),
};

function LongDialog({ scroll, size }: { scroll?: 'inside' | 'outside'; size?: (typeof SIZES)[number] }): React.JSX.Element {
  return (
    <Dialog>
      <DialogTrigger render={<Action variant="outline">Open dialog</Action>} />
      <DialogContent scroll={scroll} size={size}>
        <DialogHeader>
          <DialogHeaderContent>
            <DialogTitle>Terms of service</DialogTitle>
            <DialogDescription>The footer stays visible while the content scrolls.</DialogDescription>
          </DialogHeaderContent>
        </DialogHeader>
        <DialogBody>
          {PARAGRAPHS.map((paragraph) => <p key={paragraph.id}>{paragraph.text}</p>)}
        </DialogBody>
        <DialogFooter>
          <DialogClose>Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Scrolls: Story = {
  parameters: { docs: { description: { story: '`inside` fixes the height and scrolls the body; `outside` grows the dialog and scrolls the viewport.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {(['inside', 'outside'] as const).map((scroll) => (
        <Captioned key={scroll} caption={`scroll="${scroll}"`}>
          <LongDialog scroll={scroll} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const FullScreen: Story = {
  parameters: {
    docs: {
      description: {
        story: '`size="full"` covers the whole screen. Its scroll is `inside` unless set, and `outside` scrolls the whole dialog.',
      },
    },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {([undefined, 'outside'] as const).map((scroll) => (
        <Captioned key={scroll ?? 'default'} caption={scroll === undefined ? 'size="full"' : `size="full" scroll="${scroll}"`}>
          <LongDialog size="full" scroll={scroll} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'A right-to-left dialog: the text, close action and footer actions mirror.' } } },
  render: () => (
    <Stack dir="rtl">
      <Dialog>
        <DialogTrigger render={<Action variant="outline">فتح الحوار</Action>} />
        <DialogContent size="sm" dir="rtl">
          <DialogHeader>
            <DialogHeaderContent>
              <DialogTitle>تعديل الملف الشخصي</DialogTitle>
              <DialogDescription>قم بإجراء تغييرات على ملفك الشخصي هنا. انقر على حفظ عند الانتهاء.</DialogDescription>
            </DialogHeaderContent>
          </DialogHeader>
          <DialogBody>
            <Input aria-label="الاسم" defaultValue="بيدرو دوارتي" />
          </DialogBody>
          <DialogFooter>
            <DialogClose>إلغاء</DialogClose>
            <Action>حفظ التغييرات</Action>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Stack>
  ),
};

export const CloseClosesDialog: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger opens the dialog, and the close action closes it.' } } },
  render: () => <Profile />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(body.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
  },
};

export const OutsideScrollsViewport: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'With `scroll="outside"` the viewport scrolls and the dialog keeps its full height.' } } },
  render: () => <LongDialog scroll="outside" />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    const viewport = dialog.closest<HTMLElement>('[data-slot="dialog-viewport"]');
    if (viewport === null) throw new Error('The dialog is not inside a viewport.');
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight);
    await expect(viewport.scrollTop).toBe(0);
    viewport.scrollTop = viewport.scrollHeight;
    const gap = viewport.getBoundingClientRect().bottom - dialog.getBoundingClientRect().bottom;
    await expect(gap).toBeGreaterThanOrEqual(MIN_EDGE_GAP);
  },
};

export const FullScreenCoversScreen: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A full-screen dialog fills the screen and keeps its footer in view while the body scrolls.' } } },
  render: () => <LongDialog size="full" />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    // offset sizes ignore the zoom-in scale, which is still running when the dialog first shows
    const { clientWidth, clientHeight } = canvasElement.ownerDocument.documentElement;
    await expect(dialog.offsetWidth).toBe(clientWidth);
    await expect(dialog.offsetHeight).toBe(clientHeight);
    const footerAction = body.getAllByRole('button', { name: 'Close' }).at(-1);
    if (footerAction === undefined) throw new Error('The dialog has no footer action.');
    await expect(footerAction.getBoundingClientRect().bottom).toBeLessThanOrEqual(clientHeight);
  },
};

export const FullScreenOutsideScrolls: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A full-screen dialog with outside scroll grows with its content, and the viewport scrolls to its end.' } } },
  render: () => <LongDialog size="full" scroll="outside" />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    const viewport = dialog.closest<HTMLElement>('[data-slot="dialog-viewport"]');
    if (viewport === null) throw new Error('The dialog is not inside a viewport.');
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight);
  },
};
