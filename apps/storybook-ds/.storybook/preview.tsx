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
import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
import type * as React from 'react';
import { themes } from 'storybook/theming';

import { extraIcons } from '../src/support/extra-icons';
import { storyLayoutDecorator } from '../src/support/story-width';
import { APPEARANCE_AXES, DEFAULT_OPTION, INITIAL_APPEARANCE } from './appearance';

/** Reflects the globals on `<html>`; the toolbar that edits them lives in manager.tsx. */
const withAppearance: Decorator = (Story, context) => {
  const root = document.documentElement;
  for (const axis of APPEARANCE_AXES) {
    const value: unknown = context.globals[axis.key];
    if (axis.attribute === null) {
      root.classList.toggle('dark', value === 'dark');
    } else if (typeof value === 'string' && value !== DEFAULT_OPTION) {
      root.setAttribute(axis.attribute, value);
    } else {
      root.removeAttribute(axis.attribute);
    }
  }
  return <Story />;
};

/** Every `Icon` needs a pack; Lucide is the one the screenshots use. */
const withIconPack: Decorator = (Story) => (
  <Icon.Provider pack={lucideIconPack} extra={extraIcons}>
    <Story />
  </Icon.Provider>
);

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

/** Space, in px, kept around a dialog or popup in its screenshot so the ring drawn outside its box is not cropped. */
const DIALOG_SHOT_MARGIN = 8;

/** Captures the area of the page that covers every rect, plus `margin` px on each side, through a transparent probe. */
async function matchAreaScreenshot(
  doc: Document,
  id: string,
  { rects, margin = DIALOG_SHOT_MARGIN }: { rects: readonly DOMRect[]; margin?: number },
): Promise<void> {
  const { expect } = await import('vitest');
  const { page } = await import('vitest/browser');
  const left = Math.min(...rects.map((rect) => rect.left));
  const top = Math.min(...rects.map((rect) => rect.top));
  const right = Math.max(...rects.map((rect) => rect.right));
  const bottom = Math.max(...rects.map((rect) => rect.bottom));
  const probe = doc.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  Object.assign(probe.style, {
    position: 'fixed',
    pointerEvents: 'none',
    left: `${left - margin}px`,
    top: `${top - margin}px`,
    width: `${right - left + margin + margin}px`,
    height: `${bottom - top + margin + margin}px`,
  });
  doc.body.append(probe);
  try {
    await expect.element(page.elementLocator(probe)).toMatchScreenshot(id);
  } finally {
    probe.remove();
  }
}

/**
 * Captures the open dialog with its border. A dialog draws that border as a box-shadow ring outside its box, and an
 * element screenshot stops at the box, so this captures a transparent probe that extends past the dialog instead.
 */
async function matchDialogScreenshot(doc: Document, id: string): Promise<void> {
  const dialog = doc.querySelector('[role="dialog"], [role="alertdialog"]');
  if (dialog === null) throw new Error('No open dialog to screenshot.');
  await matchAreaScreenshot(doc, id, { rects: [dialog.getBoundingClientRect()] });
}

/**
 * Captures the story content together with its open floating popup: a transparent probe covers the union of both
 * boxes, so the image holds the trigger and the popup with the rings drawn outside their boxes.
 */
const nextFrame = (): Promise<void> => new Promise((resolve) => { requestAnimationFrame(() => { resolve(); }); });

/** The popup is positioned after it mounts; let two frames pass and its animations end so the measured box is final. */
async function settleLayout(doc: Document): Promise<void> {
  await nextFrame();
  await nextFrame();
  await Promise.all(doc.getAnimations().map((animation) => animation.finished));
}

async function matchPopupScreenshot(canvas: HTMLElement, id: string): Promise<void> {
  const doc = canvas.ownerDocument;
  await settleLayout(doc);
  const popup = doc.querySelector("[data-popup='popup']");
  // The layout wrappers fill the canvas width; the first component root is the story's own content.
  const content = Array.from(canvas.querySelectorAll<HTMLElement>('*')).find((element) => Object.values(element.dataset).includes('root')) ?? null;
  if (popup === null) throw new Error('No open popup to screenshot.');
  if (content === null) throw new Error('No story content to screenshot.');
  await matchAreaScreenshot(doc, id, { rects: [content.getBoundingClientRect(), popup.getBoundingClientRect()] });
}

/** Space, in px, around the toasts, so their floating shadow is not cropped. */
const TOAST_SHOT_MARGIN = 16;

/** Captures the shown toasts only; the trigger and the page around them stay out. */
async function matchToastScreenshot(doc: Document, id: string): Promise<void> {
  await settleLayout(doc);
  const toasts = doc.querySelectorAll("[data-toast='root']:not([data-limited])");
  if (toasts.length === 0) throw new Error('No toast to screenshot.');
  await matchAreaScreenshot(doc, id, {
    rects: Array.from(toasts, (toast) => toast.getBoundingClientRect()),
    margin: TOAST_SHOT_MARGIN,
  });
}

/**
 * Under the Storybook Vitest plugin, compare each story with its reference screenshot.
 * By default only the story canvas is captured. A story that leaves a portal popup open sets
 * `parameters.screenshot`: `'page'` captures the whole page (the popup and its scrim), `'dialog'` captures
 * the open `dialog` or `alertdialog` with its border, and `'popup'` captures the story content with its open
 * floating popup (`[data-popup='popup']`). `'toast'` captures only the shown toasts.
 */
const matchScreenshot: NonNullable<Preview['afterEach']> = async (context) => {
  if (import.meta.env.MODE !== 'test') return;
  // A transition still running at capture time (a scrollbar fading, a thumb resizing) makes the image unstable.
  // Disabling transitions jumps each one to its end state, so every capture shows the settled UI.
  // An endless animation (a skeleton pulse, a spinner turn) is frozen the same way,
  // or each run would catch it at another frame.
  const doc = context.canvasElement.ownerDocument;
  // A web font still loading changes text width, so the image size differs between runs.
  await doc.fonts.ready;
  const freeze = doc.createElement('style');
  freeze.textContent = '*, *::before, *::after { transition: none !important; }\n[data-skeleton="root"], [data-spinner="root"], [data-spinner="root"] :is(line, circle) { animation: none !important; }';
  doc.head.append(freeze);
  try {
    await captureScreenshot(context);
  } finally {
    freeze.remove();
    // A real Tab leaves focus on the element; release it so the focus ring does not leak into the next story.
    if (doc.activeElement instanceof HTMLElement) doc.activeElement.blur();
  }
};

/** Captures a story whose content is in a portal, outside the canvas. */
async function matchOverlayScreenshot(
  screenshot: 'page' | 'dialog' | 'popup' | 'toast',
  canvas: HTMLElement,
  id: string,
): Promise<void> {
  const { expect } = await import('vitest');
  const { page } = await import('vitest/browser');
  const doc = canvas.ownerDocument;
  // The popup fades and zooms in; capture only once every animation has settled.
  await Promise.all(doc.getAnimations().map((animation) => animation.finished));
  if (screenshot === 'dialog') {
    await matchDialogScreenshot(doc, id);
  } else if (screenshot === 'popup') {
    await matchPopupScreenshot(canvas, id);
  } else if (screenshot === 'toast') {
    await matchToastScreenshot(doc, id);
  } else {
    await expect.element(page.elementLocator(doc.body)).toMatchScreenshot(id);
  }
}

async function captureScreenshot(context: Parameters<NonNullable<Preview['afterEach']>>[0]): Promise<void> {
  const { expect } = await import('vitest');
  const { page } = await import('vitest/browser');
  const canvas = context.canvasElement;
  const { screenshot } = context.parameters;
  if (screenshot === 'page' || screenshot === 'dialog' || screenshot === 'popup' || screenshot === 'toast') {
    await matchOverlayScreenshot(screenshot, canvas, context.id);
    return;
  }
  // Layout observers (a scrollbar thumb sizing itself) settle a frame or two after the last interaction.
  await nextFrame();
  await nextFrame();
  // The canvas fills the viewport; shrink it so the reference image holds only the story.
  canvas.style.width = 'fit-content';
  canvas.style.height = 'fit-content';
  try {
    await expect.element(page.elementLocator(canvas)).toMatchScreenshot(context.id);
  } finally {
    canvas.style.removeProperty('width');
    canvas.style.removeProperty('height');
  }
}

/**
 * The day the committed screenshots show as today. A calendar marks the current date, so tests pin it;
 * the Storybook a person opens keeps the real date.
 */
const SCREENSHOT_TODAY = '2026-12-24T12:00:00';

const pinToday: NonNullable<Preview['beforeEach']> = async () => {
  if (import.meta.env.MODE !== 'test') return undefined;
  const { vi } = await import('vitest');
  // Without fake timers this replaces `Date` only; timers and animation frames keep running.
  vi.setSystemTime(new Date(SCREENSHOT_TODAY));
  return () => { vi.useRealTimers(); };
};

const preview: Preview = {
  decorators: [withAppearance, withIconPack, storyLayoutDecorator],
  beforeEach: pinToday,
  afterEach: matchScreenshot,
  initialGlobals: INITIAL_APPEARANCE,
  parameters: { layout: 'centered', docs: { container: ThemedDocsContainer, page: ComponentDocsPage } },
};

export default preview;
