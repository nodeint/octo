import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Field } from '@workspace/ds/field';
import { Select } from '@workspace/ds/select';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { SwitchControl } from '../support/choice';
import { Captioned, Matrix } from '../support/matrix';
import { SelectGroupTitle, SelectOption, SelectSurface } from '../support/select';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];

const FRUITS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Grapes', value: 'grapes' },
  { label: 'Pineapple', value: 'pineapple' },
] as const;

const VEGETABLES = [
  { label: 'Carrot', value: 'carrot' },
  { label: 'Broccoli', value: 'broccoli' },
  { label: 'Spinach', value: 'spinach' },
] as const;

const TIMEZONES = [
  {
    label: 'North America',
    items: [
      { label: 'Eastern Standard Time (EST)', value: 'est' },
      { label: 'Central Standard Time (CST)', value: 'cst' },
      { label: 'Mountain Standard Time (MST)', value: 'mst' },
      { label: 'Pacific Standard Time (PST)', value: 'pst' },
      { label: 'Alaska Standard Time (AKST)', value: 'akst' },
      { label: 'Hawaii Standard Time (HST)', value: 'hst' },
    ],
  },
  {
    label: 'Europe & Africa',
    items: [
      { label: 'Greenwich Mean Time (GMT)', value: 'gmt' },
      { label: 'Central European Time (CET)', value: 'cet' },
      { label: 'Eastern European Time (EET)', value: 'eet' },
      { label: 'Western European Summer Time (WEST)', value: 'west' },
      { label: 'Central Africa Time (CAT)', value: 'cat' },
      { label: 'East Africa Time (EAT)', value: 'eat' },
    ],
  },
  {
    label: 'Asia',
    items: [
      { label: 'Moscow Time (MSK)', value: 'msk' },
      { label: 'India Standard Time (IST)', value: 'ist' },
      { label: 'China Standard Time (CST)', value: 'cst_china' },
      { label: 'Japan Standard Time (JST)', value: 'jst' },
      { label: 'Korea Standard Time (KST)', value: 'kst' },
      { label: 'Indonesia Central Standard Time (WITA)', value: 'ist_indonesia' },
    ],
  },
  {
    label: 'Australia & Pacific',
    items: [
      { label: 'Australian Western Standard Time (AWST)', value: 'awst' },
      { label: 'Australian Central Standard Time (ACST)', value: 'acst' },
      { label: 'Australian Eastern Standard Time (AEST)', value: 'aest' },
      { label: 'New Zealand Standard Time (NZST)', value: 'nzst' },
      { label: 'Fiji Time (FJT)', value: 'fjt' },
    ],
  },
  {
    label: 'South America',
    items: [
      { label: 'Argentina Time (ART)', value: 'art' },
      { label: 'Bolivia Time (BOT)', value: 'bot' },
      { label: 'Brasilia Time (BRT)', value: 'brt' },
      { label: 'Chile Standard Time (CLT)', value: 'clt' },
    ],
  },
] as const;

const RTL_LANGUAGES = [
  { label: 'الإنجليزية', value: 'en' },
  { label: 'العربية', value: 'ar' },
  { label: 'العبرية', value: 'he' },
] as const;

const meta = {
  title: 'Components/Select',
  component: Select.Trigger,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'Height, padding and type size of the trigger.' },
    width: {
      control: 'inline-radio',
      options: WIDTHS,
      description: '`hug` fits the label, `full` fills the parent, a step (`xs` to `4xl`) fixes the width.',
    },
    disabled: { control: 'boolean', description: 'Prevents opening the list and dims the trigger.' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  args: { width: 'full' },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A button that opens a list of options and shows the chosen one. Use it for a single choice from a '
          + 'known set; use `Combobox` when the list needs search.',
      },
    },
  },
} satisfies Meta<typeof Select.Trigger>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A select with a labelled group. Use the controls to change the trigger.' } } },
  render: (args) => (
    <Select.Root items={FRUITS}>
      <Select.Trigger {...args}>
        <Select.Value placeholder="Select a fruit" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface>
        <Select.Group>
          <SelectGroupTitle>Fruits</SelectGroupTitle>
          {FRUITS.map((item) => (
            <SelectOption key={item.value} value={item.value}>
              {item.label}
            </SelectOption>
          ))}
        </Select.Group>
      </SelectSurface>
    </Select.Root>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every trigger size, smallest first, at its hugging width.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['trigger']}>
      {(size) => (
        <Select.Root items={FRUITS} defaultValue="banana" size={size}>
          <Select.Trigger width="hug" aria-label={size}>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <SelectSurface>
            <Select.Group>
              {FRUITS.map((item) => (
                <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
              ))}
            </Select.Group>
          </SelectSurface>
        </Select.Root>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`hug` fits the label, a step fixes the width, `full` fills the parent.' } } },
  render: () => (
    <Field.Group>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Select.Root items={FRUITS} defaultValue="banana">
            <Select.Trigger width={width} aria-label={width}>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <SelectSurface>
              <Select.Group>
                {FRUITS.map((item) => (
                  <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
                ))}
              </Select.Group>
            </SelectSurface>
          </Select.Root>
        </Captioned>
      ))}
    </Field.Group>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled select cannot open and is dimmed.' } } },
  render: (args) => (
    <Select.Root disabled>
      <Select.Trigger {...args}>
        <Select.Value placeholder="Select a fruit" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface>
        <Select.Group>
          {FRUITS.map((item) => (
            <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
          ))}
        </Select.Group>
      </SelectSurface>
    </Select.Root>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: 'An invalid trigger paints the destructive border and shows the error.' } } },
  render: (args) => (
    <Field.Root data-invalid>
      <Field.Label htmlFor="select-invalid">Fruit</Field.Label>
      <Select.Root items={FRUITS}>
        <Select.Trigger {...args} id="select-invalid" aria-invalid>
          <Select.Value placeholder="Select a fruit" />
          <Select.Icon />
        </Select.Trigger>
        <SelectSurface>
          <Select.Group>
            {FRUITS.map((item) => (
              <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
            ))}
          </Select.Group>
        </SelectSurface>
      </Select.Root>
      <Field.Error>Please select a fruit.</Field.Error>
    </Field.Root>
  ),
};

export const Groups: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'Groups with labels, split by a separator.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: (args) => (
    <Select.Root>
      <Select.Trigger {...args}>
        <Select.Value placeholder="Select a food" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface>
        <Select.Group>
          <SelectGroupTitle>Fruits</SelectGroupTitle>
          {FRUITS.map((item) => (
            <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
          ))}
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <SelectGroupTitle>Vegetables</SelectGroupTitle>
          {VEGETABLES.map((item) => (
            <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
          ))}
        </Select.Group>
      </SelectSurface>
    </Select.Root>
  ),
};

export const DisabledItem: Story = {
  parameters: { docs: { description: { story: 'A disabled item stays in the list but cannot be chosen.' } } },
  render: (args) => (
    <Select.Root>
      <Select.Trigger {...args}>
        <Select.Value placeholder="Select a fruit" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface>
        <Select.Group>
          {FRUITS.map((item) => (
            <SelectOption key={item.value} value={item.value} disabled={item.value === 'grapes'}>
              {item.label}
            </SelectOption>
          ))}
        </Select.Group>
      </SelectSurface>
    </Select.Root>
  ),
};

export const AlignItem: Story = {
  parameters: {
    docs: { description: { story: 'The list can align the chosen item over the trigger or open below it.' } },
  },
  render: function AlignItemDemo(args: React.ComponentProps<typeof Select.Trigger>): React.JSX.Element {
    const [alignItemWithTrigger, setAlignItemWithTrigger] = React.useState(false);

    return (
      <Field.Group>
        <Field.Root orientation="horizontal">
          <Field.Header>
            <Field.Label htmlFor="select-align-item">Align Item</Field.Label>
            <Field.Description>Toggle to align the item with the trigger.</Field.Description>
          </Field.Header>
          <SwitchControl
            id="select-align-item"
            checked={alignItemWithTrigger}
            onCheckedChange={setAlignItemWithTrigger}
          />
        </Field.Root>
        <Field.Root>
          <Select.Root items={FRUITS} defaultValue="banana">
            <Select.Trigger {...args}>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <SelectSurface alignItemWithTrigger={alignItemWithTrigger}>
              <Select.Group>
                {FRUITS.map((item) => (
                  <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
                ))}
              </Select.Group>
            </SelectSurface>
          </Select.Root>
        </Field.Root>
      </Field.Group>
    );
  },
};

export const Scrollable: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'A long list is capped to the available height and scrolls, with scroll buttons at the edges.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: (args) => (
    <Select.Root>
      <Select.Trigger {...args}>
        <Select.Value placeholder="Select a timezone" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface>
        {TIMEZONES.map((region) => (
          <Select.Group key={region.label}>
            <SelectGroupTitle>{region.label}</SelectGroupTitle>
            {region.items.map((item) => (
              <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
            ))}
          </Select.Group>
        ))}
      </SelectSurface>
    </Select.Root>
  ),
};

export const Rtl: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'In a right-to-left context the trigger and list mirror.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: (args) => (
    <Select.Root items={RTL_LANGUAGES} defaultValue="ar" dir="rtl">
      <Select.Trigger {...args} dir="rtl">
        <Select.Value placeholder="اختر لغة" />
        <Select.Icon />
      </Select.Trigger>
      <SelectSurface dir="rtl">
        <Select.Group>
          <SelectGroupTitle>اللغات</SelectGroupTitle>
          {RTL_LANGUAGES.map((item) => (
            <SelectOption key={item.value} value={item.value}>{item.label}</SelectOption>
          ))}
        </Select.Group>
      </SelectSurface>
    </Select.Root>
  ),
};
