import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentPreview,
  AttachmentPreviewAction,
  type AttachmentState,
  AttachmentTitle,
  AttachmentTrigger,
} from '@workspace/ds/attachment';
import { Button } from '@workspace/ds/button';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogHeaderContent,
  DialogTitle,
  DialogTrigger,
} from '@workspace/ds/dialog';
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
 * - There is no `size`: an attachment is one `Item` row. Size the mark with `AttachmentMedia`.
 */

const STATES = ['idle', 'uploading', 'processing', 'error', 'done'] as const satisfies readonly AttachmentState[];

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
  component: Attachment,
  tags: ['autodocs'],
  argTypes: {
    state: { control: 'select', options: STATES },
  },
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Attachment>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Stack gap="lg">
      <AttachmentGroup>
        {IMAGES.map((image) => (
          <Attachment key={image.name} width="xs">
            <AttachmentPreview bleed ratio="4:3">
              <img src={image.src} alt={image.alt} />
            </AttachmentPreview>
            <AttachmentContent>
              <AttachmentTitle>{image.name}</AttachmentTitle>
              <AttachmentDescription>{image.meta}</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        ))}
      </AttachmentGroup>
      <AttachmentGroup>
        <Attachment state="uploading">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
            <AttachmentDescription>Uploading · 64%</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Cancel upload">
              <Icon name="x" />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment>
          <AttachmentMedia>
            <Icon name="code-2" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>message-renderer.tsx</AttachmentTitle>
            <AttachmentDescription>TypeScript · 12 KB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove message-renderer.tsx">
              <Icon name="x" />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </AttachmentGroup>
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
    <AttachmentGroup>
      {IMAGES.map((image, index) => (
        <Attachment key={image.name} width="xs" state={index === UPLOADING_INDEX ? 'uploading' : undefined}>
          <AttachmentPreview bleed={index === 0} ratio="4:3">
            <img src={image.src} alt={image.alt} />
            <AttachmentPreviewAction aria-label={`Remove ${image.name}`}>
              <Icon name="x" />
            </AttachmentPreviewAction>
          </AttachmentPreview>
          <AttachmentContent>
            <AttachmentTitle>
              <AttachmentTrigger render={<a href={image.src} target="_blank" rel="noreferrer" />}>
                {image.name}
              </AttachmentTrigger>
            </AttachmentTitle>
            <AttachmentDescription>{image.meta}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap="md">
      <Attachment state="idle">
        <AttachmentMedia>
          <Icon name="history" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>selected-file.pdf</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-system.zip</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel upload">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="processing">
        <AttachmentMedia>
          <Icon name="file-text" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>market-research.pdf</AttachmentTitle>
          <AttachmentDescription>Processing document</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove market-research.pdf">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <Icon name="triangle-alert" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
          <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry upload">
            <Icon name="refresh-cw" />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove financial-model.xlsx">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="done">
        <AttachmentMedia>
          <Icon name="check" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>uploaded-report.pdf</AttachmentTitle>
          <AttachmentDescription>Uploaded · 1.8 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove uploaded-report.pdf">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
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
    <AttachmentGroup>
      {GROUP_ITEMS.map((item) => (
        <Attachment key={item.name}>
          {'src' in item ? (
            <AttachmentMedia kind="image">
              <img src={item.src} alt={item.name} />
            </AttachmentMedia>
          ) : (
            <AttachmentMedia>
              <Icon name={item.icon} />
            </AttachmentMedia>
          )}
          <AttachmentContent>
            <AttachmentTitle>{item.name}</AttachmentTitle>
            <AttachmentDescription>{item.meta}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${item.name}`}>
              <Icon name="x" />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
};

export const Trigger: Story = {
  render: () => (
    <Dialog>
      <Attachment>
        <AttachmentMedia>
          <Icon name="search" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>
            <DialogTrigger render={<AttachmentTrigger />}>research-summary.pdf</DialogTrigger>
          </AttachmentTitle>
          <AttachmentDescription>Open preview dialog</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Copy link">
            <Icon name="copy" />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove research-summary.pdf">
            <Icon name="x" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogHeaderContent>
            <DialogTitle>research-summary.pdf</DialogTitle>
            <DialogDescription>
              The attachment trigger sits in the title, covers the card and opens the dialog, while the actions
              stay independently clickable above it.
            </DialogDescription>
          </DialogHeaderContent>
        </DialogHeader>
        <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
      </DialogContent>
    </Dialog>
  ),
};

export const Playground: Story = {
  args: { state: 'done' },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <Icon name="file-text" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <Button tone="base" emphasis="ghost" size="xs">
          Open
        </Button>
      </AttachmentActions>
    </Attachment>
  ),
};
