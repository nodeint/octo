import { APPEARANCE_AXES as DS_AXES, type AppearanceKey } from '@workspace/ds/appearance';

/** The default option removes the `data-appearance-*` attribute. */
export const DEFAULT_OPTION = 'default';

export type AppearanceAxis = {
  /** Storybook global that holds the selected value. */
  readonly key: string;
  readonly label: string;
  /** Attribute on `document.documentElement`; `null` for the theme, which is a class. */
  readonly attribute: string | null;
  readonly options: readonly string[];
  /** Toolbar dropdown that lists the axis. */
  readonly menu: 'appearance' | 'font' | 'layout';
};

/** The toolbar dropdown of each design system axis. */
const MENUS: Readonly<Record<AppearanceKey, AppearanceAxis['menu']>> = {
  primary: 'appearance',
  base: 'appearance',
  font: 'font',
  weight: 'font',
  size: 'font',
  headingFont: 'font',
  headingWeight: 'font',
  headingSize: 'font',
  monoFont: 'font',
  controlHeight: 'layout',
  controlPadding: 'layout',
  controlGap: 'layout',
  layoutSpacing: 'layout',
  surfaceWidth: 'layout',
  overlayWidth: 'layout',
  surfaceRadius: 'layout',
  controlRadius: 'layout',
  shadow: 'layout',
  ringOutline: 'layout',
  ringHalo: 'layout',
  ringOffset: 'layout',
  ringColor: 'layout',
};

export const APPEARANCE_AXES: readonly AppearanceAxis[] = [
  { key: 'theme', label: 'Theme', attribute: null, options: ['light', 'dark'], menu: 'appearance' },
  ...DS_AXES.map((axis) => ({
    key: axis.key,
    label: axis.label,
    attribute: axis.attribute,
    options: [DEFAULT_OPTION, ...axis.values],
    menu: MENUS[axis.key],
  })),
];

export const INITIAL_APPEARANCE: Readonly<Record<string, string>> = {
  theme: 'light',
  primary: DEFAULT_OPTION,
  base: DEFAULT_OPTION,
  font: DEFAULT_OPTION,
  weight: DEFAULT_OPTION,
  size: DEFAULT_OPTION,
  headingFont: DEFAULT_OPTION,
  headingWeight: DEFAULT_OPTION,
  headingSize: DEFAULT_OPTION,
  monoFont: DEFAULT_OPTION,
  controlHeight: DEFAULT_OPTION,
  controlPadding: DEFAULT_OPTION,
  controlGap: DEFAULT_OPTION,
  layoutSpacing: DEFAULT_OPTION,
  surfaceWidth: DEFAULT_OPTION,
  overlayWidth: DEFAULT_OPTION,
  surfaceRadius: DEFAULT_OPTION,
  controlRadius: DEFAULT_OPTION,
  shadow: DEFAULT_OPTION,
  ringOutline: DEFAULT_OPTION,
  ringHalo: DEFAULT_OPTION,
  ringOffset: DEFAULT_OPTION,
  ringColor: DEFAULT_OPTION,
};
