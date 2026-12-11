import type { Box } from '../components/box';

/** The width of a field-like control: `hug` fits its content, or a step of the box size scale (`full` is 100%). */
type FieldWidth = 'hug' | Box.Size;

export type { FieldWidth };
