import type { Decorator } from '@storybook/react-vite';

/** Fixed story widths. The centered layout wraps stories in a shrink-to-fit box, so a percentage collapses. */
const STORY_WIDTHS = { sm: '13.5rem', md: '20rem', lg: '32rem' } as const;

type StoryWidth = keyof typeof STORY_WIDTHS;

function isStoryWidth(value: unknown): value is StoryWidth {
  return typeof value === 'string' && Object.hasOwn(STORY_WIDTHS, value);
}

/**
 * The one layout wrapper, registered globally in `.storybook/preview.tsx`. It always pads the story, so focus halos
 * and shadows stay inside the screenshot. Set `parameters: { storyWidth }` (`sm`, `md` or `lg`) for content that sizes
 * from its container; without it the story shrinks to fit.
 */
export const storyLayoutDecorator: Decorator = (Story, { parameters }) => {
  const requested: unknown = parameters.storyWidth;
  const width = isStoryWidth(requested) ? STORY_WIDTHS[requested] : undefined;

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={width === undefined ? undefined : { width, maxWidth: '100vw' }}>
        <Story />
      </div>
    </div>
  );
};
