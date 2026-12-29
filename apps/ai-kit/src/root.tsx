import '@workspace/ds/styles.css';
import './app.css';

import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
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
        <Outlet />
      </Icon.Provider>
    </ThemeProvider>
  );
}
