import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Collapsible as CollapsibleParts } from '@workspace/ds/collapsible';
import { Dialog, DialogBody, DialogCloseButton, DialogContent, DialogDescription, DialogHeader, DialogHeaderContent, DialogTitle, DialogTrigger } from '@workspace/ds/dialog';
import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerContentPopup,
  DrawerDescription,
  DrawerHeader,
  DrawerHeaderContent,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from '@workspace/ds/drawer';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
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
        <Dialog>
          <DialogTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon name="globe" />
              </Trace.Icon>
              <Trace.Title>Searched the web for cache keys</Trace.Title>
              <Trace.Icon>
                <Icon name="chevron-right" />
              </Trace.Icon>
            </Trace.Line>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogHeaderContent>
                <DialogTitle>Searched the web for cache keys</DialogTitle>
                <DialogDescription>
                  Three results were used in the response.
                </DialogDescription>
              </DialogHeaderContent>
            </DialogHeader>
            <DialogBody>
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
            </DialogBody>
            <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
          </DialogContent>
        </Dialog>
      </Trace.Root>
    );
  },
};

export const DrawerStory: Story = {
  name: 'Drawer',
  render: () => (
    <Trace.Root>
      <Drawer>
        <DrawerTrigger>
          <Trace.Line>
            <Trace.Icon>
              <Icon name="folder" />
            </Trace.Icon>
            <Trace.Title>Explored 4 files</Trace.Title>
            <Trace.Icon>
              <Icon name="chevron-right" />
            </Trace.Icon>
          </Trace.Line>
        </DrawerTrigger>
        <DrawerPortal><DrawerOverlay /><DrawerViewport><DrawerContentPopup><DrawerContent>
          <DrawerHeader>
            <DrawerHeaderContent>
              <DrawerTitle>Explored 4 files</DrawerTitle>
              <DrawerDescription>
                Files read while preparing the response.
              </DrawerDescription>
            </DrawerHeaderContent>
          </DrawerHeader>
          <DrawerBody>
            <ul style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
              <li>apps/v4/lib/docs.ts</li>
              <li>apps/v4/lib/components.ts</li>
              <li>apps/v4/next.config.mjs</li>
              <li>apps/v4/package.json</li>
            </ul>
          </DrawerBody>
        </DrawerContent><Float placement="top-end" inside offset="sm" data-modal="close-button"><DrawerCloseButton /></Float></DrawerContentPopup></DrawerViewport></DrawerPortal>
      </Drawer>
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
