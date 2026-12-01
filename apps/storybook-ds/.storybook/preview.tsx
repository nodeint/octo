import '@workspace/ds/styles.css';
import './docs.css';

import {
  Controls,
  Description,
  DocsContainer,
  Primary,
  Stories,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks';
import type { Decorator, Preview } from '@storybook/react-vite';
import type * as React from 'react';
import { themes } from 'storybook/theming';

import { storyLayoutDecorator } from '../src/support/story-width';
import { APPEARANCE_AXES, DEFAULT_OPTION, INITIAL_APPEARANCE } from './appearance';

/** Reflects the globals on `<html>`; the toolbar that edits them lives in manager.tsx. */
const withAppearance: Decorator = (Story, context) => {
  const root = document.documentElement;
  for (const axis of APPEARANCE_AXES) {
    const value: unknown = context.globals[axis.key];
    if (axis.dataset === null) {
      root.classList.toggle('dark', value === 'dark');
    } else if (typeof value === 'string' && value !== DEFAULT_OPTION) {
      root.dataset[axis.dataset] = value;
    } else {
      delete root.dataset[axis.dataset];
    }
  }
  return <Story />;
};

/** Docs pages carry their own Storybook theme; follow the Theme global so they match the canvas. */
const ThemedDocsContainer: NonNullable<NonNullable<Preview['parameters']>['docs']>['container'] = (props) => {
  const isDark = props.context.store.userGlobals?.globals?.theme === 'dark';
  return <DocsContainer {...props} theme={isDark ? themes.dark : themes.light} />;
};

/**
 * The one docs page for every component: the component description, then the primary story (`Demo`) once with its
 * own description and the controls, then every other docs-visible story. `!autodocs` stories stay off the page.
 */
function ComponentDocsPage(): React.JSX.Element {
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Description of="story" />
      <Primary />
      <Controls />
      <Stories includePrimary={false} />
    </>
  );
}

/** Under the Storybook Vitest plugin, compare each story with its reference screenshot. */
const matchScreenshot: NonNullable<Preview['afterEach']> = async (context) => {
  if (import.meta.env.MODE !== 'test') return;
  const { expect } = await import('vitest');
  const { page } = await import('vitest/browser');
  const canvas = context.canvasElement;
  // The canvas fills the viewport; shrink it so the reference image holds only the story.
  canvas.style.width = 'fit-content';
  canvas.style.height = 'fit-content';
  try {
    await expect.element(page.elementLocator(canvas)).toMatchScreenshot(context.id);
  } finally {
    canvas.style.removeProperty('width');
    canvas.style.removeProperty('height');
  }
};

const preview: Preview = {
  decorators: [withAppearance, storyLayoutDecorator],
  afterEach: matchScreenshot,
  initialGlobals: INITIAL_APPEARANCE,
  parameters: { layout: 'centered', docs: { container: ThemedDocsContainer, page: ComponentDocsPage } },
};

export default preview;
