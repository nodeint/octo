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
  readonly menu: 'appearance' | 'font';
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
    label: 'Font',
    dataset: 'appearanceFont',
    options: [DEFAULT_OPTION, 'system-ui', 'georgia', 'menlo'],
    menu: 'font',
  },
  {
    key: 'weight',
    label: 'Weight',
    dataset: 'appearanceWeight',
    options: [DEFAULT_OPTION, 'regular'],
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
    key: 'layout',
    label: 'Layout',
    dataset: 'appearanceLayout',
    options: [DEFAULT_OPTION, 'compact', 'airy'],
    menu: 'appearance',
  },
] as const satisfies readonly AppearanceAxis[];

export const INITIAL_APPEARANCE: Readonly<Record<string, string>> = {
  theme: 'light',
  primary: DEFAULT_OPTION,
  base: DEFAULT_OPTION,
  font: DEFAULT_OPTION,
  weight: DEFAULT_OPTION,
  glass: DEFAULT_OPTION,
  layout: DEFAULT_OPTION,
};
