import type { Meta, StoryObj } from '@storybook/react-vite';
import { Attachment } from '@workspace/ds/attachment';
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { expect } from 'storybook/test';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/attachment:
 * - Images are inline SVG data URIs instead of remote photos, so the build has no network dependency.
 * - Icons come from the `@workspace/ds` catalog: `code-2` for a code file, `history` for a clock,
 *   `triangle-alert` for a warning file, `file-spreadsheet` for a table.
 * - There is no `size`: an attachment is one `Item` row. Size the mark with `Attachment.Media`.
 */

const STATES = ['idle', 'uploading', 'processing', 'error', 'done'] as const satisfies readonly Attachment.State[];

function swatch(from: string, to: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="450" height="300" viewBox="0 0 450 300">' +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/>` +
    `<stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="450" height="300" fill="url(#g)"/></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const UPLOADING_INDEX = 1;

const IMAGES = [
  { name: 'workspace.png', meta: 'PNG · 820 KB', src: swatch('#6366f1', '#22d3ee'), alt: 'Workspace' },
  { name: 'desk-reference.jpg', meta: 'JPG · 1.1 MB', src: swatch('#f97316', '#facc15'), alt: 'Desk' },
] as const;

const meta = {
  title: 'Components/Attachment',
  component: Attachment.Root,
  tags: ['autodocs'],
  argTypes: {
    state: { control: 'select', options: STATES },
  },
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Attachment.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Stack gap="lg">
      <Attachment.Group>
        {IMAGES.map((image) => (
          <Attachment.Root key={image.name} width="xs">
            <Attachment.Preview bleed>
              <Attachment.PreviewMedia ratio="4:3">
                <img src={image.src} alt={image.alt} />
              </Attachment.PreviewMedia>
            </Attachment.Preview>
            <Attachment.Content>
              <Attachment.Title>{image.name}</Attachment.Title>
              <Attachment.Description>{image.meta}</Attachment.Description>
            </Attachment.Content>
          </Attachment.Root>
        ))}
      </Attachment.Group>
      <Attachment.Group>
        <Attachment.Root state="uploading">
          <Attachment.Media>
            <Spinner />
          </Attachment.Media>
          <Attachment.Content>
            <Attachment.Title>sales-dashboard.pdf</Attachment.Title>
            <Attachment.Description>Uploading · 64%</Attachment.Description>
          </Attachment.Content>
          <Attachment.Actions>
            <Attachment.Action aria-label="Cancel upload">
              <Icon name="x" />
            </Attachment.Action>
          </Attachment.Actions>
        </Attachment.Root>
        <Attachment.Root>
          <Attachment.Media>
            <Icon name="code-2" />
          </Attachment.Media>
          <Attachment.Content>
            <Attachment.Title>message-renderer.tsx</Attachment.Title>
            <Attachment.Description>TypeScript · 12 KB</Attachment.Description>
          </Attachment.Content>
          <Attachment.Actions>
            <Attachment.Action aria-label="Remove message-renderer.tsx">
              <Icon name="x" />
            </Attachment.Action>
          </Attachment.Actions>
        </Attachment.Root>
      </Attachment.Group>
    </Stack>
  ),
};

export const Image: Story = {
  // The trigger's cover must not sit over the preview action.
  play: async ({ canvas, canvasElement }) => {
    const HALF = 2;
    const control = await canvas.findByRole('button', { name: 'Remove workspace.png' });
    const { left, top, width, height } = control.getBoundingClientRect();
    const hit = canvasElement.ownerDocument.elementFromPoint(left + width / HALF, top + height / HALF);
    await expect(control.contains(hit)).toBe(true);
  },
  render: () => (
    <Attachment.Group>
      {IMAGES.map((image, index) => (
        <Attachment.Root key={image.name} width="xs" state={index === UPLOADING_INDEX ? 'uploading' : undefined}>
          <Attachment.Preview bleed={index === 0}>
            <Attachment.PreviewMedia ratio="4:3">
              <img src={image.src} alt={image.alt} />
            </Attachment.PreviewMedia>
            <Attachment.PreviewSpinner />
            <Attachment.PreviewAction aria-label={`Remove ${image.name}`}>
              <Icon name="x" />
            </Attachment.PreviewAction>
          </Attachment.Preview>
          <Attachment.Content>
            <Attachment.Title>
              <Attachment.Trigger render={<a href={image.src} target="_blank" rel="noreferrer" />}>
                {image.name}
              </Attachment.Trigger>
            </Attachment.Title>
            <Attachment.Description>{image.meta}</Attachment.Description>
          </Attachment.Content>
        </Attachment.Root>
      ))}
    </Attachment.Group>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap="md">
      <Attachment.Root state="idle">
        <Attachment.Media>
          <Icon name="history" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>selected-file.pdf</Attachment.Title>
          <Attachment.Description>Ready to upload</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Remove selected-file.pdf">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
      <Attachment.Root state="uploading">
        <Attachment.Media>
          <Spinner />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>design-system.zip</Attachment.Title>
          <Attachment.Description>Uploading · 64%</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Cancel upload">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
      <Attachment.Root state="processing">
        <Attachment.Media>
          <Icon name="file-text" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>market-research.pdf</Attachment.Title>
          <Attachment.Description>Processing document</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Remove market-research.pdf">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
      <Attachment.Root state="error">
        <Attachment.Media>
          <Icon name="triangle-alert" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>financial-model.xlsx</Attachment.Title>
          <Attachment.Description>Upload failed. Try again.</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Retry upload">
            <Icon name="refresh-cw" />
          </Attachment.Action>
          <Attachment.Action aria-label="Remove financial-model.xlsx">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
      <Attachment.Root state="done">
        <Attachment.Media>
          <Icon name="check" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>uploaded-report.pdf</Attachment.Title>
          <Attachment.Description>Uploaded · 1.8 MB</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Remove uploaded-report.pdf">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
    </Stack>
  ),
};

const GROUP_ITEMS = [
  { name: 'briefing-notes.pdf', meta: 'PDF · 1.4 MB', icon: 'file-text' },
  { name: 'workspace.png', meta: 'PNG · 820 KB', src: IMAGES[0].src },
  { name: 'customers.csv', meta: 'CSV · 18 KB', icon: 'file-spreadsheet' },
  { name: 'renderer.tsx', meta: 'TSX · 12 KB', icon: 'code-2' },
] as const;

export const Group: Story = {
  render: () => (
    <Attachment.Group>
      {GROUP_ITEMS.map((item) => (
        <Attachment.Root key={item.name}>
          {'src' in item ? (
            <Attachment.Media kind="image">
              <img src={item.src} alt={item.name} />
            </Attachment.Media>
          ) : (
            <Attachment.Media>
              <Icon name={item.icon} />
            </Attachment.Media>
          )}
          <Attachment.Content>
            <Attachment.Title>{item.name}</Attachment.Title>
            <Attachment.Description>{item.meta}</Attachment.Description>
          </Attachment.Content>
          <Attachment.Actions>
            <Attachment.Action aria-label={`Remove ${item.name}`}>
              <Icon name="x" />
            </Attachment.Action>
          </Attachment.Actions>
        </Attachment.Root>
      ))}
    </Attachment.Group>
  ),
};

export const Trigger: Story = {
  render: () => (
    <Dialog.Root>
      <Attachment.Root>
        <Attachment.Media>
          <Icon name="search" />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>
            <Dialog.Trigger render={<Attachment.Trigger />}>research-summary.pdf</Dialog.Trigger>
          </Attachment.Title>
          <Attachment.Description>Open preview dialog</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Copy link">
            <Icon name="copy" />
          </Attachment.Action>
          <Attachment.Action aria-label="Remove research-summary.pdf">
            <Icon name="x" />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
      <Dialog.Portal><Dialog.Backdrop /><Dialog.Popup><Dialog.Content width="sm">
        <Dialog.Header>
          <Dialog.HeaderContent>
            <Dialog.Title>research-summary.pdf</Dialog.Title>
            <Dialog.Description>
              The attachment trigger sits in the title, covers the card and opens the dialog, while the actions
              stay independently clickable above it.
            </Dialog.Description>
          </Dialog.HeaderContent>
        </Dialog.Header>
        <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float>
      </Dialog.Content></Dialog.Popup></Dialog.Portal>
    </Dialog.Root>
  ),
};

export const Playground: Story = {
  args: { state: 'done' },
  render: (args) => (
    <Attachment.Root {...args}>
      <Attachment.Media>
        <Icon name="file-text" />
      </Attachment.Media>
      <Attachment.Content>
        <Attachment.Title>quarterly-report.pdf</Attachment.Title>
        <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
      </Attachment.Content>
      <Attachment.Actions>
        <Button tone="base" emphasis="control-ghost" size="xs">
          Open
        </Button>
      </Attachment.Actions>
    </Attachment.Root>
  ),
};
