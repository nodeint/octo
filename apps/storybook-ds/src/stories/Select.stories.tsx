import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Field, FieldDescription, FieldError, FieldGroup, FieldHeader, FieldLabel } from '@workspace/ds/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectPopup, SelectSeparator, SelectTrigger, SelectValue } from '@workspace/ds/select';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { SwitchControl } from '../support/choice';
import { Captioned, Matrix } from '../support/matrix';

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
  component: SelectTrigger,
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
} satisfies Meta<typeof SelectTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A select with a labelled group. Use the controls to change the trigger.' } } },
  render: (args) => (
    <Select items={FRUITS}>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectPopup><SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {FRUITS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent></SelectPopup>
    </Select>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every trigger size, smallest first, at its hugging width.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['trigger']}>
      {(size) => (
        <Select items={FRUITS} defaultValue="banana" size={size}>
          <SelectTrigger width="hug" aria-label={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup><SelectContent>
            <SelectGroup>
              {FRUITS.map((item) => (
                <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent></SelectPopup>
        </Select>
      )}
    </Matrix>
  ),
};

export const Widths: Story = {
  parameters: { docs: { description: { story: '`hug` fits the label, a step fixes the width, `full` fills the parent.' } } },
  render: () => (
    <FieldGroup>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Select items={FRUITS} defaultValue="banana">
            <SelectTrigger width={width} aria-label={width}>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup><SelectContent>
              <SelectGroup>
                {FRUITS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent></SelectPopup>
          </Select>
        </Captioned>
      ))}
    </FieldGroup>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled select cannot open and is dimmed.' } } },
  render: (args) => (
    <Select disabled>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectPopup><SelectContent>
        <SelectGroup>
          {FRUITS.map((item) => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectGroup>
      </SelectContent></SelectPopup>
    </Select>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: 'An invalid trigger paints the destructive border and shows the error.' } } },
  render: (args) => (
    <Field data-invalid>
      <FieldLabel htmlFor="select-invalid">Fruit</FieldLabel>
      <Select items={FRUITS}>
        <SelectTrigger {...args} id="select-invalid" aria-invalid>
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectPopup><SelectContent>
          <SelectGroup>
            {FRUITS.map((item) => (
              <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent></SelectPopup>
      </Select>
      <FieldError>Please select a fruit.</FieldError>
    </Field>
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
    <Select>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a food" />
      </SelectTrigger>
      <SelectPopup><SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {FRUITS.map((item) => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          {VEGETABLES.map((item) => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectGroup>
      </SelectContent></SelectPopup>
    </Select>
  ),
};

export const DisabledItem: Story = {
  parameters: { docs: { description: { story: 'A disabled item stays in the list but cannot be chosen.' } } },
  render: (args) => (
    <Select>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectPopup><SelectContent>
        <SelectGroup>
          {FRUITS.map((item) => (
            <SelectItem key={item.value} value={item.value} disabled={item.value === 'grapes'}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent></SelectPopup>
    </Select>
  ),
};

export const AlignItem: Story = {
  parameters: {
    docs: { description: { story: 'The list can align the chosen item over the trigger or open below it.' } },
  },
  render: function AlignItemDemo(args: React.ComponentProps<typeof SelectTrigger>): React.JSX.Element {
    const [alignItemWithTrigger, setAlignItemWithTrigger] = React.useState(false);

    return (
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldHeader>
            <FieldLabel htmlFor="select-align-item">Align Item</FieldLabel>
            <FieldDescription>Toggle to align the item with the trigger.</FieldDescription>
          </FieldHeader>
          <SwitchControl
            id="select-align-item"
            checked={alignItemWithTrigger}
            onCheckedChange={setAlignItemWithTrigger}
          />
        </Field>
        <Field>
          <Select items={FRUITS} defaultValue="banana">
            <SelectTrigger {...args}>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup alignItemWithTrigger={alignItemWithTrigger}><SelectContent>
              <SelectGroup>
                {FRUITS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent></SelectPopup>
          </Select>
        </Field>
      </FieldGroup>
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
    <Select>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectPopup><SelectContent>
        {TIMEZONES.map((region) => (
          <SelectGroup key={region.label}>
            <SelectLabel>{region.label}</SelectLabel>
            {region.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent></SelectPopup>
    </Select>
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
    <Select items={RTL_LANGUAGES} defaultValue="ar" dir="rtl">
      <SelectTrigger {...args} dir="rtl">
        <SelectValue placeholder="اختر لغة" />
      </SelectTrigger>
      <SelectPopup dir="rtl"><SelectContent>
        <SelectGroup>
          <SelectLabel>اللغات</SelectLabel>
          {RTL_LANGUAGES.map((item) => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectGroup>
      </SelectContent></SelectPopup>
    </Select>
  ),
};
