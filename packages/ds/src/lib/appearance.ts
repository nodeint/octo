import {
  amber,
  blue,
  bronze,
  brown,
  crimson,
  cyan,
  gold,
  grass,
  gray,
  green,
  indigo,
  iris,
  jade,
  lime,
  mauve,
  mint,
  olive,
  orange,
  pink,
  plum,
  purple,
  red,
  ruby,
  sage,
  sand,
  sky,
  slate,
  teal,
  tomato,
  violet,
  yellow,
} from '@radix-ui/colors';

type AxisDefinition = Readonly<{
  key: string
  /** The attribute on the root element that selects a value. */
  attribute: `data-appearance-${string}`
  label: string
  /** The values the stylesheets of `styles/appearance/` declare. Without the attribute the default look applies. */
  values: readonly string[]
  /** The value that looks the same as no attribute, where the list holds one. */
  defaultValue?: string
  /**
   * Other root attributes a value sets with it: `value → attribute → string` sets it, `null` removes it. An attribute
   * of the axis that a value leaves out is removed.
   */
  companions?: Readonly<Record<string, Readonly<Record<string, string | null>>>>
}>

/** What a base color turns on: its tone (`data-tone`), and the theme extension of the same name, or none. */
type BaseColorTone = Readonly<{ tone: string, extension: string | null }>

const BASE_COLOR_TONES = {
  gray: { tone: 'gray', extension: null },
  mauve: { tone: 'mauve', extension: null },
  slate: { tone: 'slate', extension: null },
  sage: { tone: 'sage', extension: null },
  olive: { tone: 'olive', extension: null },
  sand: { tone: 'sand', extension: null },
  glass: { tone: 'glass', extension: 'glass' },
} as const satisfies Readonly<Record<string, BaseColorTone>>;

/** The companions of the base axis: each base color's `data-tone` and `data-theme-extension`. */
const BASE_COLOR_COMPANIONS = Object.fromEntries(
  Object.entries<BaseColorTone>(BASE_COLOR_TONES).map(([base, { tone, extension }]) => [
    base,
    { 'data-tone': tone, 'data-theme-extension': extension },
  ]),
);

/** The appearance axes of the design system, one entry for each `data-appearance-*` attribute. */
const APPEARANCE_AXES = [
  {
    key: 'primary',
    attribute: 'data-appearance-primary',
    label: 'Primary',
    values: [
      'teal', 'tomato', 'red', 'ruby', 'crimson', 'pink', 'plum', 'purple', 'violet', 'iris', 'indigo',
      'blue', 'sky', 'cyan', 'jade', 'green', 'grass', 'lime', 'mint', 'yellow', 'amber', 'orange',
      'bronze', 'gold', 'brown',
    ],
    defaultValue: 'teal',
  },
  {
    key: 'base',
    attribute: 'data-appearance-base',
    label: 'Base',
    values: Object.keys(BASE_COLOR_TONES),
    defaultValue: 'gray',
    companions: BASE_COLOR_COMPANIONS,
  },
  {
    key: 'font',
    attribute: 'data-appearance-font',
    label: 'Content font',
    values: ['system-ui', 'georgia', 'menlo'],
  },
  {
    key: 'weight',
    attribute: 'data-appearance-weight',
    label: 'Content weight',
    values: ['light', 'regular'],
  },
  {
    key: 'size',
    attribute: 'data-appearance-size',
    label: 'Content size',
    values: ['small', 'large'],
  },
  {
    key: 'headingFont',
    attribute: 'data-appearance-heading-font',
    label: 'Heading font',
    values: ['inter', 'system-ui', 'georgia', 'menlo'],
  },
  {
    key: 'headingWeight',
    attribute: 'data-appearance-heading-weight',
    label: 'Heading weight',
    values: ['light', 'regular'],
  },
  {
    key: 'headingSize',
    attribute: 'data-appearance-heading-size',
    label: 'Heading size',
    values: ['small', 'large'],
  },
  {
    key: 'monoFont',
    attribute: 'data-appearance-mono-font',
    label: 'Mono font',
    values: ['menlo', 'consolas', 'courier'],
  },
  {
    key: 'controlHeight',
    attribute: 'data-appearance-control-height',
    label: 'Control height',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'controlPadding',
    attribute: 'data-appearance-control-padding',
    label: 'Control padding',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'controlGap',
    attribute: 'data-appearance-control-gap',
    label: 'Control gap',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'layoutSpacing',
    attribute: 'data-appearance-layout-spacing',
    label: 'Layout spacing',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'surfaceWidth',
    attribute: 'data-appearance-surface-width',
    label: 'Surface width',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'overlayWidth',
    attribute: 'data-appearance-overlay-width',
    label: 'Overlay width',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'surfaceRadius',
    attribute: 'data-appearance-surface-radius',
    label: 'Surface radius',
    values: ['smallest', 'smaller', 'larger', 'largest'],
  },
  {
    key: 'controlRadius',
    attribute: 'data-appearance-control-radius',
    label: 'Control radius',
    values: ['smallest', 'smaller', 'larger', 'largest', 'pill'],
  },
  {
    key: 'controlBorder',
    attribute: 'data-appearance-control-border',
    label: 'Control border',
    values: ['thin', 'thick'],
    defaultValue: 'thin',
  },
  {
    key: 'surfaceBorder',
    attribute: 'data-appearance-surface-border',
    label: 'Surface border',
    values: ['thin', 'thick'],
    defaultValue: 'thin',
  },
  {
    key: 'separatorBorder',
    attribute: 'data-appearance-separator-border',
    label: 'Separator border',
    values: ['thin', 'thick'],
    defaultValue: 'thin',
  },
  {
    key: 'shadow',
    attribute: 'data-appearance-shadow',
    label: 'Shadow',
    values: ['flat', 'soft'],
  },
  {
    key: 'ringOutline',
    attribute: 'data-appearance-ring-outline',
    label: 'Ring outline',
    values: ['thick'],
  },
  {
    key: 'ringHalo',
    attribute: 'data-appearance-ring-halo',
    label: 'Ring halo',
    values: ['none', 'thin', 'wide'],
  },
  {
    key: 'ringOffset',
    attribute: 'data-appearance-ring-offset',
    label: 'Ring offset',
    values: ['gap'],
  },
  {
    key: 'ringColor',
    attribute: 'data-appearance-ring-color',
    label: 'Ring color',
    values: ['neutral'],
  },
] as const satisfies readonly AxisDefinition[];

type AppearanceAxis = (typeof APPEARANCE_AXES)[number];
type AppearanceKey = AppearanceAxis['key'];
/** The picked values; an axis left out keeps the default look. */
type Appearance = Readonly<Partial<Record<AppearanceKey, string>>>;

/** The solid step of each hue, for a control that picks a color. It is the same in light and dark. */
const APPEARANCE_SWATCHES = {
  primary: {
    teal: teal.teal9,
    tomato: tomato.tomato9,
    red: red.red9,
    ruby: ruby.ruby9,
    crimson: crimson.crimson9,
    pink: pink.pink9,
    plum: plum.plum9,
    purple: purple.purple9,
    violet: violet.violet9,
    iris: iris.iris9,
    indigo: indigo.indigo9,
    blue: blue.blue9,
    sky: sky.sky9,
    cyan: cyan.cyan9,
    jade: jade.jade9,
    green: green.green9,
    grass: grass.grass9,
    lime: lime.lime9,
    mint: mint.mint9,
    yellow: yellow.yellow9,
    amber: amber.amber9,
    orange: orange.orange9,
    bronze: bronze.bronze9,
    gold: gold.gold9,
    brown: brown.brown9,
  },
  base: {
    gray: gray.gray9,
    mauve: mauve.mauve9,
    slate: slate.slate9,
    sage: sage.sage9,
    olive: olive.olive9,
    sand: sand.sand9,
    glass: '#d6dcea',
  },
} as const;

export { APPEARANCE_AXES, APPEARANCE_SWATCHES, BASE_COLOR_TONES };
export type { Appearance, AppearanceAxis, AppearanceKey };
