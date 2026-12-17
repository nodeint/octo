import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Panel } from '@workspace/ds/panel';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';

const WIDTHS = ['sm', 'md', 'lg', 'xl', 'full'] as const;
/** The least gap, in px, between a dialog scrolled to the end and the screen edge. */
const MIN_EDGE_GAP = 8;
const SCROLLS = ['none', 'inside', 'outside'] as const;

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et '
  + 'dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea '
  + 'commodo consequat.';
const PARAGRAPHS = Array.from({ length: 40 }, (_, index) => ({ id: index, text: LOREM }));

/** What the controls set: the width of the content and the scroll of the popup around it. */
type DialogArgs = Dialog.Content.Props & Pick<Dialog.Popup.Props, 'scroll'>;

const meta = {
  title: 'Components/Dialog',
  component: Dialog.Content,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'inline-radio', options: WIDTHS, description: 'The width of the dialog. Default `md`.' },
    scroll: {
      control: 'inline-radio',
      options: SCROLLS,
      description: 'Where a tall dialog scrolls: `inside` scrolls `Panel.ScrollArea`, `outside` scrolls the viewport. Default `none`.',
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
} satisfies Meta<DialogArgs>;

export default meta;

type Story = StoryObj<DialogArgs>;

const openProfile: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Open dialog');
};

/**
 * The dialog assembled from its parts: a portal holding the backdrop and the popup with its content. The popup sits
 * in a viewport when the dialog scrolls outside.
 */
type ShellProps = Dialog.Popup.Props & { width?: Dialog.Width };

function Shell({ width, scroll, children, ...props }: ShellProps): React.JSX.Element {
  const popup = (
    <Dialog.Popup scroll={scroll} {...props}>
      <Dialog.Content width={width}>{children}</Dialog.Content>
    </Dialog.Popup>
  );
  return (
    <Dialog.Portal>
      <Dialog.Backdrop />
      {scroll === 'outside' ? <Dialog.Viewport>{popup}</Dialog.Viewport> : popup}
    </Dialog.Portal>
  );
}

/** A `full` dialog reads `scroll="none"` as `inside`. */
function scrollsInside(
  width: (typeof WIDTHS)[number] | undefined,
  scroll: (typeof SCROLLS)[number] | undefined,
): boolean {
  return scroll === 'inside' || (width === 'full' && (scroll === undefined || scroll === 'none'));
}

/** The content between header and footer: a `Panel.ScrollArea` when the dialog scrolls inside, else a `Dialog.Body`. */
function Body({ scrolls, children }: { scrolls: boolean; children: React.ReactNode }): React.JSX.Element {
  if (!scrolls) return <Dialog.Body>{children}</Dialog.Body>;
  return (
    <Panel.ScrollArea>{children}</Panel.ScrollArea>
  );
}

function Profile({ width, showCloseButton = true, scroll }: {
  width?: (typeof WIDTHS)[number];
  showCloseButton?: boolean;
  scroll?: (typeof SCROLLS)[number];
}): React.JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline">Open dialog</Button>} />
      <Shell width={width} scroll={scroll}>
        <Dialog.Header>
          <Dialog.HeaderContent>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
              Make changes to your profile here. Click save when you&apos;re done.
            </Dialog.Description>
          </Dialog.HeaderContent>
        </Dialog.Header>
        <Body scrolls={scrollsInside(width, scroll)}>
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
        </Body>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button>Save changes</Button>
        </Dialog.Footer>
        {showCloseButton ? <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float> : null}
      </Shell>
    </Dialog.Root>
  );
}

export const Demo: Story = {
  args: { width: 'md', scroll: 'none' },
  parameters: { docs: { description: { story: 'A form dialog with a header, body and footer. Use the controls to change it.' } } },
  render: (args) => <Profile width={args.width} scroll={args.scroll} />,
};

export const SizeSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `sm` width, opened.' } },
  },
  render: () => <Profile width="sm" />,
  play: openProfile,
};

export const SizeMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The default `md` width, opened.' } },
  },
  render: () => <Profile width="md" />,
  play: openProfile,
};

export const SizeLg: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `lg` width, opened.' } },
  },
  render: () => <Profile width="lg" />,
  play: openProfile,
};

export const SizeXl: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `xl` width, opened.' } },
  },
  render: () => <Profile width="xl" />,
  play: openProfile,
};

export const SizeFull: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `full` width, which covers the screen, opened.' } },
  },
  render: () => <Profile width="full" />,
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
  const footerProps: React.ComponentProps<typeof Dialog.Footer> =
    layout === 'stack' ? { direction: 'column' } : { justify: 'flex-end' };
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline">Open dialog</Button>} />
      <Shell width="sm">
        <Dialog.Header>
          <Dialog.HeaderMedia size="lg">!</Dialog.HeaderMedia>
          <Dialog.HeaderContent>
            <Dialog.Title>Share link</Dialog.Title>
            <Dialog.Description>Anyone who has this link will be able to view this.</Dialog.Description>
          </Dialog.HeaderContent>
        </Dialog.Header>
        <Dialog.Footer {...footerProps}>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button>Copy link</Button>
        </Dialog.Footer>
        <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float>
      </Shell>
    </Dialog.Root>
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

function LongDialog({ scroll, width, popupRef }: {
  scroll?: 'inside' | 'outside';
  width?: (typeof WIDTHS)[number];
  popupRef?: React.Ref<HTMLDivElement>;
}): React.JSX.Element {
  const paragraphs = PARAGRAPHS.map((paragraph) => <p key={paragraph.id}>{paragraph.text}</p>);
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline">Open dialog</Button>} />
      <Shell ref={popupRef} scroll={scroll} width={width}>
        <Dialog.Header>
          <Dialog.HeaderContent>
            <Dialog.Title>Terms of service</Dialog.Title>
            <Dialog.Description>The footer stays visible while the content scrolls.</Dialog.Description>
          </Dialog.HeaderContent>
        </Dialog.Header>
        <Body scrolls={scrollsInside(width, scroll)}>{paragraphs}</Body>
        <Dialog.Footer>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Footer>
        <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float>
      </Shell>
    </Dialog.Root>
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
      <Dialog.Root>
        <Dialog.Trigger render={<Button variant="outline">فتح الحوار</Button>} />
        <Shell width="sm" dir="rtl">
          <Dialog.Header>
            <Dialog.HeaderContent>
              <Dialog.Title>تعديل الملف الشخصي</Dialog.Title>
              <Dialog.Description>قم بإجراء تغييرات على ملفك الشخصي هنا. انقر على حفظ عند الانتهاء.</Dialog.Description>
            </Dialog.HeaderContent>
          </Dialog.Header>
          <Dialog.Body>
            <Input aria-label="الاسم" defaultValue="بيدرو دوارتي" />
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close>إلغاء</Dialog.Close>
            <Button>حفظ التغييرات</Button>
          </Dialog.Footer>
          <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float>
        </Shell>
      </Dialog.Root>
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

const callerPopupRef = React.createRef<HTMLDivElement>();

export const OutsideScrollsViewport: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'With `scroll="outside"` the viewport scrolls and the dialog keeps its full height.' } } },
  render: () => <LongDialog scroll="outside" popupRef={callerPopupRef} />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }));
    const dialog = await body.findByRole('dialog');
    await waitFor(() => expect(dialog).toBeVisible());
    const viewport = dialog.closest<HTMLElement>('[data-modal="viewport"]');
    if (viewport === null) throw new Error('The dialog is not inside a viewport.');
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight);
    // A caller's `ref` must not take away the initial focus on the popup, which keeps the viewport at the top.
    await expect(callerPopupRef.current).toBe(dialog);
    await waitFor(() => expect(dialog).toHaveFocus());
    await expect(viewport.scrollTop).toBe(0);
    viewport.scrollTop = viewport.scrollHeight;
    // The gap is a margin of the surface inside the popup, so measure the surface, not the popup.
    const surface = dialog.querySelector<HTMLElement>('[data-modal="content"]');
    if (surface === null) throw new Error('The dialog has no surface.');
    const gap = viewport.getBoundingClientRect().bottom - surface.getBoundingClientRect().bottom;
    await expect(gap).toBeGreaterThanOrEqual(MIN_EDGE_GAP);
  },
};

export const FullScreenCoversScreen: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A full-screen dialog fills the screen and keeps its footer in view while the body scrolls.' } } },
  render: () => <LongDialog width="full" />,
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
  render: () => <LongDialog width="full" scroll="outside" />,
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

const followedPopupRef = React.createRef<HTMLDivElement>();

/** A dialog whose popup element is replaced by another while it is open. */
function ReplaceablePopup(): React.JSX.Element {
  const [replaced, setReplaced] = React.useState(false);
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup
          ref={followedPopupRef}
          render={replaced ? <section /> : <div />}
        >
          <Dialog.Content>
          <Dialog.Header>
            <Dialog.HeaderContent>
              <Dialog.Title>Edit profile</Dialog.Title>
            </Dialog.HeaderContent>
          </Dialog.Header>
          <Dialog.Body>
            <Button variant="outline" onClick={() => setReplaced(true)}>Replace element</Button>
          </Dialog.Body>
          </Dialog.Content>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const CallerRefFollowsRender: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'A caller `ref` holds the current popup element after `render` replaces it.' } },
  },
  render: () => <ReplaceablePopup />,
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    const first = await body.findByRole('dialog');
    await waitFor(() => expect(followedPopupRef.current).toBe(first));
    await userEvent.click(body.getByRole('button', { name: 'Replace element' }));
    await waitFor(() => expect(body.getByRole('dialog').tagName).toBe('SECTION'));
    await expect(followedPopupRef.current).toBe(body.getByRole('dialog'));
  },
};
