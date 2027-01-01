import type { Appearance, AppearanceKey } from '@workspace/ds/appearance';

export const GROUPS = [
  { id: 'color', label: 'Color' },
  { id: 'type', label: 'Type' },
  { id: 'shape', label: 'Shape' },
  { id: 'effects', label: 'Effects' },
  { id: 'focus', label: 'Focus' },
] as const;

export type GroupId = (typeof GROUPS)[number]['id'];

/** The sections of the Type group, in the order they show. */
export const TYPE_SECTIONS = [
  { id: 'heading', label: 'Heading' },
  { id: 'content', label: 'Content' },
  { id: 'mono', label: 'Mono' },
] as const;

export type TypeSectionId = (typeof TYPE_SECTIONS)[number]['id'];

/** The sections of the Shape group, in the order they show. */
export const SHAPE_SECTIONS = [
  { id: 'control', label: 'Control' },
  { id: 'layout', label: 'Layout' },
] as const;

export type ShapeSectionId = (typeof SHAPE_SECTIONS)[number]['id'];

/** A section of a group that shows its axes in an accordion. */
export type SectionId = TypeSectionId | ShapeSectionId;

export type AxisSetting = Readonly<{
  group: GroupId
  /** The section of the Type or Shape group that holds the axis. */
  section?: SectionId
  label: string
  /** The control that edits the axis. Default: a toggle group. `slider` steps through the options in order. */
  control?: 'slider'
  /** Names the option that leaves the axis unset. Default `Default`. */
  defaultLabel?: string
  /** The position of that option among the values, so a scale stays in order. Default first. */
  defaultAt?: number
}>;

/** How the panel shows each axis. A new design system axis fails the typecheck until it is listed here. */
export const AXIS_SETTINGS: Readonly<Record<AppearanceKey, AxisSetting>> = {
  primary: { group: 'color', label: 'Primary color' },
  base: { group: 'color', label: 'Base color' },
  font: { group: 'type', section: 'content', label: 'Content font', defaultLabel: 'Inter' },
  weight: { group: 'type', section: 'content', label: 'Content weight', defaultAt: 1 },
  size: { group: 'type', section: 'content', label: 'Content size', defaultAt: 1 },
  headingFont: { group: 'type', section: 'heading', label: 'Heading font', defaultLabel: 'Same as content' },
  headingWeight: { group: 'type', section: 'heading', label: 'Heading weight', defaultAt: 1 },
  headingSize: { group: 'type', section: 'heading', label: 'Heading size', defaultAt: 1 },
  monoFont: { group: 'type', section: 'mono', label: 'Mono font' },
  controlHeight: { group: 'shape', section: 'control', control: 'slider', label: 'Control height', defaultAt: 2 },
  controlPadding: { group: 'shape', section: 'control', control: 'slider', label: 'Control padding', defaultAt: 2 },
  controlGap: { group: 'shape', section: 'control', control: 'slider', label: 'Control gap', defaultAt: 2 },
  controlRadius: { group: 'shape', section: 'control', control: 'slider', label: 'Control radius', defaultAt: 2 },
  controlBorder: { group: 'shape', section: 'control', label: 'Control border' },
  layoutSpacing: { group: 'shape', section: 'layout', control: 'slider', label: 'Layout spacing', defaultAt: 2 },
  surfaceWidth: { group: 'shape', section: 'layout', control: 'slider', label: 'Surface width', defaultAt: 2 },
  overlayWidth: { group: 'shape', section: 'layout', control: 'slider', label: 'Overlay width', defaultAt: 2 },
  surfaceRadius: { group: 'shape', section: 'layout', control: 'slider', label: 'Surface radius', defaultAt: 2 },
  surfaceBorder: { group: 'shape', section: 'layout', label: 'Surface border' },
  separatorBorder: { group: 'shape', section: 'layout', label: 'Separator border' },
  shadow: { group: 'effects', label: 'Shadow', defaultAt: 1 },
  ringOutline: { group: 'focus', label: 'Outline' },
  ringHalo: { group: 'focus', label: 'Halo', defaultAt: 2 },
  ringOffset: { group: 'focus', label: 'Offset' },
  ringColor: { group: 'focus', label: 'Color', defaultLabel: 'Primary' },
};

/** The option of an axis that has no value of its own for the default look. */
export const UNSET = 'default';

export type Option = Readonly<{ value: string, label: string }>;

function toLabel(value: string): string {
  if (value === 'system-ui') {
    return 'System';
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** The options of an axis. `defaultValue` is the value that already stands for the default look, if there is one. */
export function listOptions(
  values: readonly string[],
  setting: Pick<AxisSetting, 'defaultAt' | 'defaultLabel'>,
  defaultValue?: string,
): readonly Option[] {
  const options = values.map((value) => ({ value, label: toLabel(value) }));
  if (defaultValue === undefined) {
    options.splice(setting.defaultAt ?? 0, 0, { value: UNSET, label: setting.defaultLabel ?? 'Default' });
  }
  return options;
}

/** The value to store for a picked option: the default look is stored as no value. */
export function toStored(option: string, defaultValue: string = UNSET): string | undefined {
  return option === defaultValue ? undefined : option;
}

export function listGroupKeys(
  group: GroupId,
  settings: Readonly<Record<AppearanceKey, AxisSetting>>,
): readonly AppearanceKey[] {
  const isInGroup = (key: string): key is AppearanceKey => Object.entries(settings)
    .some(([axisKey, setting]) => axisKey === key && setting.group === group);
  return Object.keys(settings).filter(isInGroup);
}

export function listSectionKeys(
  section: SectionId,
  settings: Readonly<Partial<Record<AppearanceKey, AxisSetting>>>,
): readonly AppearanceKey[] {
  const isInSection = (key: string): key is AppearanceKey => Object.entries(settings)
    .some(([axisKey, setting]) => axisKey === key && setting.section === section);
  return Object.keys(settings).filter(isInSection);
}

export function hasChanges(appearance: Appearance, keys: readonly AppearanceKey[]): boolean {
  return keys.some((key) => appearance[key] !== undefined);
}

/** A change that returns the given axes to the default. */
export function clearAxes(keys: readonly AppearanceKey[]): Partial<Record<AppearanceKey, undefined>> {
  return Object.fromEntries(keys.map((key) => [key, undefined]));
}

/** Without a halo or a gap, focus on a solid control is barely visible and a focused invalid field looks idle. */
export function hasWeakFocusRing(appearance: Appearance): boolean {
  return appearance.ringHalo === 'none' && appearance.ringOffset !== 'gap';
}
