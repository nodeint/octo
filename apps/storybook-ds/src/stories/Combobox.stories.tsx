import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,   ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
ComboboxPopup,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from '@workspace/ds/combobox';
import { Field, FieldLabel } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { InputGroupAddon } from '@workspace/ds/input-group';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Captioned } from '../support/matrix';

const WIDTHS = ['hug', 'xs', 'sm', 'md', 'full'] as const satisfies readonly FieldWidth[];
const FRAMEWORKS = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'] as const;

/** Items of `FRAMEWORKS` whose name contains `js`. */
const JS_MATCHES = 2;

const TIMEZONES = [
  {
    value: 'Americas',
    items: [
      '(GMT-5) New York',
      '(GMT-8) Los Angeles',
      '(GMT-6) Chicago',
      '(GMT-5) Toronto',
      '(GMT-8) Vancouver',
      '(GMT-3) São Paulo',
    ],
  },
  {
    value: 'Europe',
    items: [
      '(GMT+0) London',
      '(GMT+1) Paris',
      '(GMT+1) Berlin',
      '(GMT+1) Rome',
      '(GMT+1) Madrid',
      '(GMT+1) Amsterdam',
    ],
  },
  {
    value: 'Asia/Pacific',
    items: [
      '(GMT+9) Tokyo',
      '(GMT+8) Shanghai',
      '(GMT+8) Singapore',
      '(GMT+4) Dubai',
      '(GMT+11) Sydney',
      '(GMT+9) Seoul',
    ],
  },
] as const;

type Country = { code: string; value: string; label: string; continent: string };

const COUNTRIES: readonly Country[] = [
  { code: 'ar', value: 'argentina', label: 'Argentina', continent: 'South America' },
  { code: 'au', value: 'australia', label: 'Australia', continent: 'Oceania' },
  { code: 'br', value: 'brazil', label: 'Brazil', continent: 'South America' },
  { code: 'ca', value: 'canada', label: 'Canada', continent: 'North America' },
  { code: 'cn', value: 'china', label: 'China', continent: 'Asia' },
  { code: 'co', value: 'colombia', label: 'Colombia', continent: 'South America' },
  { code: 'eg', value: 'egypt', label: 'Egypt', continent: 'Africa' },
  { code: 'fr', value: 'france', label: 'France', continent: 'Europe' },
  { code: 'de', value: 'germany', label: 'Germany', continent: 'Europe' },
  { code: 'it', value: 'italy', label: 'Italy', continent: 'Europe' },
  { code: 'jp', value: 'japan', label: 'Japan', continent: 'Asia' },
  { code: 'ke', value: 'kenya', label: 'Kenya', continent: 'Africa' },
  { code: 'mx', value: 'mexico', label: 'Mexico', continent: 'North America' },
  { code: 'nz', value: 'new-zealand', label: 'New Zealand', continent: 'Oceania' },
  { code: 'ng', value: 'nigeria', label: 'Nigeria', continent: 'Africa' },
  { code: 'za', value: 'south-africa', label: 'South Africa', continent: 'Africa' },
  { code: 'kr', value: 'south-korea', label: 'South Korea', continent: 'Asia' },
  { code: 'gb', value: 'united-kingdom', label: 'United Kingdom', continent: 'Europe' },
  { code: 'us', value: 'united-states', label: 'United States', continent: 'North America' },
];

const CATEGORIES = ['technology', 'design', 'business', 'marketing', 'education', 'health'] as const;

const CATEGORY_LABELS_AR: Record<(typeof CATEGORIES)[number], string> = {
  technology: 'التكنولوجيا',
  design: 'التصميم',
  business: 'الأعمال',
  marketing: 'التسويق',
  education: 'التعليم',
  health: 'الصحة',
};

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  argTypes: {
    items: { control: false, description: 'The options to filter and pick from; plain values, objects or groups.' },
    multiple: { control: 'boolean', description: 'Picks several values and shows them as chips.' },
    autoHighlight: { control: 'boolean', description: 'Highlights the first match while typing.' },
    disabled: { control: 'boolean', description: 'Blocks interaction with the whole combobox.' },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'A text field that filters a list and picks from it. Use `Select` when the list is short and needs no search.',
      },
    },
  },
} satisfies Meta<typeof Combobox>;

export default meta;

type Story = StoryObj<typeof meta>;

function FrameworkItems(): React.JSX.Element {
  return (
    <ComboboxPopup><ComboboxContent>
      <ComboboxEmpty>No items found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent></ComboboxPopup>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A searchable input with a chevron that opens the filtered list.' } } },
  render: () => (
    <Combobox items={FRAMEWORKS}>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" />
      <FrameworkItems />
    </Combobox>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` paints the input with the invalid border.' } } },
  render: () => (
    <Combobox items={FRAMEWORKS}>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" aria-invalid="true" />
      <FrameworkItems />
    </Combobox>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: '`disabled` on the input blocks typing and opening the popup.' } } },
  render: () => (
    <Combobox items={FRAMEWORKS}>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" disabled />
      <FrameworkItems />
    </Combobox>
  ),
};

function MultipleExample(): React.JSX.Element {
  const anchor = useComboboxAnchor();
  return (
    <Combobox multiple autoHighlight items={FRAMEWORKS} defaultValue={[FRAMEWORKS[0]]}>
      <ComboboxChips ref={anchor}>
        <ComboboxValue>
          {(values: string[]) => (
            <React.Fragment>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Frameworks" />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxPopup anchor={anchor}><ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  );
}

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on `ComboboxInput` and `ComboboxChips` sets the field; the popup keeps the field width.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Combobox items={FRAMEWORKS}>
            <ComboboxInput width={width} placeholder="Select a framework" aria-label={width} />
            <FrameworkItems />
          </Combobox>
        </Captioned>
      ))}
    </div>
  ),
};

export const Multiple: Story = {
  parameters: { docs: { description: { story: 'With `multiple`, each pick becomes a chip in a row that the popup anchors to.' } } },
  render: () => <MultipleExample />,
};

export const ClearButton: Story = {
  parameters: { docs: { description: { story: '`showClear` on `ComboboxInput` swaps the chevron for a clear button once a value is set.' } } },
  render: () => (
    <Combobox items={FRAMEWORKS} defaultValue={FRAMEWORKS[0]}>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" showClear />
      <FrameworkItems />
    </Combobox>
  ),
};

export const Groups: Story = {
  parameters: { docs: { description: { story: 'Items grouped under labels, with a separator between groups.' } } },
  render: () => (
    <Combobox items={TIMEZONES}>
      <ComboboxInput placeholder="Select a timezone" aria-label="Timezone" />
      <ComboboxPopup><ComboboxContent>
        <ComboboxEmpty>No timezones found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof TIMEZONES)[number], index: number) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
              {index < TIMEZONES.length - 1 && <ComboboxSeparator />}
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  ),
};

export const CustomItems: Story = {
  parameters: { docs: { description: { story: 'Object items rendered with a title and a description in each row.' } } },
  render: () => (
    <Combobox items={COUNTRIES} itemToStringValue={(country: Country) => country.label}>
      <ComboboxInput placeholder="Search countries..." aria-label="Country" />
      <ComboboxPopup><ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(country: Country) => (
            <ComboboxItem key={country.code} value={country}>
              <div>
                <Text style={{ whiteSpace: 'nowrap' }}>{country.label}</Text>
                <Text variant="caption">
                  {country.continent} ({country.code})
                </Text>
              </div>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  ),
};

export const AutoHighlight: Story = {
  parameters: { docs: { description: { story: '`autoHighlight` highlights the first match so Enter picks it.' } } },
  render: () => (
    <Combobox items={FRAMEWORKS} autoHighlight>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" />
      <FrameworkItems />
    </Combobox>
  ),
};

export const HighlightedMatches: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: '`ComboboxItemText` marks the part of each item that matches the typed text.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole('combobox'), 'js');
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup.querySelectorAll('[data-slot="text-highlight-mark"]')).toHaveLength(JS_MATCHES));
  },
  render: () => (
    <Combobox items={FRAMEWORKS} defaultOpen>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" />
      <ComboboxPopup><ComboboxContent>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              <ComboboxItemText>{item}</ComboboxItemText>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  ),
};

export const Popup: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: '`ComboboxTrigger` opens a popup that holds its own search input.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: () => (
    <Combobox items={COUNTRIES} defaultValue={COUNTRIES[0]}>
      <ComboboxTrigger>
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxPopup><ComboboxContent>
        <ComboboxSearch placeholder="Search" aria-label="Search countries" />
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(country: Country) => (
            <ComboboxItem key={country.code} value={country}>
              {country.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  ),
};

export const WithInputGroup: Story = {
  parameters: {
    // The popup renders in a portal, so the story opens it in `play` and captures the trigger with its popup.
    screenshot: 'popup',
    docs: { description: { story: 'Children of `ComboboxInput` render as input group addons, such as a leading icon; the popup lines up with the whole group.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox', { name: 'Timezone' }));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: () => (
    <Combobox items={TIMEZONES}>
      <ComboboxInput placeholder="Select a timezone" aria-label="Timezone">
        <InputGroupAddon>
          <Icon name="globe" />
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxPopup><ComboboxContent>
        <ComboboxEmpty>No timezones found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof TIMEZONES)[number]) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent></ComboboxPopup>
    </Combobox>
  ),
};

function RtlExample(): React.JSX.Element {
  const anchor = useComboboxAnchor();
  return (
    <Field dir="rtl">
      <FieldLabel>الفئات</FieldLabel>
      <Combobox
        multiple
        autoHighlight
        items={CATEGORIES}
        defaultValue={[CATEGORIES[0]]}
        itemToStringValue={(item: (typeof CATEGORIES)[number]) => CATEGORY_LABELS_AR[item]}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: (typeof CATEGORIES)[number][]) => (
              <React.Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{CATEGORY_LABELS_AR[value]}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="أضف فئات" aria-label="الفئات" />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxPopup anchor={anchor} dir="rtl"><ComboboxContent>
          <ComboboxEmpty>لم يتم العثور على فئات.</ComboboxEmpty>
          <ComboboxList>
            {(item: (typeof CATEGORIES)[number]) => (
              <ComboboxItem key={item} value={item}>
                {CATEGORY_LABELS_AR[item]}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent></ComboboxPopup>
      </Combobox>
    </Field>
  );
}

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left field the chips, input and popup mirror.' } } },
  render: () => <RtlExample />,
};
