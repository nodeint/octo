import type { BoxSize } from '../components/box/Box';

/** The width of a field-like control: `hug` fits its content, or a step of the box size scale (`full` is 100%). */
type FieldWidth = 'hug' | BoxSize;

export type { FieldWidth };
