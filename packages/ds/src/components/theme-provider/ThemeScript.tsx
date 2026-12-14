import * as React from 'react';

import { THEME_STORAGE_KEY, themeInitScript, type ThemeMode } from '../../lib/theme';

type ThemeScriptProps = {
  /** Must match the `ThemeProvider` value. Default `theme`. */
  storageKey?: string
  /** Must match the `ThemeProvider` value. Default `system`. */
  defaultMode?: ThemeMode
}

/**
 * An inline script for the document `<head>` that applies the stored mode before the first paint.
 * Put `suppressHydrationWarning` on the `<html>` element: the script changes its class and style.
 */
function ThemeScript({
  storageKey = THEME_STORAGE_KEY,
  defaultMode = 'system',
}: ThemeScript.Props): React.JSX.Element {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript(storageKey, defaultMode) }} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ThemeScript.Props`
namespace ThemeScript {
  export type Props = ThemeScriptProps;
}

export { ThemeScript };
