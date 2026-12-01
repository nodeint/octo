/**
 * Paint of a group: a group's `variant` is a preset name for one paint.
 * The group root carries `data-paint`, and styles/recipes/group.css hands the resulting
 * --variant-* slots to the actions and fields inside as --group-*. The CSS sets live in styles/variants/.
 */
import type { PaintName } from '@workspace/ds';

type GroupVariant = 'outline' | 'secondary' | 'ghost'
type GroupFieldVariant = GroupVariant | 'field'

interface GroupPaint {
  /** The `data-paint` value of the group root; none for `field`, which paints from the --field-* tokens. */
  readonly paint?: PaintName
  /** The `data-bordered` flag of the group root. */
  readonly bordered: boolean
}

const GROUP_PRESETS: Record<GroupFieldVariant, GroupPaint> = {
  outline: { paint: 'base-ghost', bordered: true },
  secondary: { paint: 'base-solid-subtle', bordered: false },
  ghost: { paint: 'base-ghost', bordered: false },
  field: { bordered: false },
};

/** Resolve a group variant preset to the `data-paint` value and `data-bordered` flag its root carries. */
function resolveGroupPaint(variant: GroupFieldVariant): Readonly<GroupPaint> {
  return GROUP_PRESETS[variant];
}

export { resolveGroupPaint };
export type { GroupFieldVariant, GroupVariant };
