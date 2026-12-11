import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Dialog, DialogBody, DialogClose, DialogCloseButton, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogHeaderContent, DialogHeaderMedia, DialogTitle, DialogTrigger } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';

const SIZES = ['sm', 'md', 'lg', 'xl', 'full'] as const;
/** The least gap, in px, between a dialog scrolled to the end and the screen edge. */
const MIN_EDGE_GAP = 8;
const SCROLLS = ['none', 'inside', 'outside'] as const;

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

const openProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Open dialog');
};

function Profile({ size, showCloseButton = true, scroll }: {
  size?: (typeof SIZES)[number];
  showCloseButton?: boolean;
  scroll?: (typeof SCROLLS)[number];
}): React.JSX.Element {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
      <DialogContent size={size} scroll={scroll}>
        <DialogHeader>
          <DialogHeaderContent>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
          </DialogHeaderContent>
        </DialogHeader>
        <DialogBody>
          <Field.Group>
            <Field.Root>
              <Field.Label htmlFor="profile-name">Name</Field.Label>
              <Input id="profile-name" defaultValue="Pedro Duarte" />
            </Field.Root>
            <Field.Root>
              <Field.Label htmlFor="profile-username">Username</Field.Label>
              <Input id="profile-username" defaultValue="@peduarte" />
            </Field.Root>
          </Field.Group>
        </DialogBody>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Button>Save changes</Button>
        </DialogFooter>
        {showCloseButton ? <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float> : null}
      </DialogContent>
    </Dialog>
  );
}

export const Demo: Story = {
  args: { size: 'md', scroll: 'none' },
  parameters: { docs: { description: { story: 'A form dialog with a header, body and footer. Use the controls to change it.' } } },
  render: (args) => <Profile size={args.size} scroll={args.scroll} />,
};

export const SizeSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `sm` width, opened.' } },
  },
  render: () => <Profile size="sm" />,
  play: openProfile,
};

export const SizeMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The default `md` width, opened.' } },
  },
  render: () => <Profile size="md" />,
  play: openProfile,
};

export const SizeLg: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `lg` width, opened.' } },
  },
  render: () => <Profile size="lg" />,
  play: openProfile,
};

export const SizeXl: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `xl` width, opened.' } },
  },
  render: () => <Profile size="xl" />,
  play: openProfile,
};

export const SizeFull: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `full` width, which covers the screen, opened.' } },
  },
  render: () => <Profile size="full" />,
  play: openProfile,
};

export const CloseButtonShown: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The corner close action, shown.' } },
  },
  render: () => <Profile showCloseButton />,
  play: openProfile,
};

export const CloseButtonHidden: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The corner close action, hidden.' } },
  },
  render: () => <Profile showCloseButton={false} />,
  play: openProfile,
};

function Share({ layout }: { layout: 'end' | 'stack' }): React.JSX.Element {
  const footerProps: React.ComponentProps<typeof DialogFooter> =
    layout === 'stack' ? { direction: 'column' } : { justify: 'flex-end' };
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
      <DialogContent size="sm">
        <DialogHeader>
          <DialogHeaderMedia size="lg">!</DialogHeaderMedia>
          <DialogHeaderContent>
            <DialogTitle>Share link</DialogTitle>
            <DialogDescription>Anyone who has this link will be able to view this.</DialogDescription>
          </DialogHeaderContent>
        </DialogHeader>
        <DialogFooter {...footerProps}>
          <DialogClose>Cancel</DialogClose>
          <Button>Copy link</Button>
        </DialogFooter>
        <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
      </DialogContent>
    </Dialog>
  );
}

export const FooterLayoutEnd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: '`end` right-aligns the actions in a row.' } },
  },
  render: () => <Share layout="end" />,
  play: openProfile,
};

export const FooterLayoutStack: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: '`stack` keeps the actions in a column.' } },
  },
  render: () => <Share layout="stack" />,
  play: openProfile,
};

function LongDialog({ scroll, size }: { scroll?: 'inside' | 'outside'; size?: (typeof SIZES)[number] }): React.JSX.Element {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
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
        <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
      </DialogContent>
    </Dialog>
  );
}

export const ScrollInside: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: '`scroll="inside"` fixes the height and scrolls the body, so the footer stays in view.' } },
  },
  render: () => <LongDialog scroll="inside" />,
  play: openProfile,
};

export const Rtl: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A right-to-left dialog: the text, close action and footer actions mirror.' } },
  },
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'فتح الحوار');
  },
  render: () => (
    <Stack dir="rtl">
      <Dialog>
        <DialogTrigger render={<Button variant="outline">فتح الحوار</Button>} />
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
            <Button>حفظ التغييرات</Button>
          </DialogFooter>
          <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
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
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'With `scroll="outside"` the viewport scrolls and the dialog keeps its full height.' } } },
  render: () => <LongDialog scroll="outside" />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    const viewport = dialog.closest<HTMLElement>('[data-modal="viewport"]');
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
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A full-screen dialog fills the screen and keeps its footer in view while the body scrolls.' } } },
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
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A full-screen dialog with outside scroll grows with its content, and the viewport scrolls to its end.' } } },
  render: () => <LongDialog size="full" scroll="outside" />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    const viewport = dialog.closest<HTMLElement>('[data-modal="viewport"]');
    if (viewport === null) throw new Error('The dialog is not inside a viewport.');
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight);
  },
};
