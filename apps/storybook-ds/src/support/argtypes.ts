/** Box props that Grid, Flex and Stack inherit. Their story files hide them from the docs table (skill rule 2). */
const BOX_PROPS = [
  'tone', 'emphasis', 'variant', 'width', 'height', 'radius', 'radiusTop', 'radiusBottom', 'radiusStart', 'radiusEnd',
  'radiusTopStart', 'radiusTopEnd', 'radiusBottomStart', 'radiusBottomEnd', 'shadow', 'flex', 'p', 'px', 'py', 'pt',
  'pb', 'ps', 'pe', 'bleed', 'bordered', 'borderWidth', 'borderType',
] as const;

/** `argTypes` entries that hide the inherited Box props; spread first, then override the ones a file documents. */
export const hiddenBoxArgTypes: Record<string, { table: { disable: boolean } }> = Object.fromEntries(
  BOX_PROPS.map((name) => [name, { table: { disable: true } }]),
);
