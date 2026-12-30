import '@workspace/ds/styles.css';
import './app.css';

import { AppearanceSidebar } from '@workspace/appearance';
import { AppShell } from '@workspace/ds/app-shell';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
import { Sidebar } from '@workspace/ds/sidebar';
import { ThemeProvider, ThemeScript } from '@workspace/ds/theme-provider';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';

import { extraIcons } from './lib/extra-icons';

export function Layout({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <Meta />
        <ThemeScript />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <Icon.Provider pack={lucideIconPack} extra={extraIcons}>
        <Sidebar.Provider defaultWidth={320} minWidth={256} defaultMode="hidden" collapsedMode="hidden" mobileBelow="lg">
          <AppShell.Root>
            <AppShell.Body>
              <Flex direction="column" grow="1" basis="0" overflow="hidden">
                <Outlet />
              </Flex>
              <AppearanceSidebar />
            </AppShell.Body>
          </AppShell.Root>
        </Sidebar.Provider>
      </Icon.Provider>
    </ThemeProvider>
  );
}
