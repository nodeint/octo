import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertDialog } from '@workspace/ds/alert-dialog';
import { Button } from '@workspace/ds/button';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';

const WIDTHS = ['md', 'sm'] as const;

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog.Content,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'inline-radio', options: WIDTHS, description: 'The width of the dialog. Default `md`.' },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A modal that interrupts the flow to ask for a decision, and does not close on an outside press. '
          + 'It is a `Panel` over a scrim, so its header, footer and media are the `Panel` parts. '
          + 'The story canvas shows only the trigger; the dialog opens in a portal.',
      },
    },
  },
} satisfies Meta<typeof AlertDialog.Content>;

export default meta;

type Story = StoryObj<typeof meta>;

const openConfirm: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Show dialog', 'alertdialog');
};

/** The dialog assembled from its parts: a portal holding the backdrop and the popup with its content. */
type ShellProps = AlertDialog.Popup.Props & { width?: AlertDialog.Width };

function Shell({ width, children, ...props }: ShellProps): React.JSX.Element {
  return (
    <AlertDialog.Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Popup {...props}>
        <AlertDialog.Content width={width}>{children}</AlertDialog.Content>
      </AlertDialog.Popup>
    </AlertDialog.Portal>
  );
}

function Confirm({ width, media }: { width?: 'md' | 'sm'; media?: string }): React.JSX.Element {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button variant="outline">Show dialog</Button>} />
      <Shell width={width}>
        <AlertDialog.Header>
          {media === undefined ? null : <AlertDialog.HeaderMedia size="lg">{media}</AlertDialog.HeaderMedia>}
          <AlertDialog.HeaderContent>
            <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
            <AlertDialog.Description>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </AlertDialog.Description>
          </AlertDialog.HeaderContent>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action>Continue</AlertDialog.Action>
        </AlertDialog.Footer>
      </Shell>
    </AlertDialog.Root>
  );
}

export const Demo: Story = {
  args: { width: 'md' },
  parameters: { docs: { description: { story: 'A confirmation with a cancel and a confirm action. Use the control to change its width.' } } },
  render: (args) => <Confirm width={args.width} />,
};

export const SizeMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The default `md` width, opened.' } },
  },
  render: () => <Confirm width="md" />,
  play: openConfirm,
};

export const SizeSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `sm` width, for a short question, opened.' } },
  },
  render: () => <Confirm width="sm" />,
  play: openConfirm,
};

export const WithMediaMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A header media beside the title and description at `md`, opened.' } },
  },
  render: () => <Confirm width="md" media="!" />,
  play: openConfirm,
};

export const WithMediaSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A header media beside the title and description at `sm`, opened.' } },
  },
  render: () => <Confirm width="sm" media="!" />,
  play: openConfirm,
};

export const Destructive: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A destructive confirm action. The cancel action keeps the outline paint.' } },
  },
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'Delete chat', 'alertdialog');
  },
  render: () => (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button variant="destructive">Delete chat</Button>} />
      <Shell width="sm">
        <AlertDialog.Header>
          <AlertDialog.HeaderContent>
            <AlertDialog.Title>Delete chat?</AlertDialog.Title>
            <AlertDialog.Description>
              This will permanently delete this chat conversation. View <LinkButton href="#">Settings</LinkButton> to delete any
              memories saved during this chat.
            </AlertDialog.Description>
          </AlertDialog.HeaderContent>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action variant="destructive">Delete</AlertDialog.Action>
        </AlertDialog.Footer>
      </Shell>
    </AlertDialog.Root>
  ),
};

export const Rtl: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A right-to-left dialog: the media, text and footer actions mirror.' } },
  },
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'إظهار الحوار', 'alertdialog');
  },
  render: () => (
    <Stack dir="rtl">
      <AlertDialog.Root>
        <AlertDialog.Trigger render={<Button variant="outline">إظهار الحوار</Button>} />
        <Shell dir="rtl">
          <AlertDialog.Header>
            <AlertDialog.HeaderMedia size="lg">!</AlertDialog.HeaderMedia>
            <AlertDialog.HeaderContent>
              <AlertDialog.Title>هل أنت متأكد تمامًا؟</AlertDialog.Title>
              <AlertDialog.Description>
                لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا من خوادمنا.
              </AlertDialog.Description>
            </AlertDialog.HeaderContent>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel>إلغاء</AlertDialog.Cancel>
            <AlertDialog.Action>متابعة</AlertDialog.Action>
          </AlertDialog.Footer>
        </Shell>
      </AlertDialog.Root>
    </Stack>
  ),
};

export const CancelClosesDialog: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger opens the dialog, and the cancel action closes it.' } } },
  render: () => <Confirm />,
  play: async ({ canvasElement, canvas }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Show dialog' }));
    const dialog = await body.findByRole('alertdialog');
    // The dialog fades in and out, so it is visible only once its animation has run.
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(body.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(body.queryByRole('alertdialog')).toBeNull());
  },
};
