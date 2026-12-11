/**
 * The flex item sizing of an element inside a flex container, written as `data-box-flex` (styles/recipes/box.css).
 * `grow` grows from the content size; a number shares the free space by that weight from a zero basis.
 * `fill` takes the free space like `1`, and shrinks below its content size, so a text column can truncate.
 */
type FlexItem = 'grow' | 'fill' | '1' | '2' | '3' | '4'

export type { FlexItem };
