import type { Media } from '@workspace/ds/components';

type SwatchTone = NonNullable<React.ComponentProps<typeof Media>['tone']>;

/** The semantic tones every paint-taking component accepts. */
export const SEMANTIC_TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const satisfies readonly SwatchTone[];

/** The swatch tones, in the order of the design system's `SwatchTone` type. */
export const SWATCH_TONES = [
  'orange', 'yellow', 'lime', 'emerald', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
  'slate', 'gray', 'neutral', 'zinc', 'stone', 'mauve', 'olive', 'mist', 'taupe',
] as const satisfies readonly SwatchTone[];
