import { type CalendarDate, parseDate } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Calendar } from '@workspace/ds/calendar';
import { Control } from '@workspace/ds/control';
import { DatePicker } from '@workspace/ds/date-picker';
import { Field } from '@workspace/ds/field';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, screen, userEvent, waitFor, within } from 'storybook/test';

import { Matrix } from '../support/matrix';

const FIXED_DATE = parseDate('2026-12-12');
const MIN_DATE = parseDate('2026-12-05');
const MAX_DATE = parseDate('2026-12-20');
const FIXED_RANGE = { start: parseDate('2026-12-10'), end: parseDate('2026-12-16') };
const VISIBLE_MONTHS = 2;
const MIN_PRESET_DATE = parseDate('2026-12-01');
const PRESETS = [
  { id: '7d', label: 'Last 7 days', value: (today: CalendarDate) => ({ start: today.subtract({ days: 6 }), end: today }) },
  { id: '30d', label: 'Last 30 days', value: (today: CalendarDate) => ({ start: today.subtract({ days: 29 }), end: today }) },
  {
    id: 'month',
    label: 'This month',
    value: (today: CalendarDate) => ({ start: today.set({ day: 1 }), end: today }),
  },
] as const;

function PresetList(): React.JSX.Element {
  return (
    <>
      {PRESETS.map((preset) => (
        <DatePicker.Preset key={preset.id} value={preset.value}>{preset.label}</DatePicker.Preset>
      ))}
    </>
  );
}

/** A preset built on the hook: a plain chip that reads the state and picks the span. */
type Span = (today: CalendarDate) => { start: CalendarDate; end: CalendarDate };

function Chip({ label, value }: { label: string; value: Span }): React.JSX.Element {
  const { isActive, isDisabled, select } = DatePicker.usePreset(value, { closeOnSelect: false });
  return (
    <Control.Action<'button'>
      variant={isActive ? 'base' : 'outline'}
      size="sm"
      render={<button type="button" />}
      aria-pressed={isActive}
      disabled={isDisabled}
      onClick={select}
    >
      {label}
    </Control.Action>
  );
}
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const VARIANTS = ['field', 'outline', 'ghost'] as const;

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker.Root,
  tags: ['autodocs'],
  argTypes: {
    value: { control: false, description: 'The picked date, for a controlled picker.' },
    defaultValue: { control: false, description: 'The date picked at first, for an uncontrolled picker.' },
    minValue: { control: false, description: 'The earliest date that can be picked.' },
    maxValue: { control: false, description: 'The latest date that can be picked.' },
    isDateUnavailable: { control: false, description: 'Marks a date as taken. It cannot be picked.' },
    isDisabled: { control: 'boolean', description: 'Blocks the field and the calendar.' },
    isReadOnly: { control: 'boolean', description: 'Keeps the date but blocks changing it.' },
    isInvalid: { control: 'boolean', description: 'Marks the date as invalid.' },
    isRequired: { control: 'boolean', description: 'Marks the field as required.' },
    shouldCloseOnSelect: { control: 'boolean', description: 'Whether picking a date closes the calendar. Default `true`.' },
    variant: { control: 'inline-radio', options: VARIANTS, description: 'How the field is painted. Default `field`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale. Default `md`.' },
    width: { control: false, description: '`hug` fits the content; a step of the box size scale fixes the width.' },
    onChange: { control: false, description: 'Runs with the new date. In `DatePicker.RangeRoot` it gets `{ start, end }`.' },
    children: { control: false, description: 'The parts of the picker. Without it the picker renders the usual assembly.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'A date field with a calendar popup: type the date by its parts, or press the button to pick it in a '
          + '`Calendar`. `DatePicker.RangeRoot` picks a span of dates and shows two months. Use `Calendar` for an '
          + 'always visible grid. Dates are `@internationalized/date` values, built on react-aria-components.',
      },
    },
  },
} satisfies Meta<typeof DatePicker.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { defaultValue: FIXED_DATE, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'A picker with one date. Use the controls to change its state.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['size']}>
      {(size) => <DatePicker.Root size={size} defaultValue={FIXED_DATE} aria-label="Date" />}
    </Matrix>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant: `field` matches `Input`, `ghost` has no border.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['variant']}>
      {(variant) => <DatePicker.Root variant={variant} defaultValue={FIXED_DATE} aria-label="Date" />}
    </Matrix>
  ),
};

export const Empty: Story = {
  args: { 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'With no date the segments show their placeholders.' } } },
};

export const States: Story = {
  parameters: { docs: { description: { story: 'Disabled, read-only and invalid.' } } },
  render: () => (
    <Matrix rows={['disabled', 'readOnly', 'invalid']} columns={['state']}>
      {(state) => (
        <DatePicker.Root
          aria-label="Date"
          defaultValue={FIXED_DATE}
          isDisabled={state === 'disabled'}
          isReadOnly={state === 'readOnly'}
          isInvalid={state === 'invalid'}
        />
      )}
    </Matrix>
  ),
};

export const Range: Story = {
  parameters: { storyWidth: 'lg', docs: { description: { story: 'A range picker: two inputs, and a calendar of two months.' } } },
  render: () => <DatePicker.RangeRoot aria-label="Dates" defaultValue={FIXED_RANGE} />,
};

export const InField: Story = {
  parameters: { docs: { description: { story: 'A picker in a `Field`, with a description beside it.' } } },
  render: () => (
    <Field.Root>
      <Field.Label render={<span />}>Due date</Field.Label>
      <DatePicker.Root aria-label="Due date" defaultValue={FIXED_DATE} />
      <Field.Description>Choose a day this month.</Field.Description>
    </Field.Root>
  ),
};

export const Controlled: Story = {
  parameters: { docs: { description: { story: 'The picked date is held by the parent and shown below.' } } },
  render: () => {
    const [value, setValue] = React.useState<typeof FIXED_DATE | null>(FIXED_DATE);
    return (
      <Box>
        <DatePicker.Root aria-label="Date" value={value} onChange={setValue} />
        <Text render={<p />}>{value ? value.toString() : 'No date'}</Text>
      </Box>
    );
  },
};

export const Bounds: Story = {
  args: { defaultValue: FIXED_DATE, minValue: MIN_DATE, maxValue: MAX_DATE, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'Only dates from 5 to 20 December can be picked.' } } },
};

export const PickingADate: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Pressing the button opens the calendar. Picking a day fills the field, closes the calendar and returns focus to the button.' } },
  },
  render: () => <DatePicker.Root aria-label="Date" defaultValue={FIXED_DATE} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await userEvent.click(await body.findByRole('button', { name: /December 15, 2026/ }));
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    await expect(canvas.getByRole('group', { name: 'Date' })).toHaveTextContent('12/15/2026');
    await expect(canvas.getByRole('button', { name: /calendar/i })).toHaveFocus();
  },
};

export const OpenCalendar: Story = {
  tags: ['!autodocs'],
  parameters: { screenshot: 'popup', docs: { description: { story: 'The calendar open under the field.' } } },
  render: () => <DatePicker.Root aria-label="Date" defaultValue={FIXED_DATE} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /calendar/i }));
    await within(canvasElement.ownerDocument.body).findByRole('grid');
  },
};

export const EscapeClosesCalendar: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Escape closes the calendar and returns focus to the calendar button.' } } },
  render: () => <DatePicker.Root aria-label="Date" defaultValue={FIXED_DATE} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await within(canvasElement.ownerDocument.body).findByRole('grid');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    await expect(canvas.getByRole('button', { name: /calendar/i })).toHaveFocus();
  },
};

export const TypingADate: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Typing digits fills the segments in order and moves on by itself.' } } },
  render: () => <DatePicker.Root aria-label="Date" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole('spinbutton')[0]);
    await userEvent.keyboard('12152026');
    await expect(canvas.getByRole('group', { name: 'Date' })).toHaveTextContent('12/15/2026');
  },
};

export const WithPresets: Story = {
  tags: ['!autodocs'],
  parameters: {
    storyWidth: 'lg',
    screenshot: 'popup',
    docs: {
      description: {
        story: 'Presets beside the calendar. `Last 30 days` is disabled because it starts before the `minValue`.',
      },
    },
  },
  render: () => (
    <DatePicker.RangeRoot aria-label="Dates" today={FIXED_DATE} minValue={MIN_PRESET_DATE} defaultValue={{ start: parseDate('2026-12-06'), end: FIXED_DATE }}>
      <DatePicker.Group>
        <DatePicker.Input slot="start" />
        <DatePicker.Separator />
        <DatePicker.Input slot="end" />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <DatePicker.Popup>
        <DatePicker.Presets aria-label="Quick ranges"><PresetList /></DatePicker.Presets>
        <Calendar.RangeGroup />
      </DatePicker.Popup>
    </DatePicker.RangeRoot>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /calendar/i }));
    await within(canvasElement.ownerDocument.body).findAllByRole('grid');
  },
};

export const CustomPresetControls: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: '`usePreset` builds any control on a preset: here chips above the field, which keep the popup closed.' } },
  },
  render: () => (
    <DatePicker.RangeRoot aria-label="Dates" today={FIXED_DATE} defaultValue={{ start: parseDate('2026-12-06'), end: FIXED_DATE }}>
      <DatePicker.Presets orientation="horizontal" aria-label="Quick ranges">
        {PRESETS.map((preset) => <Chip key={preset.id} label={preset.label} value={preset.value} />)}
      </DatePicker.Presets>
      <DatePicker.Group>
        <DatePicker.Input slot="start" />
        <DatePicker.Separator />
        <DatePicker.Input slot="end" />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <DatePicker.Popup><Calendar.RangeGroup /></DatePicker.Popup>
    </DatePicker.RangeRoot>
  ),
};

export const PickingAPreset: Story = {
  tags: ['!autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Pressing a preset sets the range and closes the popup; a disabled preset does nothing. The check runs only under Vitest.' } },
  },
  render: () => (
    <DatePicker.RangeRoot aria-label="Dates" today={FIXED_DATE} minValue={MIN_PRESET_DATE}>
      <DatePicker.Group>
        <DatePicker.Input slot="start" />
        <DatePicker.Separator />
        <DatePicker.Input slot="end" />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <DatePicker.Popup>
        <DatePicker.Presets aria-label="Quick ranges"><PresetList /></DatePicker.Presets>
        <Calendar.RangeGroup />
      </DatePicker.Popup>
    </DatePicker.RangeRoot>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await expect(await body.findByRole('button', { name: 'Last 30 days' })).toBeDisabled();
    await userEvent.click(await body.findByRole('button', { name: 'Last 7 days' }));
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    await expect(canvas.getByRole('group', { name: 'Dates' })).toHaveTextContent('12/6/2026–12/12/2026');
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await expect(await body.findByRole('button', { name: 'Last 7 days' })).toHaveAttribute('aria-pressed', 'true');
  },
};

export const PickingADateRange: Story = {
  tags: ['!autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'The calendar of a range shows two months and stays open until both ends are picked.' } },
  },
  render: () => <DatePicker.RangeRoot aria-label="Dates" placeholderValue={FIXED_DATE} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await expect(await body.findAllByRole('grid')).toHaveLength(VISIBLE_MONTHS);
    await expect(body.getByRole('button', { name: /December 12, 2026/ })).toHaveFocus();
    await userEvent.click(await body.findByRole('button', { name: /December 10, 2026/ }));
    await expect(body.getAllByRole('grid')).toHaveLength(VISIBLE_MONTHS);
    await userEvent.click(await body.findByRole('button', { name: /January 5, 2027/ }));
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    await expect(canvas.getByRole('group', { name: 'Dates' })).toHaveTextContent('12/10/2026–1/5/2027');
  },
};

export const OpenRangeCalendar: Story = {
  tags: ['!autodocs'],
  parameters: { storyWidth: 'lg', screenshot: 'popup', docs: { description: { story: 'The two month calendar of a range picker.' } } },
  render: () => <DatePicker.RangeRoot aria-label="Dates" defaultValue={FIXED_RANGE} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /calendar/i }));
    await within(canvasElement.ownerDocument.body).findAllByRole('grid');
  },
};
