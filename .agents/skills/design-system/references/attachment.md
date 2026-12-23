# Attachment

`Attachment` is a file chip that shows where a file is: idle, uploading, processing, failed, or done.

Source: `packages/ds/src/components/attachment/Attachment.tsx`.

## Role

- Use `Attachment` for a file in a message or a composer, with its upload or processing state.
- Use [`Item`](item.md) for a row about an entity that has no such state.
- Use [`Bubble`](bubble.md) for the text of a chat message.

## Markup

`Attachment` is a compound component with thirteen parts. It is built on [`Item`](item.md) and has no stylesheet.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `Item.Root` | Size `sm`, width `md`, `surface` paint |
| `Media` | `Item.Media` | The mark of the file |
| `Content` | `Item.Content` | The text column |
| `Title` | `Item.Title` | The file name |
| `Description` | [`Text`](text.md) as `<p>` | Up to three lines |
| `Actions` | `Item.Actions` | Controls beside the file |
| `Action` | [`TextButton`](text-button.md) | Size `sm`, variant `subtle` |
| `Trigger` | `Item.Trigger` | The primary action, stretched over the attachment |
| `Preview` | [`Box`](box.md) | A full-width frame for a picture, over the row |
| `PreviewMedia` | [`Media`](media.md) | `kind="image"`, `size="fill"` |
| `PreviewSpinner` | [`Spinner`](spinner.md) | Centered over the preview, only while busy |
| `PreviewAction` | [`Button`](button.md) in a [`Float`](float.md) | At the top end corner of the preview |
| `Group` | [`Stack`](stack.md) | A wrapping row of attachments |

- Each part has `data-attachment` set to `root`, `media`, `content`, `title`, `description`, `actions`, `action`,
  `trigger`, `preview`, `preview-media`, `preview-spinner`, `preview-action`, or `group`.
- `Root` adds `data-state`.
- Busy means `uploading` or `processing`.

| `state` | Effect |
| --- | --- |
| `idle` | A dashed border |
| `uploading`, `processing` | `Title` shimmers (`data-shimmer`); image media and `PreviewAction` dim |
| `error` | `Root`, `Media`, and `Description` take the destructive paint |
| `done` | The default look |

- The state is shown by paint and motion, so also say it in the `Description`.
- Put `Preview` first in `Root`, so the media, content, and actions wrap below it. It supports the start only.
- Put `Trigger` in `Title`, around the file name. It covers the attachment, and the controls in `Actions` and
  `PreviewAction` still act on their own.
- An icon-only `Action` or `PreviewAction` needs `aria-label`.
- `PreviewMedia` sizes and crops only an image that is its direct child. Render it with [`Box`](box.md), and give it
  an `alt`.

## Examples

Files that upload, fail, and are done:

```tsx
import { Attachment } from '@workspace/ds/attachment';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';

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
      <Attachment.Action aria-label="Cancel upload" onClick={cancelUpload}>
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
      <Attachment.Action aria-label="Retry upload" onClick={retryUpload}>
        <Icon name="refresh-cw" />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root>
    <Attachment.Media>
      <Icon name="file-text" />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>
        <Attachment.Trigger onClick={openFile}>briefing-notes.pdf</Attachment.Trigger>
      </Attachment.Title>
      <Attachment.Description>PDF · 1.4 MB</Attachment.Description>
    </Attachment.Content>
  </Attachment.Root>
</Attachment.Group>
```

A picture with a preview:

```tsx
import { Box } from '@workspace/ds/box';

<Attachment.Root width="xs" state={state}>
  <Attachment.Preview bleed>
    <Attachment.PreviewMedia ratio="4:3">
      <Box<'img'> render={<img />} src={src} alt="Workspace" />
    </Attachment.PreviewMedia>
    <Attachment.PreviewSpinner />
    <Attachment.PreviewAction aria-label="Remove workspace.png" onClick={removeFile}>
      <Icon name="x" />
    </Attachment.PreviewAction>
  </Attachment.Preview>
  <Attachment.Content>
    <Attachment.Title>workspace.png</Attachment.Title>
    <Attachment.Description>PNG · 820 KB</Attachment.Description>
  </Attachment.Content>
</Attachment.Root>
```

## API reference

### Attachment.Root

`Attachment.Root.Props` is [`Item.Root.Props`](item.md) plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `state` | `idle`, `uploading`, `processing`, `error`, `done` | `done` | See the state table |

The value type is exported as `Attachment.State`.

### Attachment.Preview

`Attachment.Preview.Props` is [`Box.Props`](box.md) with `bleed` replaced by the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `bleed` | `boolean` | `false` | Reaches the top and sides of the attachment and rounds the top corners |

### Other parts

| Part | Props |
| --- | --- |
| `Attachment.Media` | `Item.Media.Props`; `kind="image"` holds an image, as in `PreviewMedia` |
| `Attachment.Content`, `Attachment.Title`, `Attachment.Actions` | The `Item` part of the same name |
| `Attachment.Description` | `p` props |
| `Attachment.Action` | `TextButton.Props` |
| `Attachment.Trigger` | `Item.Trigger.Props`; `render` swaps in a link |
| `Attachment.PreviewMedia` | `Media.Props`; `ratio` sets the shape, `1:1` by default |
| `Attachment.PreviewSpinner` | `Spinner.Props`; `aria-label` defaults to `Uploading` or `Processing` |
| `Attachment.PreviewAction` | `Button.Props`; defaults are `shape="icon"`, `size="xs"`, `variant="ghost"` |
| `Attachment.Group` | `Stack.Props` |
