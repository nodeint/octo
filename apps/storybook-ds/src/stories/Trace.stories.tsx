import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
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
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@workspace/ds/trace';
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
  component: Trace,
  tags: ['autodocs'],
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Trace>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Icon name="search" />
        </TraceIcon>
        <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="file-text" />
        </TraceIcon>
        <TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="terminal" />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
    </Trace>
  ),
};

export const Line: Story = {
  name: 'Trace Line',
  render: () => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Icon name="workflow" />
        </TraceIcon>
        <TraceTitle>Created branch fix/frozen-lockfile</TraceTitle>
      </TraceLine>
    </Trace>
  ),
};

export const Status: Story = {
  render: () => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Icon name="circle-check" />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <Icon name="triangle-alert" />
        </TraceIcon>
        <TraceTitle>Failed to run pnpm lint</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Running pnpm build</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <Icon name="square" />
        </TraceIcon>
        <TraceTitle>Run pnpm test</TraceTitle>
      </TraceLine>
    </Trace>
  ),
};

export const Description: Story = {
  render: () => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Icon name="pencil" />
        </TraceIcon>
        <TraceTitle>
          Edited components/settings/notification-preferences-form.tsx
        </TraceTitle>
        <TraceDescription>+48 −12</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="terminal" />
        </TraceIcon>
        <TraceTitle>Ran pnpm test</TraceTitle>
        <TraceDescription>14s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="search" />
        </TraceIcon>
        <TraceTitle>Searched for useChat</TraceTitle>
        <TraceDescription>8 results</TraceDescription>
      </TraceLine>
    </Trace>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <Icon name="terminal" />
          </TraceIcon>
          <TraceTitle>Ran node --version</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <pre style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
          {'$ node --version\nv24.18.0'}
        </pre>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  ),
};

export const OpenStateStory: Story = {
  name: 'Open State',
  render: function Render() {
    const [open, setOpen] = React.useState(false);

    return (
      <Stack gap="lg" align="start">
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <Icon name="terminal" />
              </TraceIcon>
              <TraceTitle>Ran node --version</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <pre
              style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}
            >
              {'$ node --version\nv24.18.0'}
            </pre>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible open={open} onOpenChange={setOpen}>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <Icon name="terminal" />
              </TraceIcon>
              <TraceTitle>Ran pnpm --version</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <pre
              style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}
            >
              {'$ pnpm --version\n10.33.4'}
            </pre>
          </TraceCollapsibleContent>
        </TraceCollapsible>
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
    <Trace>
      <a href="#link">
        <TraceLine>
          <TraceIcon>
            <Icon name="file-text" />
          </TraceIcon>
          <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
          <TraceIcon>
            <Icon name="chevron-right" />
          </TraceIcon>
        </TraceLine>
      </a>
      <a
        href="https://docs.astro.build/en/install-and-setup/"
        target="_blank"
        rel="noreferrer"
      >
        <TraceLine>
          <TraceIcon>
            <Icon name="globe" />
          </TraceIcon>
          <TraceTitle>
            Install Astro | docs.astro.build
            <span className="sr-only"> (opens in a new tab)</span>
          </TraceTitle>
          <TraceIcon>
            <Icon name="external-link" />
          </TraceIcon>
        </TraceLine>
      </a>
    </Trace>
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
      <Trace>
        <Dialog>
          <DialogTrigger>
            <TraceLine>
              <TraceIcon>
                <Icon name="globe" />
              </TraceIcon>
              <TraceTitle>Searched the web for cache keys</TraceTitle>
              <TraceIcon>
                <Icon name="chevron-right" />
              </TraceIcon>
            </TraceLine>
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
              <Trace>
                {results.map((result) => (
                  <a
                    key={result.url}
                    href={result.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <TraceLine>
                      <TraceIcon>
                        <Icon name="globe" />
                      </TraceIcon>
                      <TraceTitle>
                        {result.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </TraceTitle>
                      <TraceIcon>
                        <Icon name="external-link" />
                      </TraceIcon>
                    </TraceLine>
                  </a>
                ))}
              </Trace>
            </DialogBody>
            <Float placement="top-end" inside offset="sm"><DialogCloseButton /></Float>
          </DialogContent>
        </Dialog>
      </Trace>
    );
  },
};

export const DrawerStory: Story = {
  name: 'Drawer',
  render: () => (
    <Trace>
      <Drawer>
        <DrawerTrigger>
          <TraceLine>
            <TraceIcon>
              <Icon name="folder" />
            </TraceIcon>
            <TraceTitle>Explored 4 files</TraceTitle>
            <TraceIcon>
              <Icon name="chevron-right" />
            </TraceIcon>
          </TraceLine>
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
        </DrawerContent><Float placement="top-end" inside offset="sm" className="modal-close-button"><DrawerCloseButton /></Float></DrawerContentPopup></DrawerViewport></DrawerPortal>
      </Drawer>
    </Trace>
  ),
};

export const Group: Story = {
  render: () => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Icon name="search" />
        </TraceIcon>
        <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="file-text" />
        </TraceIcon>
        <TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <Icon name="terminal" />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
    </Trace>
  ),
};
