import * as React from 'react';

import { APPEARANCE_AXES } from '../../lib/appearance';
import {
  APPEARANCE_STORAGE_KEY,
  appearanceInitScript,
  THEME_STORAGE_KEY,
  themeInitScript,
  type ThemeMode,
} from '../../lib/theme';

type ThemeScriptProps = {
  /** Must match the `ThemeProvider` value. Default `theme`. */
  storageKey?: string
  /** Must match the `ThemeProvider` value. Default `system`. */
  defaultMode?: ThemeMode
}

/**
 * An inline script for the document `<head>` that applies the stored mode and appearance before the
 * first paint.
 * Put `suppressHydrationWarning` on the `<html>` element: the script changes its class and style.
 */
function ThemeScript({
  storageKey = THEME_STORAGE_KEY,
  defaultMode = 'system',
}: ThemeScript.Props): React.JSX.Element {
  // Each script has its own `try`, so a broken appearance entry does not cost the mode.
  const source = themeInitScript(storageKey, defaultMode)
    + appearanceInitScript(APPEARANCE_STORAGE_KEY, APPEARANCE_AXES);
  // The server and the browser bundles print the functions differently, and the script has run before hydration.
  return <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: source }} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ThemeScript.Props`
namespace ThemeScript {
  export type Props = ThemeScriptProps;
}

export { ThemeScript };
