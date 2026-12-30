import type { Appearance, AppearanceKey } from '@workspace/ds/appearance';

export type Radius = 'small' | 'default' | 'large' | 'pill';

export const RADIUS_OPTIONS = [
  { value: 'small', label: 'Small' },
  { value: 'default', label: 'Default' },
  { value: 'large', label: 'Large' },
  { value: 'pill', label: 'Pill' },
] as const satisfies readonly { value: Radius, label: string }[];

type RadiusKey = Extract<AppearanceKey, 'surfaceRadius' | 'controlRadius'>;

/** The two radius axes each choice stands for. A surface has no `pill`, so it takes `large`. */
const RADIUS_AXES: Readonly<Record<Radius, Readonly<Record<RadiusKey, string | undefined>>>> = {
  small: { surfaceRadius: 'small', controlRadius: 'small' },
  default: { surfaceRadius: undefined, controlRadius: undefined },
  large: { surfaceRadius: 'large', controlRadius: 'large' },
  pill: { surfaceRadius: 'large', controlRadius: 'pill' },
};

export function toRadiusChange(radius: Radius): Readonly<Record<RadiusKey, string | undefined>> {
  return RADIUS_AXES[radius];
}

/** The choice the stored axes match, or `null` for a mix no choice stands for. */
export function findRadius(appearance: Appearance): Radius | null {
  const match = RADIUS_OPTIONS.find(({ value }) => {
    const axes = RADIUS_AXES[value];
    return appearance.surfaceRadius === axes.surfaceRadius
      && appearance.controlRadius === axes.controlRadius;
  });
  return match?.value ?? null;
}
