import { type CalendarDate, getLocalTimeZone, isWeekend, parseDate, today } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Calendar } from '@workspace/ds/calendar';
import { Popover } from '@workspace/ds/popover';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, screen, userEvent, waitFor, within } from 'storybook/test';

const FIXED_DATE = parseDate('2026-12-12');
const MIN_DATE = parseDate('2026-12-05');
const MAX_DATE = parseDate('2026-12-20');
type RangeGroupValue = NonNullable<React.ComponentProps<typeof Calendar.RangeGroup>['value']>;
const FIXED_RANGE = { start: parseDate('2026-12-10'), end: parseDate('2026-12-16') };

const meta = {
  title: 'Components/Calendar',
  component: Calendar.Root,
  tags: ['autodocs'],
  argTypes: {
    value: { control: false, description: 'The selected date, for a controlled calendar.' },
    defaultValue: { control: false, description: 'The date selected at first, for an uncontrolled calendar.' },
    focusedValue: { control: false, description: 'The date that holds focus, for a controlled calendar.' },
    defaultFocusedValue: { control: false, description: 'The date that holds focus at first.' },
    minValue: { control: false, description: 'The earliest date that can be picked.' },
    maxValue: { control: false, description: 'The latest date that can be picked.' },
    isDisabled: { control: 'boolean', description: 'Blocks every date.' },
    isReadOnly: { control: 'boolean', description: 'Keeps the selection but blocks changing it.' },
    isInvalid: { control: 'boolean', description: 'Marks the selection as invalid.' },
    autoFocus: { control: 'boolean', description: 'Focuses the calendar on mount.' },
    visibleDuration: { control: false, description: 'How many months show at once, such as `{ months: 2 }`.' },
    pageBehavior: { control: 'inline-radio', options: ['visible', 'single'], description: 'Whether the buttons page by the visible months or by one month.' },
    firstDayOfWeek: { control: 'inline-radio', options: ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], description: 'The first column of the grid. Without it the locale decides.' },
    isDateUnavailable: { control: false, description: 'Marks a date as taken. It stays focusable but cannot be picked.' },
    onChange: { control: false, description: 'Runs with the new date when the user picks one. In `Calendar.RangeRoot` it gets `{ start, end }`.' },
    children: { control: false, description: 'The parts of the calendar. Without it the calendar renders the usual assembly.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: 'A grid of days that picks one date, or with `Calendar.RangeRoot` a span of dates, by click or arrow keys. Use it inline on a page; wrap it in a '
          + 'Popover for a date field. Dates are `@internationalized/date` values, built on react-aria-components.',
      },
    },
  },
} satisfies Meta<typeof Calendar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { defaultValue: FIXED_DATE, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'A calendar with one date picked. Use the controls to change its state.' } } },
};

export const Today: Story = {
  render: () => <Calendar.Root aria-label="Date" defaultFocusedValue={today(getLocalTimeZone())} />,
  parameters: { docs: { description: { story: 'Without a value, the calendar opens on the current month and marks today.' } } },
};

export const Disabled: Story = {
  args: { defaultValue: FIXED_DATE, isDisabled: true, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'A disabled calendar dims every date and ignores input.' } } },
};

export const ReadOnly: Story = {
  args: { defaultValue: FIXED_DATE, isReadOnly: true, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'A read-only calendar shows the selection but cannot change it.' } } },
};

export const Bounds: Story = {
  args: { defaultValue: FIXED_DATE, minValue: MIN_DATE, maxValue: MAX_DATE, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'Dates before `minValue` or after `maxValue` are disabled.' } } },
};

export const DateRange: Story = {
  render: () => (
    <Calendar.RangeRoot
      aria-label="Dates"
      defaultValue={{ start: parseDate('2026-12-10'), end: parseDate('2026-12-16') }}
    />
  ),
  parameters: { docs: { description: { story: '`Calendar.RangeRoot` picks a start day and an end day; `value` and `onChange` carry `{ start, end }`.' } } },
};

export const Unavailable: Story = {
  args: { defaultValue: FIXED_DATE, 'aria-label': 'Date' },
  render: (args) => (
    <Calendar.Root {...args} isDateUnavailable={(date) => isWeekend(date, 'en-US')} />
  ),
  parameters: { docs: { description: { story: 'An unavailable date is struck through and cannot be picked; here, weekends.' } } },
};

export const MultipleMonths: Story = {
  args: { defaultValue: FIXED_DATE, visibleDuration: { months: 2 }, 'aria-label': 'Date' },
  render: (args) => (
    <Calendar.Root {...args}>
      <Calendar.Header>
        <Calendar.PrevButton />
        <Calendar.Heading />
        <Calendar.NextButton />
      </Calendar.Header>
      <Box style={{ display: 'flex', gap: '1.5rem' }}>
        <Calendar.Grid />
        <Calendar.Grid offset={{ months: 1 }} />
      </Box>
    </Calendar.Root>
  ),
  parameters: { docs: { description: { story: 'Two grids side by side; the second takes `offset` to start one month later.' } } },
};

/** The header with a month and a year select in place of the heading. */
function SelectHeader(): React.JSX.Element {
  return (
    <Calendar.Header>
      <Calendar.PrevButton />
      <Stack orientation="horizontal" gap="xs">
        <Calendar.MonthSelect />
        <Calendar.YearSelect />
      </Stack>
      <Calendar.NextButton />
    </Calendar.Header>
  );
}

export const MonthAndYear: Story = {
  args: { defaultValue: FIXED_DATE, minValue: parseDate('2020-01-01'), maxValue: parseDate('2030-12-31'), 'aria-label': 'Date' },
  render: (args) => (
    <Calendar.Root {...args}>
      <SelectHeader />
      <Calendar.Grid />
    </Calendar.Root>
  ),
  parameters: { docs: { description: { story: 'Selects replace the heading so the user can jump to any month or year; the years follow `minValue` and `maxValue`.' } } },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState<CalendarDate | null>(FIXED_DATE);
    return (
      <Box style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Calendar.Root aria-label="Date" value={value} onChange={setValue} />
        <Text>Selected: {value ? value.toString() : 'none'}</Text>
      </Box>
    );
  },
  parameters: { docs: { description: { story: 'The parent owns the date through `value` and `onChange`.' } } },
};

export const ControlledDateRange: Story = {
  render: () => {
    const [value, setValue] = React.useState<{ start: CalendarDate; end: CalendarDate } | null>(null);
    return (
      <Box style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Calendar.RangeRoot aria-label="Dates" value={value} onChange={setValue}>
          <SelectHeader />
          <Calendar.Grid />
        </Calendar.RangeRoot>
        <Text>Selected: {value ? `${value.start.toString()} – ${value.end.toString()}` : 'none'}</Text>
      </Box>
    );
  },
  parameters: { docs: { description: { story: 'The parent owns the range through `value` and `onChange`; the month and year selects work as in a single calendar.' } } },
};

export const RangeGroup: Story = {
  render: () => {
    const [value, setValue] = React.useState<RangeGroupValue | null>(FIXED_RANGE);
    return (
      <Box style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Calendar.RangeGroup aria-label="Dates" value={value} onChange={setValue} />
        <Text>Selected: {value ? `${value.start.toString()} – ${value.end.toString()}` : 'none'}</Text>
      </Box>
    );
  },
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: '`Calendar.RangeGroup` shows two calendars that move on their own and pick one range; the two ends can sit in different months.' } },
  },
};

export const PickingADate: Story = {
  tags: ['!autodocs'],
  args: { defaultValue: FIXED_DATE, 'aria-label': 'Date' },
  parameters: { docs: { description: { story: 'Clicking a day selects it, and the arrow buttons change the month.' } } },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /December 15, 2026/ }));
    await expect(canvas.getByRole('button', { name: /December 15, 2026 selected/ })).toBeVisible();
    await userEvent.click(canvas.getAllByRole('button', { name: 'Next' })[0]);
    await expect(await canvas.findByText('January 2027', { selector: '[data-calendar="heading"]' })).toBeVisible();
  },
};

export const PickingADateRange: Story = {
  tags: ['!autodocs'],
  render: () => <Calendar.RangeRoot aria-label="Dates" defaultFocusedValue={FIXED_DATE} />,
  parameters: { docs: { description: { story: 'Pressing two days selects the range between them.' } } },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /December 8, 2026/ }));
    await userEvent.click(canvas.getByRole('button', { name: /December 11, 2026/ }));
    await expect(canvas.getByRole('button', { name: /December 8, 2026 selected/ })).toBeVisible();
    await expect(canvas.getByRole('button', { name: /December 9, 2026 selected/ })).toBeVisible();
    await expect(canvas.getByRole('button', { name: /December 11, 2026 selected/ })).toBeVisible();
  },
};

export const InPopover: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'A calendar with month and year selects inside a popover: choosing a month keeps the popover open, Escape closes one layer at a time, and focus returns to the day grid.' } },
  },
  render: () => (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="outline" />}>Pick a date</Popover.Trigger>
      <Popover.Portal><Popover.Positioner><Popover.Popup><Popover.Content>
        <Calendar.Root aria-label="Date" defaultValue={FIXED_DATE}>
          <SelectHeader />
          <Calendar.Grid />
        </Calendar.Root>
      </Popover.Content></Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Pick a date' }));
    const monthTrigger = await body.findByRole('combobox', { name: 'Month' });
    await userEvent.click(monthTrigger);
    await userEvent.click(await body.findByRole('option', { name: 'March' }));
    // The popover stays open and the grid shows the chosen month.
    await waitFor(() => expect(body.getByRole('combobox', { name: 'Month' })).toHaveTextContent('March'));
    await expect(body.getByRole('grid')).toBeVisible();
    // Escape closes the open select first, then the popover.
    await userEvent.click(body.getByRole('combobox', { name: 'Year' }));
    await body.findByRole('option', { name: '2027' });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('option', { name: '2027' })).toBeNull());
    await expect(body.getByRole('grid')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    // Leave it open for the screenshot.
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Pick a date' }));
    const grid = await body.findByRole('grid');
    // The popup fades in, so it is visible only once its animation has run.
    await waitFor(() => expect(grid).toBeVisible());
  },
};

export const PickingARangeAcrossCalendars: Story = {
  tags: ['!autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'The first press starts a range in one calendar and the second ends it in another; moving one calendar leaves the other where it is.' } },
  },
  render: () => <Calendar.RangeGroup aria-label="Dates" defaultValue={FIXED_RANGE} />,
  play: async ({ canvas }) => {
    const [startMonth, endMonth] = canvas.getAllByRole('combobox', { name: 'Month' });
    await userEvent.click(endMonth);
    await userEvent.click(await screen.findByRole('option', { name: 'March' }));
    await expect(startMonth).toHaveTextContent('December');
    await userEvent.click(canvas.getByRole('button', { name: /December 20, 2026/ }));
    await userEvent.click(canvas.getByRole('button', { name: /March 9, 2027/ }));
    const dayOf = (label: RegExp): HTMLElement | null => canvas.getByRole('button', { name: label }).querySelector('[data-control="action"]');
    await expect(dayOf(/December 20, 2026/)).toHaveAttribute('data-tone', 'primary');
    await expect(dayOf(/December 20, 2026/)).toHaveAttribute('data-emphasis', 'control-solid');
    await expect(dayOf(/December 20, 2026/)).toHaveAttribute('data-box-radius-end', '0');
    await expect(dayOf(/March 9, 2027/)).toHaveAttribute('data-tone', 'primary');
    await expect(dayOf(/March 9, 2027/)).toHaveAttribute('data-emphasis', 'control-solid');
    await expect(dayOf(/March 9, 2027/)).toHaveAttribute('data-box-radius-start', '0');
  },
};

