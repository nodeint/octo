import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { PlusIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['primary', 'contrast', 'secondary', 'outline', 'ghost', 'subtle', 'destructive'] as const;
const TONES = ['base', 'primary', 'destructive'] as const;
const EMPHASES = ['solid', 'solid-subtle', 'ghost', 'ghost-subtle', 'contrast'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const JUSTIFICATIONS = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] as const;

/** The tone and emphasis each variant preset stands for (see `ACTION_PRESETS` in the design system). */
const PRESET_AXES = {
  primary: 'primary / solid',
  secondary: 'base / solid-subtle',
  outline: 'base / ghost + bordered',
  ghost: 'base / ghost',
  subtle: 'base / ghost-subtle',
  destructive: 'destructive / solid-subtle',
} as const satisfies Record<(typeof VARIANTS)[number], string>;

/** The tone and emphasis pairs `Button` accepts (`ActionAxes` in the design system). */
const AXES_ALLOWED: Record<(typeof TONES)[number], readonly (typeof EMPHASES)[number][]> = {
  base: ['solid-subtle', 'ghost', 'ghost-subtle'],
  primary: ['solid'],
  destructive: ['solid-subtle'],
};

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
      description: 'A preset tone and emphasis pair. Do not combine it with `tone` and `emphasis`.',
      table: { defaultValue: { summary: 'primary' } },
    },
    tone: {
      control: 'select',
      options: TONES,
      description: 'Which colors. Pass it with `emphasis`, as one of the pairs shown in `ToneAndEmphasis`.',
    },
    emphasis: {
      control: 'select',
      options: EMPHASES,
      description: 'How the colors are painted. Pass it with `tone`.',
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'The control height, padding, gap, radius and text step.',
      table: { defaultValue: { summary: 'md' } },
    },
    shape: {
      control: 'inline-radio',
      options: ['default', 'icon'],
      description: '`icon` is a square of the control height; it needs an `aria-label`.',
      table: { defaultValue: { summary: 'default' } },
    },
    radius: {
      control: 'inline-radio',
      options: ['adaptive', 'pill'],
      description: '`adaptive` rounds concentrically with the surrounding Box; `pill` rounds the ends fully.',
    },
    disabled: { control: 'boolean', description: 'Native `disabled`: blocks activation and focus.' },
    flush: {
      control: 'select',
      options: ['x', 'start', 'end'],
      description: 'Pulls the button out by its inline padding; see `Flushes` under `Action`.',
    },
    flex: {
      control: false,
      options: [undefined, 'grow', '1', '2', '3', '4'],
      description: 'The flex item sizing of the action inside a flex container: `grow`, or a weight from 1 to 4. The Demo is not in a flex container, so see the `FlexItems` story.',
    },
    justify: {
      control: false,
      options: JUSTIFICATIONS,
      description: 'Aligns the label and icon along the main axis of the button when it has spare space.',
      table: { defaultValue: { summary: 'center' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A native `<button type="button">` styled only by the `button` recipe. Use it for commands; use LinkButton',
          'for navigation. Hover and active come from the recipe;',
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
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'The default action, with controls for its paint, size and shape.' } },
  },
  args: { children: 'Button', variant: 'primary', size: 'md', shape: 'default', tone: 'base', emphasis: 'solid' },
};

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Each variant is a preset; the caption names the tone and emphasis it stands for.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '1.5rem 2rem', justifyItems: 'start' }}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={PRESET_AXES[variant]}>
          <Button variant={variant}>{variant}</Button>
        </Captioned>
      ))}
    </div>
  ),
};

function ToneButton({ tone, emphasis }: {
  tone: (typeof TONES)[number];
  emphasis: (typeof EMPHASES)[number];
}): React.JSX.Element {
  if (!AXES_ALLOWED[tone].includes(emphasis)) return <span aria-hidden="true">–</span>;
  if (tone === 'primary') return <Button tone="primary" emphasis="solid">Button</Button>;
  if (tone === 'destructive') return <Button tone="destructive" emphasis="solid-subtle">Button</Button>;
  return <Button tone="base" emphasis={emphasis === 'solid' ? 'ghost' : emphasis}>Button</Button>;
}

export const ToneAndEmphasis: Story = {
  parameters: {
    docs: { description: { story: 'Every tone and emphasis pair a button accepts; a dash marks a pair it does not.' } },
  },
  render: () => (
    <Matrix columns={EMPHASES} rows={TONES}>
      {(tone, emphasis) => (
        <ToneButton tone={tone} emphasis={emphasis} />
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
        if (row === 'Text') return <Button size={size}>Button</Button>;
        if (row === 'Text and icon') return <Button size={size}><PlusIcon />Button</Button>;
        return <Button size={size} shape="icon" aria-label={`Add (${size})`}><PlusIcon /></Button>;
      }}
    </Matrix>
  ),
};

export const Radii: Story = {
  parameters: {
    docs: { description: { story: '`adaptive` follows the step radius; `pill` rounds the ends fully, so an icon-only button is a circle.' } },
  },
  render: () => (
    <Matrix columns={['adaptive', 'pill'] as const} rows={['Text', 'Icon only'] as const}>
      {(row, radius) => (
        row === 'Text'
          ? <Button radius={radius}>Button</Button>
          : <Button radius={radius} shape="icon" aria-label={`Add (${radius})`}><PlusIcon /></Button>
      )}
    </Matrix>
  ),
};

export const FlexItems: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: '`flex` sizes an action inside a flex container: `grow` from its content, or a weight from 1 to 4 of the free space.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%' }}>
      {(['grow', '1', '2', '3', '4'] as const).map((flex) => (
        <Captioned key={flex} caption={`flex="${flex}" beside a flex="1" action`}>
          <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
            <Button flex={flex}>{flex}</Button>
            <Button flex="1" variant="outline">1</Button>
          </div>
        </Captioned>
      ))}
    </div>
  ),
};

export const Justifications: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Compare how each value distributes extra space around the label and icon.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {JUSTIFICATIONS.map((justify) => (
        <Captioned key={justify} caption={justify}>
          <Button variant="outline" justify={justify} style={{ justifySelf: 'stretch' }}>
            <PlusIcon />
            Add item
          </Button>
        </Captioned>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Native `disabled` beside the enabled action, for every variant.' } },
  },
  render: () => (
    <Matrix columns={['Enabled', 'Disabled'] as const} rows={VARIANTS}>
      {(variant, state) => (
        <Button variant={variant} disabled={state === 'Disabled'}>{variant}</Button>
      )}
    </Matrix>
  ),
};

function ToggleButton(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);
  return (
    <Button variant="outline" aria-pressed={pressed} onClick={() => setPressed((value) => !value)}>
      {pressed ? 'On' : 'Off'}
    </Button>
  );
}

export const Toggle: Story = {
  parameters: {
    docs: { description: { story: 'A toggle-style action sets `aria-pressed`; the pressed paint follows it.' } },
  },
  render: () => <ToggleButton />,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Off' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect(canvas.getByRole('button', { name: 'On' })).toHaveAttribute('aria-pressed', 'true');
  },
};

export const Hover: Story = {
  parameters: {
    docs: { description: { story: 'Hover changes the background, and the hover check runs only under Vitest because it needs a real browser pointer.' } },
  },
  render: () => <Button variant="outline">Hover me</Button>,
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
    docs: { description: { story: 'Keyboard focus shows a border and a soft halo, and the halo check runs only under Vitest because it needs a real Tab.' } },
  },
  render: () => <Button variant="outline">Focused</Button>,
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
    await expect(getComputedStyle(button).outlineStyle).toBe('solid');
    await expect(getComputedStyle(button).outlineWidth).toBe('1px');
  },
};

export const IconOnly: Story = {
  parameters: {
    docs: { description: { story: 'An icon-only action uses `shape="icon"` and names itself with `aria-label`.' } },
  },
  render: () => <Button shape="icon" aria-label="Add item"><PlusIcon /></Button>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Add item' })).toHaveAttribute('data-shape', 'icon');
  },
};

export const RenderSwap: Story = {
  parameters: {
    docs: { description: { story: '`render` swaps the element, here to an `<a>`, and keeps the action paint and data attributes.' } },
  },
  render: () => <Button render={<a href="/x" />}>As a link</Button>,
  play: async ({ canvas }) => {
    const element = canvas.getByText('As a link');
    await expect(element.tagName).toBe('A');
    await expect(element).toHaveAttribute('data-action', 'root');
    await expect(element).toHaveAttribute('data-paint', 'primary-solid');
  },
};

export const CustomClassName: Story = {
  parameters: {
    docs: { description: { story: 'A caller `className` is merged with the component attributes, not in place of them.' } },
  },
  render: () => <Button className="custom-class">Custom class</Button>,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Custom class' });
    await expect(button).toHaveAttribute('data-action', 'root');
    await expect(button).toHaveClass('custom-class');
  },
};

export const LongLabel: Story = {
  parameters: {
    docs: { description: { story: 'An action does not wrap its label; it grows with the text.' } },
  },
  render: () => <Button variant="outline">A label that is much longer than a typical action</Button>,
};

export const ClickRunsHandler: Story = {
  tags: ['!autodocs'],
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
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Native `disabled` blocks pointer, Enter and Space, and the action cannot take focus.' } },
  },
  args: { onClick: fn() },
  render: (args) => <Button {...args} disabled>Disabled</Button>,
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
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: '`aria-disabled` only paints the state and the keyboard still runs `onClick`, so use `disabled` to block activation.' } },
  },
  args: { onClick: fn() },
  render: (args) => <Button {...args} aria-disabled="true">Looks disabled</Button>,
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Looks disabled' });
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DoesNotSubmitForm: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'The default `type="button"` keeps an action inside a form from submitting it.' } },
  },
  args: { children: 'Inside a form' },
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <Button {...args} />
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
