'use client';

import { Toast as ToastPrimitive } from '@base-ui/react/toast';
import * as React from 'react';

import type { SurfaceTone } from '../../lib/paint';
import { Box } from '../box';
import { Button } from '../button';
import { Header } from '../header';
import { Icon as Glyph } from '../icon';
import { Spinner } from '../spinner';
import { Stack } from '../stack';

/** The toast types that draw an icon. Any other `type` draws none. */
type Type = 'info' | 'success' | 'warning' | 'error' | 'loading';

const TYPE_GLYPH: Record<Exclude<Type, 'loading'>, { name: Glyph.Name; tone: SurfaceTone }> = {
  info: { name: 'info', tone: 'info' },
  success: { name: 'circle-check', tone: 'success' },
  warning: { name: 'triangle-alert', tone: 'warning' },
  error: { name: 'octagon-x', tone: 'destructive' },
};

function hasGlyph(type: string): type is keyof typeof TYPE_GLYPH {
  return Object.hasOwn(TYPE_GLYPH, type);
}

/** What `Toast.Toaster` reads from the `data` of a toast. */
type Data = {
  /** Shown under the text, such as a `Button`. */
  readonly action?: React.ReactNode;
};

/** The `type` of the enclosing toast, which picks the icon. */
const TypeContext = React.createContext<string | undefined>(undefined);

/** Reads and changes the toasts of the enclosing `Toast.Provider`. */
const { useToastManager } = ToastPrimitive;

/** A manager to add toasts from outside React; hand it to `Toast.Provider` as `toastManager`. */
const { createToastManager } = ToastPrimitive;

function Provider(props: Provider.Props): React.JSX.Element {
  return <ToastPrimitive.Provider {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Provider.Props`
namespace Provider {
  export type Props = ToastPrimitive.Provider.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <ToastPrimitive.Portal data-toast="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Portal.Props`
namespace Portal {
  export type Props = ToastPrimitive.Portal.Props;
}

/** The region at the bottom right that holds the stack. */
function Viewport({ className, ...props }: Viewport.Props): React.JSX.Element {
  return <ToastPrimitive.Viewport data-toast="viewport" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Viewport.Props`
namespace Viewport {
  export type Props = ToastPrimitive.Viewport.Props;
}

/** One toast: an elevated surface that stacks and swipes away. */
function Root({ className, toast, ...props }: Root.Props): React.JSX.Element {
  return (
    <TypeContext value={toast.type}>
      <ToastPrimitive.Root
        data-toast="root"
        toast={toast}
        className={className}
        render={<Box tone="base" emphasis="surface-elevate" bordered radius="md" shadow="floating" />}
        {...props}
      />
    </TypeContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Root.Props`
namespace Root {
  export type Props = ToastPrimitive.Root.Props;
}

/** The row of a toast: a `Header.Root`, hidden while the toast is behind the front one. */
function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return (
    <ToastPrimitive.Content
      data-toast="content"
      className={className}
      render={<Header.Root size="sm" p="md" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Content.Props`
namespace Content {
  export type Props = ToastPrimitive.Content.Props;
}

/** The glyph of the toast `type`; a spinner while it is `loading`, nothing for a type without one. */
function Icon({ className, ...props }: Icon.Props): React.JSX.Element | null {
  const type = React.use(TypeContext);
  if (type === 'loading') {
    return (
      <Header.Icon data-toast="icon" className={className} {...props}>
        <Spinner size="sm" aria-hidden="true" />
      </Header.Icon>
    );
  }
  if (type === undefined || !hasGlyph(type)) return null;
  const { name, tone } = TYPE_GLYPH[type];
  return (
    <Header.Icon data-toast="icon" className={className} {...props}>
      <Glyph name={name} tone={tone} />
    </Header.Icon>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Icon.Props`
namespace Icon {
  export type Props = Omit<Header.Icon.Props, 'children'>;
}

/** The text column of a toast. */
function Body({ className, ...props }: Body.Props): React.JSX.Element {
  return <Header.Content data-toast="body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Body.Props`
namespace Body {
  export type Props = Header.Content.Props;
}

/** The toast `title`, unless it has children of its own. Renders nothing without either. */
function Title({ className, ...props }: Title.Props): React.JSX.Element {
  return (
    <ToastPrimitive.Title data-toast="title" className={className} render={<Header.Title />} {...props} />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Title.Props`
namespace Title {
  export type Props = ToastPrimitive.Title.Props;
}

/** The toast `description`, unless it has children of its own. Renders nothing without either. */
function Description({ className, ...props }: Description.Props): React.JSX.Element {
  return (
    <ToastPrimitive.Description
      data-toast="description"
      className={className}
      render={<Header.Description />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Description.Props`
namespace Description {
  export type Props = ToastPrimitive.Description.Props;
}

/** The icon button that dismisses the toast. */
function Close({ className, children, ...props }: Close.Props): React.JSX.Element {
  return (
    <ToastPrimitive.Close
      data-toast="close"
      className={className}
      render={<Button variant="ghost" size="xs" shape="icon" aria-label="Close" />}
      {...props}
    >
      {children ?? <Glyph name="x" />}
    </ToastPrimitive.Close>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Close.Props`
namespace Close {
  export type Props = ToastPrimitive.Close.Props;
}

/**
 * The whole stack with the default toast layout. Put one inside the `Toast.Provider`; assemble the parts instead to lay
 * a toast out differently.
 */
function Toaster(props: Toaster.Props): React.JSX.Element {
  const { toasts } = useToastManager<Data>();
  return (
    <Portal>
      <Viewport {...props}>
        {toasts.map((toast) => (
          <Root key={toast.id} toast={toast}>
            <Content>
              <Icon />
              <Body gap="sm">
                <Stack>
                  <Title />
                  <Description />
                </Stack>
                {toast.data?.action !== undefined && (
                  <Stack orientation="horizontal">{toast.data.action}</Stack>
                )}
              </Body>
              <Close />
            </Content>
          </Root>
        ))}
      </Viewport>
    </Portal>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toast.Toaster.Props`
namespace Toaster {
  export type Props = Omit<Viewport.Props, 'children'>;
}

export {
  Body,
  Close,
  Content,
  createToastManager,
  Description,
  Icon,
  Portal,
  Provider,
  Root,
  Title,
  Toaster,
  useToastManager,
  Viewport,
};
export type { Data, Type };
