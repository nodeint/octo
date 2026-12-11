import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Collapsible as CollapsibleParts } from '@workspace/ds/collapsible';
import { Dialog } from '@workspace/ds/dialog';
import { Drawer } from '@workspace/ds/drawer';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Trace } from '@workspace/ds/trace';
import * as React from 'react';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/trace:
 * - Icons come from the `@workspace/ds` icon catalog: `circle-check`, `triangle-alert`, `loader-2`, `square`
 *   (for the pending circle), `code-2` and `external-link`.
 * - The shadcn `CodeBlock` is not in `@workspace/ds`, so collapsible details use a `pre` element.
 * - The Sources example is omitted: it depends on the shadcn `sources` component.
 */

const meta = {
  title: 'Components/Trace',
  component: Trace.Root,
  tags: ['autodocs'],
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Trace.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Trace.Root>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="search" />
        </Trace.Icon>
        <Trace.Title>Searched for minimumReleaseAge</Trace.Title>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="file-text" />
        </Trace.Icon>
        <Trace.Title>Read pnpm-workspace.yaml</Trace.Title>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="terminal" />
        </Trace.Icon>
        <Trace.Title>Ran pnpm install</Trace.Title>
      </Trace.Line>
    </Trace.Root>
  ),
};

export const Line: Story = {
  name: 'Trace Line',
  render: () => (
    <Trace.Root>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="workflow" />
        </Trace.Icon>
        <Trace.Title>Created branch fix/frozen-lockfile</Trace.Title>
      </Trace.Line>
    </Trace.Root>
  ),
};

export const Status: Story = {
  render: () => (
    <Trace.Root>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="circle-check" />
        </Trace.Icon>
        <Trace.Title>Ran pnpm install</Trace.Title>
      </Trace.Line>
      <Trace.Line status="error">
        <Trace.Icon>
          <Icon name="triangle-alert" />
        </Trace.Icon>
        <Trace.Title>Failed to run pnpm lint</Trace.Title>
      </Trace.Line>
      <Trace.Line status="running">
        <Trace.Icon>
          <Spinner />
        </Trace.Icon>
        <Trace.Title>Running pnpm build</Trace.Title>
      </Trace.Line>
      <Trace.Line status="pending">
        <Trace.Icon>
          <Icon name="square" />
        </Trace.Icon>
        <Trace.Title>Run pnpm test</Trace.Title>
      </Trace.Line>
    </Trace.Root>
  ),
};

export const Description: Story = {
  render: () => (
    <Trace.Root>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="pencil" />
        </Trace.Icon>
        <Trace.Title>
          Edited components/settings/notification-preferences-form.tsx
        </Trace.Title>
        <Trace.Description>+48 −12</Trace.Description>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="terminal" />
        </Trace.Icon>
        <Trace.Title>Ran pnpm test</Trace.Title>
        <Trace.Description>14s</Trace.Description>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="search" />
        </Trace.Icon>
        <Trace.Title>Searched for useChat</Trace.Title>
        <Trace.Description>8 results</Trace.Description>
      </Trace.Line>
    </Trace.Root>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <Trace.Collapsible>
      <Trace.CollapsibleTrigger>
        <Trace.Line>
          <Trace.Icon>
            <Icon name="terminal" />
          </Trace.Icon>
          <Trace.Title>Ran node --version</Trace.Title>
        </Trace.Line>
        <CollapsibleParts.Icon />
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <CollapsibleParts.Guide py="xs">
          <pre style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
            {'$ node --version\nv24.18.0'}
          </pre>
        </CollapsibleParts.Guide>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  ),
};

export const OpenStateStory: Story = {
  name: 'Open State',
  render: function Render() {
    const [open, setOpen] = React.useState(false);

    return (
      <Stack gap="lg" align="start">
        <Trace.Collapsible defaultOpen>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon name="terminal" />
              </Trace.Icon>
              <Trace.Title>Ran node --version</Trace.Title>
            </Trace.Line>
            <CollapsibleParts.Icon />
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CollapsibleParts.Guide py="xs">
              <pre
                style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}
              >
                {'$ node --version\nv24.18.0'}
              </pre>
            </CollapsibleParts.Guide>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <Trace.Collapsible open={open} onOpenChange={setOpen}>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon name="terminal" />
              </Trace.Icon>
              <Trace.Title>Ran pnpm --version</Trace.Title>
            </Trace.Line>
            <CollapsibleParts.Icon />
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CollapsibleParts.Guide py="xs">
              <pre
                style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}
              >
                {'$ pnpm --version\n10.33.4'}
              </pre>
            </CollapsibleParts.Guide>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {open ? 'Hide' : 'Show'} the pnpm output
        </Button>
      </Stack>
    );
  },
};

export const Link: Story = {
  render: () => (
    <Trace.Root>
      <a href="#link">
        <Trace.Line>
          <Trace.Icon>
            <Icon name="file-text" />
          </Trace.Icon>
          <Trace.Title>Read apps/v4/lib/docs.ts</Trace.Title>
          <Trace.Icon>
            <Icon name="chevron-right" />
          </Trace.Icon>
        </Trace.Line>
      </a>
      <a
        href="https://docs.astro.build/en/install-and-setup/"
        target="_blank"
        rel="noreferrer"
      >
        <Trace.Line>
          <Trace.Icon>
            <Icon name="globe" />
          </Trace.Icon>
          <Trace.Title>
            Install Astro | docs.astro.build
            <span className="sr-only"> (opens in a new tab)</span>
          </Trace.Title>
          <Trace.Icon>
            <Icon name="external-link" />
          </Trace.Icon>
        </Trace.Line>
      </a>
    </Trace.Root>
  ),
};

export const DialogStory: Story = {
  name: 'Dialog',
  render: () => {
    const results = [
      {
        title: 'Caching build outputs',
        url: 'https://nextjs.org/docs/app/guides/caching',
      },
      {
        title: 'Image optimization reference',
        url: 'https://nextjs.org/docs/app/api-reference/components/image',
      },
      {
        title: 'Deploy hooks and cache keys',
        url: 'https://vercel.com/docs/deploy-hooks',
      },
    ] as const;

    return (
      <Trace.Root>
        <Dialog.Root>
          <Dialog.Trigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon name="globe" />
              </Trace.Icon>
              <Trace.Title>Searched the web for cache keys</Trace.Title>
              <Trace.Icon>
                <Icon name="chevron-right" />
              </Trace.Icon>
            </Trace.Line>
          </Dialog.Trigger>
          <Dialog.Portal><Dialog.Backdrop /><Dialog.Popup>
            <Dialog.Header>
              <Dialog.HeaderContent>
                <Dialog.Title>Searched the web for cache keys</Dialog.Title>
                <Dialog.Description>
                  Three results were used in the response.
                </Dialog.Description>
              </Dialog.HeaderContent>
            </Dialog.Header>
            <Dialog.Body>
              <Trace.Root>
                {results.map((result) => (
                  <a
                    key={result.url}
                    href={result.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Trace.Line>
                      <Trace.Icon>
                        <Icon name="globe" />
                      </Trace.Icon>
                      <Trace.Title>
                        {result.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </Trace.Title>
                      <Trace.Icon>
                        <Icon name="external-link" />
                      </Trace.Icon>
                    </Trace.Line>
                  </a>
                ))}
              </Trace.Root>
            </Dialog.Body>
            <Float placement="top-end" inside offset="sm"><Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton></Float>
          </Dialog.Popup></Dialog.Portal>
        </Dialog.Root>
      </Trace.Root>
    );
  },
};

export const DrawerStory: Story = {
  name: 'Drawer',
  render: () => (
    <Trace.Root>
      <Drawer.Root>
        <Drawer.Trigger>
          <Trace.Line>
            <Trace.Icon>
              <Icon name="folder" />
            </Trace.Icon>
            <Trace.Title>Explored 4 files</Trace.Title>
            <Trace.Icon>
              <Icon name="chevron-right" />
            </Trace.Icon>
          </Trace.Line>
        </Drawer.Trigger>
        <Drawer.Portal><Drawer.Backdrop /><Drawer.Viewport><Drawer.Popup><Drawer.Content>
          <Drawer.Header>
            <Drawer.HeaderContent>
              <Drawer.Title>Explored 4 files</Drawer.Title>
              <Drawer.Description>
                Files read while preparing the response.
              </Drawer.Description>
            </Drawer.HeaderContent>
          </Drawer.Header>
          <Drawer.Body><ScrollArea.Viewport>
            <ul style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
              <li>apps/v4/lib/docs.ts</li>
              <li>apps/v4/lib/components.ts</li>
              <li>apps/v4/next.config.mjs</li>
              <li>apps/v4/package.json</li>
            </ul>
          </ScrollArea.Viewport>
            <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
            <ScrollArea.Corner />
          </Drawer.Body>
        </Drawer.Content>
        <Float placement="top-end" inside offset="sm" data-modal="close-button">
          <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
        </Float></Drawer.Popup></Drawer.Viewport></Drawer.Portal>
      </Drawer.Root>
    </Trace.Root>
  ),
};

export const Group: Story = {
  render: () => (
    <Trace.Root>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="search" />
        </Trace.Icon>
        <Trace.Title>Searched for minimumReleaseAge</Trace.Title>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="file-text" />
        </Trace.Icon>
        <Trace.Title>Read pnpm-workspace.yaml</Trace.Title>
      </Trace.Line>
      <Trace.Line>
        <Trace.Icon>
          <Icon name="terminal" />
        </Trace.Icon>
        <Trace.Title>Ran pnpm install</Trace.Title>
      </Trace.Line>
    </Trace.Root>
  ),
};
