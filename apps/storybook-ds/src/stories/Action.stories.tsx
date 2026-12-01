import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { Action, Text } from '@workspace/ds/components';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

const VARIANTS = ['primary', 'secondary', 'destructive', 'outline', 'plain', 'subtle', 'success', 'warning', 'info'] as const;
const TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const;
const SWATCH_TONES = ['orange', 'blue', 'violet', 'rose'] as const;
const EMPHASES = ['solid', 'solid-subtle', 'ghost', 'ghost-subtle', 'ghost-muted'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

/** The tone and emphasis each variant preset stands for (see `SURFACE_PRESETS` in the design system). */
const PRESET_AXES = {
  primary: 'primary / solid',
  secondary: 'base / solid-subtle',
  destructive: 'destructive / solid-subtle',
  outline: 'base / ghost + bordered',
  plain: 'base / ghost',
  subtle: 'base / ghost-subtle',
  success: 'success / solid-subtle',
  warning: 'warning / solid-subtle',
  info: 'info / solid-subtle',
} as const satisfies Record<(typeof VARIANTS)[number], string>;

function PlusIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** Even breathing room around every story, so a focus halo or a lone control is never clipped at the image edge. */
const withPadding: Decorator = (Story) => (
  <div style={{ padding: '1.5rem' }}>
    <Story />
  </div>
);

/** A labelled grid: the first row holds column headings and the first cell of each row its heading. */
function Matrix<Row extends string, Column extends string>({ columns, rows, children }: {
  columns: readonly Column[];
  rows: readonly Row[];
  children: (row: Row, column: Column) => React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `max-content repeat(${columns.length}, max-content)`,
        columnGap: '1.5rem',
        rowGap: '1rem',
        alignItems: 'center',
        justifyItems: 'start',
      }}
    >
      <span aria-hidden="true" />
      {columns.map((column) => <Text key={column} variant="caption">{column}</Text>)}
      {rows.map((row) => (
        <React.Fragment key={row}>
          <Text variant="caption">{row}</Text>
          {columns.map((column) => <React.Fragment key={column}>{children(row, column)}</React.Fragment>)}
        </React.Fragment>
      ))}
    </div>
  );
}

type BrowserPointer = typeof import('vitest/browser')['userEvent'];

/**
 * Real browser pointer actions (Playwright). Storybook's `userEvent` is synthetic and never matches `:hover`
 * or `:focus-visible`. `vitest/browser` throws outside Vitest, so this returns `undefined` in the interactive
 * Storybook and the pointer-only checks are skipped there (the same `MODE` guard as `.storybook/preview.tsx`).
 */
async function browserPointer(): Promise<BrowserPointer | undefined> {
  if (import.meta.env.MODE !== 'test') return undefined;
  return (await import('vitest/browser')).userEvent;
}

const meta = {
  title: 'Components/Action',
  component: Action,
  tags: ['autodocs'],
  decorators: [withPadding],
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
      description: 'A preset tone and emphasis pair. Do not combine it with `tone` and `emphasis`.',
      table: { defaultValue: { summary: 'primary' } },
    },
    tone: {
      control: 'select',
      options: [...TONES, ...SWATCH_TONES],
      description: 'Which colors. Pass it with `emphasis`; the swatch tones (orange, blue, ...) are also accepted.',
    },
    emphasis: {
      control: 'select',
      options: EMPHASES,
      description: 'How the colors are painted. Pass it with `tone`.',
    },
    size: { control: 'inline-radio', options: SIZES, table: { defaultValue: { summary: 'md' } } },
    shape: { control: 'inline-radio', options: ['default', 'icon'], table: { defaultValue: { summary: 'default' } } },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A native `<button type="button">` styled only by the `action` recipe. Hover and active come from the recipe;',
          'the `Hover` story checks them with a real browser pointer.',
          '',
          'Accessibility contract:',
          '',
          '- Content is phrasing content (text, an inline svg) with no interactive descendants.',
          '- An icon-only action (`shape="icon"`) needs `aria-label`.',
          '- A toggle-style action sets `aria-pressed`.',
          '- It is `type="button"` by default, so it never submits a form by accident.',
          '- Disable it with native `disabled`. `aria-disabled` only paints the disabled state; it does not stop',
          '  Enter or Space from running `onClick`.',
          '',
          'An `xs` action keeps body-size text; set the type step with your own class if needed.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Action>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'The default action. Use the controls to change the paint, size and shape.' } },
  },
  args: { children: 'Action', variant: 'primary', size: 'md', shape: 'default' },
};

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Each variant is a preset; the caption names the tone and emphasis it stands for.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '1.5rem 2rem', justifyItems: 'start' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
          <Action variant={variant}>{variant}</Action>
          <Text variant="caption">{PRESET_AXES[variant]}</Text>
        </div>
      ))}
    </div>
  ),
};

export const ToneAndEmphasis: Story = {
  parameters: {
    docs: { description: { story: 'Every semantic tone with every emphasis: the tone sets the colors, the emphasis sets how they are painted.' } },
  },
  render: () => (
    <Matrix columns={EMPHASES} rows={TONES}>
      {(tone, emphasis) => (
        <Action tone={tone} emphasis={emphasis}>Action</Action>
      )}
    </Matrix>
  ),
};

export const SwatchTones: Story = {
  parameters: {
    docs: { description: { story: 'The swatch tones take the same emphases as the semantic tones.' } },
  },
  render: () => (
    <Matrix columns={EMPHASES} rows={SWATCH_TONES}>
      {(tone, emphasis) => (
        <Action tone={tone} emphasis={emphasis}>Action</Action>
      )}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'The four sizes as text, text with an icon, and an icon-only square.' } },
  },
  render: () => (
    <Matrix columns={SIZES} rows={['Text', 'Text and icon', 'Icon only'] as const}>
      {(row, size) => {
        if (row === 'Text') return <Action size={size}>Action</Action>;
        if (row === 'Text and icon') return <Action size={size}><PlusIcon />Action</Action>;
        return <Action size={size} shape="icon" aria-label={`Add (${size})`}><PlusIcon /></Action>;
      }}
    </Matrix>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Native `disabled` beside the enabled action, for every variant.' } },
  },
  render: () => (
    <Matrix columns={['Enabled', 'Disabled'] as const} rows={VARIANTS}>
      {(variant, state) => (
        <Action variant={variant} disabled={state === 'Disabled'}>{variant}</Action>
      )}
    </Matrix>
  ),
};

export const ClickRunsHandler: Story = {
  parameters: {
    docs: { description: { story: 'An enabled action runs `onClick` once per click.' } },
  },
  args: { onClick: fn(), children: 'Click me' },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Click me' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DisabledBlocksActivation: Story = {
  parameters: {
    docs: { description: { story: 'Native `disabled` blocks pointer, Enter and Space, and the action cannot take focus.' } },
  },
  args: { onClick: fn() },
  render: (args) => <Action {...args} disabled>Disabled</Action>,
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Disabled' });
    await expect(button).toBeDisabled();
    await expect(getComputedStyle(button).pointerEvents).toBe('none');
    // Skip the pointer-events check so the click is still dispatched; a disabled button must swallow it.
    await userEvent.setup({ pointerEventsCheck: 0 }).click(button);
    // Focus it explicitly so Enter and Space reach the button, not the body.
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).not.toHaveFocus();
  },
};

export const AriaDisabledStillActivates: Story = {
  parameters: {
    docs: { description: { story: '`aria-disabled` only paints the state; the keyboard still runs `onClick`. Use `disabled`.' } },
  },
  args: { onClick: fn() },
  render: (args) => <Action {...args} aria-disabled="true">Looks disabled</Action>,
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Looks disabled' });
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

function ToggleAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);
  return (
    <Action variant="outline" aria-pressed={pressed} onClick={() => setPressed((value) => !value)}>
      {pressed ? 'On' : 'Off'}
    </Action>
  );
}

export const Toggle: Story = {
  parameters: {
    docs: { description: { story: 'A toggle-style action sets `aria-pressed`; the pressed paint follows it.' } },
  },
  render: () => <ToggleAction />,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Off' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect(canvas.getByRole('button', { name: 'On' })).toHaveAttribute('aria-pressed', 'true');
  },
};

export const IconOnly: Story = {
  parameters: {
    docs: { description: { story: 'An icon-only action uses `shape="icon"` and names itself with `aria-label`.' } },
  },
  render: () => <Action shape="icon" aria-label="Add item"><PlusIcon /></Action>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Add item' })).toHaveAttribute('data-shape', 'icon');
  },
};

export const DoesNotSubmitForm: Story = {
  parameters: {
    docs: { description: { story: 'The default `type="button"` keeps an action inside a form from submitting it.' } },
  },
  args: { children: 'Inside a form' },
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <Action {...args} />
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const submitted = fn();
    canvasElement.querySelector('form')?.addEventListener('submit', submitted);
    const button = canvas.getByRole('button', { name: 'Inside a form' });
    await expect(button).toHaveAttribute('type', 'button');
    await userEvent.click(button);
    await expect(submitted).not.toHaveBeenCalled();
  },
};

export const RenderSwap: Story = {
  parameters: {
    docs: { description: { story: '`render` swaps the element, here to an `<a>`, and keeps the action paint and data attributes.' } },
  },
  render: () => <Action render={<a href="/x" />}>As a link</Action>,
  play: async ({ canvas }) => {
    const element = canvas.getByText('As a link');
    await expect(element.tagName).toBe('A');
    await expect(element).toHaveAttribute('data-slot', 'action');
    await expect(element).toHaveAttribute('data-paint', 'primary-solid');
  },
};

export const CustomClassName: Story = {
  parameters: {
    docs: { description: { story: 'A caller `className` is merged after the recipe class, not in place of it.' } },
  },
  render: () => <Action className="custom-class">Custom class</Action>,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Custom class' });
    await expect(button).toHaveClass('action', 'custom-class');
  },
};

export const LongLabel: Story = {
  parameters: {
    docs: { description: { story: 'An action does not wrap its label; it grows with the text.' } },
  },
  render: () => <Action variant="outline">A label that is much longer than a typical action</Action>,
};

export const Hover: Story = {
  parameters: {
    docs: { description: { story: 'Hover changes the background. Checked with a real browser pointer, so it runs only under Vitest.' } },
  },
  render: () => <Action variant="outline">Hover me</Action>,
  play: async ({ canvas }) => {
    // A real pointer is needed for :hover. Outside Vitest there is none, so the check is skipped.
    const pointer = await browserPointer();
    if (!pointer) return;
    const button = canvas.getByRole('button', { name: 'Hover me' });
    const restBackground = getComputedStyle(button).backgroundColor;
    await pointer.hover(button);
    await waitFor(() => expect(getComputedStyle(button).backgroundColor).not.toBe(restBackground));
    await pointer.unhover(button);
  },
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus shows a border and a soft halo.' } },
  },
  render: () => <Action variant="outline">Focused</Action>,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Focused' });
    // A real Tab, so the browser matches :focus-visible. Outside Vitest there is none, so fall back to focus().
    const pointer = await browserPointer();
    if (pointer) {
      await pointer.tab();
    } else {
      button.focus();
    }
    await expect(button).toHaveFocus();
    if (!pointer) return;
    // box-shadow transitions in, so wait for the halo to appear.
    await waitFor(() => expect(getComputedStyle(button).boxShadow).not.toBe('none'));
  },
};
