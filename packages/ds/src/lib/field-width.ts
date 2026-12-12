import type { Box } from '../components/box';

/** The width of a field-like control: `hug` fits its content, or a step of the `--surface-w-*` scale or `full`. */
type FieldWidth = 'hug' | Box.Width;

export type { FieldWidth };
