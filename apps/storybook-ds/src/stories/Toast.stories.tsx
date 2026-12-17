import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';

const SAVE_DURATION_MS = 2000;

type Options = Parameters<ReturnType<typeof Toast.useToastManager>['add']>[0];

function Trigger({ label, options }: { label: string; options: Options }): React.JSX.Element {
  const manager = Toast.useToastManager();
  return <Button variant="outline" onClick={() => manager.add(options)}>{label}</Button>;
}

/** A toast closes itself after `timeout`; the stories keep theirs so the screenshots are stable. */
const meta = {
  title: 'Components/Toast',
  component: Toast.Provider,
  tags: ['autodocs'],
  argTypes: {
    timeout: { control: 'number', description: 'Milliseconds before a toast closes itself; 0 keeps it.' },
    limit: { control: 'number', description: 'How many toasts show at once.' },
    toastManager: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { timeout: 0, limit: 3 },
  parameters: {
    docs: {
      description: {
        component:
          'Brief stacked notifications at the bottom right. Use for the outcome of an action; use `Banner` for a '
          + 'message that stays with the page.',
      },
    },
  },
} satisfies Meta<typeof Toast.Provider>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Presses the buttons named in turn and waits for the last toast to appear. */
async function press(canvasElement: HTMLElement, labels: readonly string[]): Promise<void> {
  const canvas = within(canvasElement);
  for (const label of labels) {
    await userEvent.click(canvas.getByRole('button', { name: label }));
  }
  const body = within(canvasElement.ownerDocument.body);
  await waitFor(() => expect(body.getAllByRole('dialog').length).toBeGreaterThan(0));
}

export const Demo: Story = {
  parameters: {
    screenshot: 'toast',
    docs: { description: { story: 'Each press adds a toast; hover the stack to expand it.' } },
  },
  render: (args) => (
    <Toast.Provider {...args}>
      <Trigger label="Show toast" options={{ title: 'Event created', description: 'Monday at 10:00.' }} />
      <Toast.Toaster />
    </Toast.Provider>
  ),
  play: async ({ canvasElement }) => {
    await press(canvasElement, ['Show toast']);
  },
};

/** One toast of a `type`, added by a button labelled with it. */
function typeStory(type: Toast.Type, story: string): Story {
  return {
    parameters: { screenshot: 'toast', docs: { description: { story } } },
    render: (args) => (
      <Toast.Provider {...args}>
        <Trigger label={type} options={{ type, title: type, description: 'Your changes were handled.' }} />
        <Toast.Toaster />
      </Toast.Provider>
    ),
    play: async ({ canvasElement }) => {
      await press(canvasElement, [type]);
    },
  };
}

export const Info: Story = typeStory('info', 'An `info` toast draws an information icon.');

export const Success: Story = typeStory('success', 'A `success` toast draws a check icon.');

export const Warning: Story = typeStory('warning', 'A `warning` toast draws a triangle icon.');

export const Failure: Story = typeStory('error', 'An `error` toast draws an octagon icon.');

export const Loading: Story = typeStory('loading', 'A `loading` toast draws a spinner.');

export const Stacked: Story = {
  parameters: {
    screenshot: 'toast',
    docs: { description: { story: 'At rest, older toasts peek out behind the newest one and hide their content.' } },
  },
  render: (args) => (
    <Toast.Provider {...args}>
      <Trigger label="Show toast" options={{ title: 'Event created', description: 'Monday at 10:00.' }} />
      <Toast.Toaster />
    </Toast.Provider>
  ),
  play: async ({ canvasElement }) => {
    await press(canvasElement, ['Show toast', 'Show toast', 'Show toast']);
    await userEvent.unhover(within(canvasElement).getByRole('button', { name: 'Show toast' }));
  },
};

function UndoExample(): React.JSX.Element {
  const manager = Toast.useToastManager();
  return (
    <Button
      variant="outline"
      onClick={() => {
        manager.add({
          id: 'archive',
          title: 'Conversation archived',
          description: 'A long description wraps onto a second line while the close button keeps its size.',
          data: { action: <Button onClick={() => { manager.close('archive'); }} variant="outline">Undo</Button> },
        });
      }}
    >
      Archive
    </Button>
  );
}

export const Action: Story = {
  parameters: {
    screenshot: 'toast',
    docs: { description: { story: '`data.action` puts a button of your own under the text.' } },
  },
  render: (args) => (
    <Toast.Provider {...args}>
      <UndoExample />
      <Toast.Toaster />
    </Toast.Provider>
  ),
  play: async ({ canvasElement }) => {
    await press(canvasElement, ['Archive']);
  },
};

function PromiseExample(): React.JSX.Element {
  const manager = Toast.useToastManager();
  return (
    <Button
      variant="outline"
      onClick={() => {
        void manager.promise(new Promise<void>((resolve) => { setTimeout(resolve, SAVE_DURATION_MS); }), {
          loading: 'Saving…',
          success: 'Saved',
          error: 'Could not save',
        });
      }}
    >
      Save
    </Button>
  );
}

export const PromiseStates: Story = {
  parameters: {
    screenshot: 'toast',
    docs: { description: { story: '`promise` moves one toast from loading to success or error.' } },
  },
  render: (args) => (
    <Toast.Provider {...args}>
      <PromiseExample />
      <Toast.Toaster />
    </Toast.Provider>
  ),
  play: async ({ canvasElement }) => {
    await press(canvasElement, ['Save']);
    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByText('Saving…')).toBeVisible();
    await waitFor(() => expect(body.getByText('Saved')).toBeVisible(), { timeout: SAVE_DURATION_MS + SAVE_DURATION_MS });
  },
};

export const OverDialog: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'toast',
    docs: { description: { story: 'Pressing a toast leaves an open dialog open. The check runs only under Vitest.' } },
  },
  render: (args) => (
    <Toast.Provider {...args}>
      <Dialog.Root>
        <Dialog.Trigger>Open dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Content>
              <Dialog.Title>Settings</Dialog.Title>
              <Trigger label="Notify" options={{ title: 'Saved' }} />
            </Dialog.Content>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <Toast.Toaster />
    </Toast.Provider>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    // Wait for the dialog to finish opening, so a failure below means the toast press closed it.
    const dialog = await openDialog(canvasElement, 'Open dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Notify' }));
    await userEvent.click(await body.findByText('Saved'));
    await expect(dialog).not.toHaveAttribute('data-closed');
    await expect(dialog).toBeVisible();
  },
};
