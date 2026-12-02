import type { Media } from '@workspace/ds/components';

type SwatchTone = NonNullable<React.ComponentProps<typeof Media>['tone']>;

/** The semantic tones every paint-taking component accepts. */
export const SEMANTIC_TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const satisfies readonly SwatchTone[];

/** The swatch tones, in the order of the design system's `SwatchTone` type. */
export const SWATCH_TONES = [
  'tomato', 'ruby', 'crimson', 'pink', 'plum', 'purple', 'violet', 'iris', 'indigo', 'blue', 'cyan', 'jade',
  'grass', 'bronze', 'gold', 'brown', 'orange', 'yellow', 'lime', 'mint', 'gray', 'mauve', 'slate', 'sage',
  'olive', 'sand',
] as const satisfies readonly SwatchTone[];
