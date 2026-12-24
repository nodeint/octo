/** The default option removes the `data-appearance-*` attribute. */
export const DEFAULT_OPTION = 'default';

export type AppearanceAxis = {
  /** Storybook global that holds the selected value. */
  readonly key: string;
  readonly label: string;
  /** Property on `document.documentElement.dataset`; `null` for the theme, which is a class. */
  readonly dataset: string | null;
  readonly options: readonly string[];
  /** Toolbar dropdown that lists the axis. */
  readonly menu: 'appearance' | 'font' | 'layout';
};

export const APPEARANCE_AXES = [
  { key: 'theme', label: 'Theme', dataset: null, options: ['light', 'dark'], menu: 'appearance' },
  {
    key: 'primary',
    label: 'Primary',
    dataset: 'appearancePrimary',
    options: [
      DEFAULT_OPTION, 'teal', 'tomato', 'red', 'ruby', 'crimson', 'pink', 'plum', 'purple', 'violet', 'iris',
      'indigo', 'blue', 'sky', 'cyan', 'jade', 'green', 'grass', 'lime', 'mint', 'yellow', 'amber', 'orange',
      'bronze', 'gold', 'brown',
    ],
    menu: 'appearance',
  },
  {
    key: 'base',
    label: 'Base',
    dataset: 'appearanceBase',
    options: [
      DEFAULT_OPTION, 'gray', 'mauve', 'slate', 'sage', 'olive', 'sand',
    ],
    menu: 'appearance',
  },
  {
    key: 'font',
    label: 'Content font',
    dataset: 'appearanceFont',
    options: [DEFAULT_OPTION, 'system-ui', 'georgia', 'menlo'],
    menu: 'font',
  },
  {
    key: 'weight',
    label: 'Content weight',
    dataset: 'appearanceWeight',
    options: [DEFAULT_OPTION, 'light', 'regular'],
    menu: 'font',
  },
  {
    key: 'size',
    label: 'Content size',
    dataset: 'appearanceSize',
    options: [DEFAULT_OPTION, 'small', 'large'],
    menu: 'font',
  },
  {
    key: 'headingFont',
    label: 'Heading font',
    dataset: 'appearanceHeadingFont',
    options: [DEFAULT_OPTION, 'inter', 'system-ui', 'georgia', 'menlo'],
    menu: 'font',
  },
  {
    key: 'headingWeight',
    label: 'Heading weight',
    dataset: 'appearanceHeadingWeight',
    options: [DEFAULT_OPTION, 'light', 'regular'],
    menu: 'font',
  },
  {
    key: 'headingSize',
    label: 'Heading size',
    dataset: 'appearanceHeadingSize',
    options: [DEFAULT_OPTION, 'small', 'large'],
    menu: 'font',
  },
  {
    key: 'monoFont',
    label: 'Mono font',
    dataset: 'appearanceMonoFont',
    options: [DEFAULT_OPTION, 'menlo', 'consolas', 'courier'],
    menu: 'font',
  },
  {
    key: 'glass',
    label: 'Glass',
    dataset: 'appearanceGlass',
    options: [DEFAULT_OPTION, 'soft', 'strong', 'off'],
    menu: 'appearance',
  },
  {
    key: 'space',
    label: 'Space',
    dataset: 'appearanceSpace',
    options: [DEFAULT_OPTION, 'compact', 'airy'],
    menu: 'layout',
  },
  {
    key: 'surfaceRadius',
    label: 'Surface radius',
    dataset: 'appearanceSurfaceRadius',
    options: [DEFAULT_OPTION, 'small', 'large'],
    menu: 'layout',
  },
  {
    key: 'actionRadius',
    label: 'Action radius',
    dataset: 'appearanceActionRadius',
    options: [DEFAULT_OPTION, 'small', 'large', 'pill'],
    menu: 'layout',
  },
  {
    key: 'fieldRadius',
    label: 'Field radius',
    dataset: 'appearanceFieldRadius',
    options: [DEFAULT_OPTION, 'small', 'large', 'pill'],
    menu: 'layout',
  },
  {
    key: 'shadow',
    label: 'Shadow',
    dataset: 'appearanceShadow',
    options: [DEFAULT_OPTION, 'flat', 'soft'],
    menu: 'layout',
  },
  {
    key: 'ringOutline',
    label: 'Ring outline',
    dataset: 'appearanceRingOutline',
    options: [DEFAULT_OPTION, 'thick'],
    menu: 'layout',
  },
  {
    key: 'ringHalo',
    label: 'Ring halo',
    dataset: 'appearanceRingHalo',
    options: [DEFAULT_OPTION, 'none', 'thin', 'wide'],
    menu: 'layout',
  },
  {
    key: 'ringOffset',
    label: 'Ring offset',
    dataset: 'appearanceRingOffset',
    options: [DEFAULT_OPTION, 'gap'],
    menu: 'layout',
  },
  {
    key: 'ringColor',
    label: 'Ring color',
    dataset: 'appearanceRingColor',
    options: [DEFAULT_OPTION, 'neutral'],
    menu: 'layout',
  },
] as const satisfies readonly AppearanceAxis[];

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
  glass: DEFAULT_OPTION,
  space: DEFAULT_OPTION,
  surfaceRadius: DEFAULT_OPTION,
  actionRadius: DEFAULT_OPTION,
  fieldRadius: DEFAULT_OPTION,
  shadow: DEFAULT_OPTION,
  ringOutline: DEFAULT_OPTION,
  ringHalo: DEFAULT_OPTION,
  ringOffset: DEFAULT_OPTION,
  ringColor: DEFAULT_OPTION,
};
