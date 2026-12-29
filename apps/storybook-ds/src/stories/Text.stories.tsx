import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { expect } from 'storybook/test';

import { Captioned } from '../support/matrix';

const ROLES = [
  'display', 'title-lg', 'title-md', 'title-sm', 'subtitle', 'body-lg', 'body', 'body-sm',
  'label', 'label-sm', 'action', 'action-sm', 'description', 'caption', 'code', 'field',
] as const satisfies readonly Text.Role[];

const ROLE_GROUPS: readonly { name: string; roles: readonly Text.Role[] }[] = [
  { name: 'Heading', roles: ['display', 'title-lg', 'title-md', 'title-sm', 'subtitle'] },
  { name: 'Body', roles: ['body-lg', 'body', 'body-sm'] },
  { name: 'Label and action', roles: ['label', 'label-sm', 'action', 'action-sm'] },
  { name: 'Support', roles: ['description', 'caption'] },
  { name: 'Code and field', roles: ['code', 'field'] },
];

const ALIGNS = ['start', 'center', 'end'] as const;
const LINE_HEIGHTS = { none: 1, tight: 1.25, snug: 1.375, normal: 1.5, relaxed: 1.625 } as const;
const LINE_HEIGHT_STEPS = ['none', 'tight', 'snug', 'normal', 'relaxed'] as const satisfies readonly (keyof typeof LINE_HEIGHTS)[];
const LINE_HEIGHT_COPY = 'The quick brown fox jumps over the lazy dog while the sun sets slowly behind the distant hills.';
const OVERFLOWS = ['truncate', 'clamp-1', 'clamp-2', 'clamp-3', 'break', 'pre', 'no-wrap'] as const;

const LONG = 'The quick brown fox jumps over the lazy dog while the sun sets slowly behind the distant hills. '
  + 'Meanwhile the river keeps running past the old stone bridge, and the village bells ring out across the quiet '
  + 'valley as evening settles over the fields and the first stars appear in the darkening sky.';

const OVERFLOW_COPY: Partial<Record<(typeof OVERFLOWS)[number], string>> = {
  pre: 'First line\nSecond line\n  Indented third line',
  break: 'Averyveryveryveryverylongunbrokentokenthatdoesnotfitinthebox',
};


const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [undefined, ...ROLES],
      description: 'The text role: size, weight, leading, family, and color come from it. Left unset, the text inherits.',
    },
    align: { control: 'inline-radio', options: [undefined, ...ALIGNS], description: 'Text alignment.' },
    lineHeight: {
      control: 'select',
      options: [undefined, ...LINE_HEIGHT_STEPS],
      description: 'The line height step. Left unset, the text keeps the leading of its role.',
    },
    overflow: {
      control: 'select',
      options: [undefined, ...OVERFLOWS],
      description: 'How long text behaves when it does not fit.',
    },
    tone: {
      control: 'select',
      options: [undefined, 'base', 'primary', 'destructive', 'success', 'warning', 'info'],
      description: 'The color family of the text. Left unset, the text keeps the color it inherits.',
    },
    emphasis: {
      control: 'inline-radio',
      options: [undefined, 'strong', 'subtle', 'muted'],
      description: 'The color level within the tone, or within the inherited paint when `tone` is unset.',
    },
    italic: { control: 'boolean', description: 'Italic text.' },
    numeric: { control: 'boolean', description: 'Tabular figures for columns of numbers.' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Typography for one run of text. Use it for any text that should follow the type roles; use a plain element',
          'when the text should inherit everything. `variant` picks a type role (size, weight, leading, family and,',
          'for some roles, color).',
          '',
          '- Without `variant` the text inherits its font and color from the parent.',
          '- It renders a `span`; pass `render` (for example `render={<h1 />}`) to pick the element that fits the meaning.',
          '- `label-sm` is muted, `description` and `caption` are subtle; the other roles keep the inherited color.',
          '- The `overflow` modes need a bounded width: `truncate`, `clamp-*` and `no-wrap` have nothing to cut',
          '  in a box that grows with its text.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The computed color of a CSS color value, resolved the way the browser paints it. */

export const Demo: Story = {
  parameters: { docs: { description: { story: 'Text with the body role and controls for its role, alignment and overflow, where the check asserts the rendered element.' } } },
  args: { variant: 'body', children: 'Text sets the type role of a run of text.' },
  play: async ({ canvas }) => {
    const text = canvas.getByText('Text sets the type role of a run of text.');
    await expect(text.tagName).toBe('SPAN');
    await expect(text).toHaveAttribute('data-text', 'root');
    await expect(text).toHaveAttribute('data-text', 'root');
    await expect(text).toHaveAttribute('data-variant', 'body');
  },
};

export const Roles: Story = {
  parameters: { docs: { description: { story: 'Every type role, grouped by use.' } } },
  render: () => (
    <Stack gap="xl">
      {ROLE_GROUPS.map((group) => (
        <Stack key={group.name} gap="sm">
          <Text variant="label-sm">{group.name}</Text>
          {group.roles.map((role) => (
            <Text key={role} variant={role} data-testid={`role-${role}`}>{role}: Pack my box with five dozen liquor jugs</Text>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Alignments: Story = {
  parameters: { docs: { description: { story: 'Every `align` value in left-to-right and right-to-left text.' } } },
  render: () => (
    <Stack gap="lg">
      {(['ltr', 'rtl'] as const).map((dir) => (
        <Box key={dir} dir={dir} style={{ width: '16rem' }}>
          {ALIGNS.map((align) => (
            <Text key={align} align={align} render={<p data-testid={`align-${dir}-${align}`} />}>
              {dir} {align}
            </Text>
          ))}
        </Box>
      ))}
    </Stack>
  ),
};

export const LineHeights: Story = {
  parameters: { docs: { description: { story: 'Every `lineHeight` step on the same wrapping paragraph.' } } },
  render: () => (
    <Stack gap="lg">
      {LINE_HEIGHT_STEPS.map((step) => (
        <Box key={step} style={{ width: '20rem' }}>
          <Text variant="label-sm" render={<div />}>{step} ({LINE_HEIGHTS[step]})</Text>
          <Text variant="body" lineHeight={step} render={<p data-testid={`line-height-${step}`} />}>
            {LINE_HEIGHT_COPY}
          </Text>
        </Box>
      ))}
    </Stack>
  ),
};

export const Overflows: Story = {
  parameters: { docs: { description: { story: 'Every `overflow` mode in a bounded width: truncate, clamp, break, pre and no-wrap.' } } },
  render: () => (
    <Stack gap="lg" style={{ paddingInlineEnd: '12rem' }}>
      {OVERFLOWS.map((overflow) => (
        <Box key={overflow} style={{ width: '14rem' }}>
          <Text variant="label-sm" render={<div />}>{overflow}</Text>
          <Text
            overflow={overflow}
            render={<p data-testid={`overflow-${overflow}`} />}
          >
            {OVERFLOW_COPY[overflow] ?? LONG}
          </Text>
        </Box>
      ))}
    </Stack>
  ),
};

export const Italic: Story = {
  parameters: { docs: { description: { story: 'Italic text next to upright text.' } } },
  args: { italic: true, children: 'Italic text' },
  render: (args) => (
    <Stack gap="sm">
      <Captioned caption="italic"><Text {...args} /></Captioned>
      <Captioned caption="italic unset"><Text>Upright text</Text></Captioned>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const text = canvas.getByText('Italic text');
    await expect(text).toHaveAttribute('data-italic');
  },
};

const FIGURES = ['1,111.11', '8,888.88', '1.00', '1,000,000.00'];

export const Numeric: Story = {
  parameters: { docs: { description: { story: 'Tabular figures keep the digits of a column aligned; the default figures do not.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="2xl">
      {[false, true].map((numeric) => (
        <Stack key={String(numeric)} gap="sm" style={{ width: '9rem' }}>
          <Text variant="label-sm">{numeric ? 'numeric' : 'default'}</Text>
          {FIGURES.map((figure) => (
            <Text
              key={figure}
              numeric={numeric}
              align="end"
              render={<div data-testid={`${numeric ? 'num' : 'plain'}-${figure}`} style={{ width: 'max-content', alignSelf: 'flex-end' }} />}
            >
              {figure}
            </Text>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Colors: Story = {
  parameters: { docs: { description: { story: 'Which roles set a color: `label-sm` is muted, `description` and `caption` are subtle, the rest inherit.' } } },
  render: () => (
    <Stack gap="sm">
      <Text variant="body" data-testid="color-body">Body inherits the parent color</Text>
      <Text variant="label-sm" data-testid="color-label-sm">Label small is muted</Text>
      <Text variant="description" data-testid="color-description">Description is subtle</Text>
      <Text variant="caption" data-testid="color-caption">Caption is subtle</Text>
    </Stack>
  ),
};

const TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const;
const TONE_LEVELS = ['strong', 'subtle', 'muted'] as const;

export const Tones: Story = {
  parameters: { docs: { description: { story: 'Every `tone` at every `emphasis`.' } } },
  render: () => (
    <Stack gap="sm">
      {TONES.map((tone) => (
        <Stack key={tone} orientation="horizontal" gap="xl">
          {TONE_LEVELS.map((level) => (
            <Text key={level} tone={tone} emphasis={level} data-testid={`tone-${tone}-${level}`}>{tone} {level}</Text>
          ))}
        </Stack>
      ))}
      <Text emphasis="muted" data-testid="level-only">emphasis alone keeps the inherited paint</Text>
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const tone of TONES) {
      for (const level of TONE_LEVELS) {
        const text = canvas.getByTestId(`tone-${tone}-${level}`);
        await expect(text).toHaveAttribute('data-tone', tone);
        await expect(text).toHaveAttribute('data-emphasis', level);
      }
    }
    const levelOnly = canvas.getByTestId('level-only');
    await expect(levelOnly).not.toHaveAttribute('data-tone');
  },
};

export const Inherit: Story = {
  parameters: { docs: { description: { story: 'Without a `variant` the text inherits its font size and color from the parent.' } } },
  render: () => (
    <Box data-testid="inherit-parent" style={{ fontSize: '22px', color: 'rgb(200, 30, 60)' }}>
      <Text data-testid="inherit-text">Without a variant the text inherits</Text>
    </Box>
  ),
};

const ELEMENTS = [
  ['h1', 'display'], ['h2', 'title-lg'], ['h3', 'title-md'], ['h4', 'title-sm'], ['h5', 'label'], ['h6', 'label-sm'],
  ['p', 'body'], ['label', 'label'], ['code', 'code'],
] as const;

export const SemanticElements: Story = {
  parameters: { docs: { description: { story: '`render` swaps the element so the text keeps its role and gets the right meaning, and the check asserts each tag.' } } },
  render: () => (
    <Stack gap="sm">
      <Text variant="display" render={<h1 data-testid="el-h1" />}>Heading one</Text>
      <Text variant="title-lg" render={<h2 data-testid="el-h2" />}>Heading two</Text>
      <Text variant="title-md" render={<h3 data-testid="el-h3" />}>Heading three</Text>
      <Text variant="title-sm" render={<h4 data-testid="el-h4" />}>Heading four</Text>
      <Text variant="label" render={<h5 data-testid="el-h5" />}>Heading five</Text>
      <Text variant="label-sm" render={<h6 data-testid="el-h6" />}>Heading six</Text>
      <Text variant="body" render={<p data-testid="el-p" />}>A paragraph of body text.</Text>
      <Text variant="label" render={<label data-testid="el-label" htmlFor="el-label-input" />}>A label</Text>
      <Input id="el-label-input" width="sm" />
      <Text variant="code" render={<code data-testid="el-code" />}>const answer = 42;</Text>
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const [tag, variant] of ELEMENTS) {
      const element = canvas.getByTestId(`el-${tag}`);
      await expect(element.tagName).toBe(tag.toUpperCase());
      await expect(element).toHaveAttribute('data-text', 'root');
      await expect(element).toHaveAttribute('data-text', 'root');
      await expect(element).toHaveAttribute('data-variant', variant);
    }
    await expect(canvas.getByLabelText('A label')).toHaveAttribute('id', 'el-label-input');
  },
};
