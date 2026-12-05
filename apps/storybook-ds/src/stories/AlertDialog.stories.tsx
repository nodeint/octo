import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogHeaderContent, AlertDialogHeaderMedia, AlertDialogTitle, AlertDialogTrigger } from '@workspace/ds/alert-dialog';
import { Button } from '@workspace/ds/button';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';

const SIZES = ['md', 'sm'] as const;

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialogContent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The width of the dialog. Default `md`.' },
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
} satisfies Meta<typeof AlertDialogContent>;

export default meta;

type Story = StoryObj<typeof meta>;

const openConfirm: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await openDialog(canvasElement, 'Show dialog', 'alertdialog');
};

function Confirm({ size, media }: { size?: 'md' | 'sm'; media?: string }): React.JSX.Element {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline">Show dialog</Button>} />
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          {media === undefined ? null : <AlertDialogHeaderMedia size="lg">{media}</AlertDialogHeaderMedia>}
          <AlertDialogHeaderContent>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </AlertDialogDescription>
          </AlertDialogHeaderContent>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const Demo: Story = {
  args: { size: 'md' },
  parameters: { docs: { description: { story: 'A confirmation with a cancel and a confirm action. Use the control to change its width.' } } },
  render: (args) => <Confirm size={args.size} />,
};

export const SizeMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The default `md` width, opened.' } },
  },
  render: () => <Confirm size="md" />,
  play: openConfirm,
};

export const SizeSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'The `sm` width, for a short question, opened.' } },
  },
  render: () => <Confirm size="sm" />,
  play: openConfirm,
};

export const WithMediaMd: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A header media beside the title and description at `md`, opened.' } },
  },
  render: () => <Confirm size="md" media="!" />,
  play: openConfirm,
};

export const WithMediaSm: Story = {
  parameters: {
    screenshot: 'dialog',
    docs: { description: { story: 'A header media beside the title and description at `sm`, opened.' } },
  },
  render: () => <Confirm size="sm" media="!" />,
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
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive">Delete chat</Button>} />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogHeaderContent>
            <AlertDialogTitle>Delete chat?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this chat conversation. View <LinkButton href="#">Settings</LinkButton> to delete any
              memories saved during this chat.
            </AlertDialogDescription>
          </AlertDialogHeaderContent>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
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
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline">إظهار الحوار</Button>} />
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogHeaderMedia size="lg">!</AlertDialogHeaderMedia>
            <AlertDialogHeaderContent>
              <AlertDialogTitle>هل أنت متأكد تمامًا؟</AlertDialogTitle>
              <AlertDialogDescription>
                لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا من خوادمنا.
              </AlertDialogDescription>
            </AlertDialogHeaderContent>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction>متابعة</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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
