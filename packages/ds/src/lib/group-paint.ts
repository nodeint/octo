/**
 * Paint of a group: a group's `variant` is a preset name for one paint.
 * The group root carries `data-tone` and `data-emphasis`, and the group's own stylesheet hands the resulting
 * paint slots to the actions or fields inside as --group-*. The CSS sets live in styles/theme/emphasis.css.
 */
import type { SurfaceEmphasis, SurfaceTone } from './paint';

type GroupVariant = 'outline' | 'secondary' | 'ghost' | 'field' | 'inset'
type GroupFieldVariant = GroupVariant | 'field'

interface GroupPaint {
  /** The `data-tone` of the group root. */
  readonly tone?: SurfaceTone
  /** The `data-emphasis` of the group root; `control-field` paints the root from the field tokens of the emphasis. */
  readonly emphasis?: SurfaceEmphasis
  /** The `data-bordered` flag of the group root. */
  readonly bordered: boolean
}

const GROUP_PRESETS: Record<GroupFieldVariant, GroupPaint> = {
  outline: { tone: 'base', emphasis: 'control-ghost', bordered: true },
  secondary: { tone: 'base', emphasis: 'control-soft', bordered: false },
  ghost: { tone: 'base', emphasis: 'control-ghost', bordered: false },
  field: { tone: 'base', emphasis: 'control-field', bordered: true },
  inset: { tone: 'base', emphasis: 'control-inset', bordered: true },
};

/** Resolve a group variant preset to the `data-tone`, `data-emphasis` and `data-bordered` its root carries. */
function resolveGroupPaint(variant: GroupFieldVariant): Readonly<GroupPaint> {
  return GROUP_PRESETS[variant];
}

export { resolveGroupPaint };
export type { GroupFieldVariant, GroupVariant };
