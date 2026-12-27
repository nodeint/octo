import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FieldWidth } from '@workspace/ds';
import { Box } from '@workspace/ds/box';
import { Combobox } from '@workspace/ds/combobox';
import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { Text } from '@workspace/ds/text';
import { TextHighlight } from '@workspace/ds/text-highlight';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { ComboboxField, ComboboxGroupTitle, ComboboxOption, ComboboxSurface } from '../support/combobox';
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
  component: Combobox.Root,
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
} satisfies Meta<typeof Combobox.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

function RemovableChip({ children, ...props }: Combobox.Chip.Props): React.JSX.Element {
  return (
    <Combobox.Chip {...props}>
      {children}
      <Combobox.ChipRemove><Icon name="x" /></Combobox.ChipRemove>
    </Combobox.Chip>
  );
}

/** Marks the part of `text` that matches the search input. */
function MatchedText({ text }: { text: string }): React.JSX.Element {
  const query = Combobox.useQuery();

  return (
    <TextHighlight.Root>
      {TextHighlight.split(text, query).map((segment, index) => (
        segment.highlighted
          ? <TextHighlight.Mark key={index}>{segment.text}</TextHighlight.Mark>
          : <React.Fragment key={index}>{segment.text}</React.Fragment>
      ))}
    </TextHighlight.Root>
  );
}

function FrameworkItems(): React.JSX.Element {
  return (
    <ComboboxSurface>
      <Combobox.Empty>No items found.</Combobox.Empty>
      <Combobox.List>
        {(item: string) => (
          <ComboboxOption key={item} value={item}>
            {item}
          </ComboboxOption>
        )}
      </Combobox.List>
    </ComboboxSurface>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A searchable input with a chevron that opens the filtered list.' } } },
  render: () => (
    <Combobox.Root items={FRAMEWORKS}>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" />
      <FrameworkItems />
    </Combobox.Root>
  ),
};

export const Invalid: Story = {
  parameters: { docs: { description: { story: '`aria-invalid` paints the input with the invalid border.' } } },
  render: () => (
    <Combobox.Root items={FRAMEWORKS}>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" aria-invalid="true" />
      <FrameworkItems />
    </Combobox.Root>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: '`disabled` on the input group, input and button blocks typing and opening the popup.' } } },
  render: () => (
    <Combobox.Root items={FRAMEWORKS}>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" disabled />
      <FrameworkItems />
    </Combobox.Root>
  ),
};

function MultipleExample(): React.JSX.Element {
  const anchor = Combobox.useAnchor();
  return (
    <Combobox.Root multiple autoHighlight items={FRAMEWORKS} defaultValue={[FRAMEWORKS[0]]}>
      <Combobox.Chips ref={anchor}>
        <Combobox.Value>
          {(values: string[]) => (
            <React.Fragment>
              {values.map((value) => (
                <RemovableChip key={value}>{value}</RemovableChip>
              ))}
              <Combobox.ChipsInput aria-label="Frameworks" />
            </React.Fragment>
          )}
        </Combobox.Value>
      </Combobox.Chips>
      <ComboboxSurface anchor={anchor}>
        <Combobox.Empty>No items found.</Combobox.Empty>
        <Combobox.List>
          {(item: string) => (
            <ComboboxOption key={item} value={item}>
              {item}
            </ComboboxOption>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  );
}

export const Widths: Story = {
  parameters: { docs: { description: { story: '`width` on `Combobox.InputGroup` and `Combobox.Chips` sets the field; the popup keeps the field width.' } } },
  render: () => (
    <Box style={{ display: 'grid', gap: '1rem' }}>
      {WIDTHS.map((width) => (
        <Captioned key={width} caption={width}>
          <Combobox.Root items={FRAMEWORKS}>
            <ComboboxField width={width} placeholder="Select a framework" aria-label={width} />
            <FrameworkItems />
          </Combobox.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Multiple: Story = {
  parameters: { docs: { description: { story: 'With `multiple`, each pick becomes a chip in a row that the popup anchors to.' } } },
  render: () => <MultipleExample />,
};

export const ClearButton: Story = {
  parameters: { docs: { description: { story: '`Combobox.Clear` beside the input trigger replaces the chevron once a value is set.' } } },
  render: () => (
    <Combobox.Root items={FRAMEWORKS} defaultValue={FRAMEWORKS[0]}>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" showClear />
      <FrameworkItems />
    </Combobox.Root>
  ),
};

export const Groups: Story = {
  parameters: { docs: { description: { story: 'Items grouped under labels, with a separator between groups.' } } },
  render: () => (
    <Combobox.Root items={TIMEZONES}>
      <ComboboxField placeholder="Select a timezone" aria-label="Timezone" />
      <ComboboxSurface>
        <Combobox.Empty>No timezones found.</Combobox.Empty>
        <Combobox.List>
          {(group: (typeof TIMEZONES)[number], index: number) => (
            <Combobox.Group key={group.value} items={group.items}>
              <ComboboxGroupTitle>{group.value}</ComboboxGroupTitle>
              <Combobox.Collection>
                {(item: string) => (
                  <ComboboxOption key={item} value={item}>
                    {item}
                  </ComboboxOption>
                )}
              </Combobox.Collection>
              {index < TIMEZONES.length - 1 && <Combobox.Separator />}
            </Combobox.Group>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  ),
};

export const CustomItems: Story = {
  parameters: { docs: { description: { story: 'Object items rendered with a title and a description in each row.' } } },
  render: () => (
    <Combobox.Root items={COUNTRIES} itemToStringValue={(country: Country) => country.label}>
      <ComboboxField placeholder="Search countries..." aria-label="Country" />
      <ComboboxSurface>
        <Combobox.Empty>No countries found.</Combobox.Empty>
        <Combobox.List>
          {(country: Country) => (
            <ComboboxOption key={country.code} value={country}>
              <Box>
                <Text style={{ whiteSpace: 'nowrap' }}>{country.label}</Text>
                <Text variant="caption">
                  {country.continent} ({country.code})
                </Text>
              </Box>
            </ComboboxOption>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  ),
};

export const AutoHighlight: Story = {
  parameters: { docs: { description: { story: '`autoHighlight` highlights the first match so Enter picks it.' } } },
  render: () => (
    <Combobox.Root items={FRAMEWORKS} autoHighlight>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" />
      <FrameworkItems />
    </Combobox.Root>
  ),
};

export const HighlightedMatches: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: '`TextHighlight` inside `Combobox.ItemText` marks the part of each item that matches `Combobox.useQuery`.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole('combobox'), 'js');
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup.querySelectorAll('[data-text-highlight="mark"]')).toHaveLength(JS_MATCHES));
  },
  render: () => (
    <Combobox.Root items={FRAMEWORKS} defaultOpen>
      <ComboboxField placeholder="Select a framework" aria-label="Framework" />
      <ComboboxSurface>
        <Combobox.List>
          {(item: string) => (
            <ComboboxOption key={item} value={item}>
              <Combobox.ItemText><MatchedText text={item} /></Combobox.ItemText>
            </ComboboxOption>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  ),
};

export const Popup: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: '`Combobox.Trigger` opens a popup that holds its own search input.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: () => (
    <Combobox.Root items={COUNTRIES} defaultValue={COUNTRIES[0]}>
      <Combobox.Trigger>
        <Combobox.Value />
        <Combobox.Icon />
      </Combobox.Trigger>
      <ComboboxSurface>
        <Combobox.InputGroup variant="ghost">
          <InputGroup.Addon>
            <Combobox.Icon render={<Icon name="search" />} />
          </InputGroup.Addon>
          <Combobox.Input placeholder="Search" aria-label="Search countries" />
        </Combobox.InputGroup>
        <Combobox.Empty>No items found.</Combobox.Empty>
        <Combobox.List>
          {(country: Country) => (
            <ComboboxOption key={country.code} value={country}>
              {country.label}
            </ComboboxOption>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  ),
};

export const WithInputGroup: Story = {
  parameters: {
    // The popup renders in a portal, so the story opens it in `play` and captures the trigger with its popup.
    screenshot: 'popup',
    docs: { description: { story: 'An `InputGroup.Addon` in `Combobox.InputGroup` adds to the field, such as a leading icon; the popup lines up with the whole group.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox', { name: 'Timezone' }));
    const popup = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    await waitFor(() => expect(popup).toBeVisible());
  },
  render: () => (
    <Combobox.Root items={TIMEZONES}>
      <ComboboxField placeholder="Select a timezone" aria-label="Timezone">
        <InputGroup.Addon>
          <Icon name="globe" />
        </InputGroup.Addon>
      </ComboboxField>
      <ComboboxSurface>
        <Combobox.Empty>No timezones found.</Combobox.Empty>
        <Combobox.List>
          {(group: (typeof TIMEZONES)[number]) => (
            <Combobox.Group key={group.value} items={group.items}>
              <ComboboxGroupTitle>{group.value}</ComboboxGroupTitle>
              <Combobox.Collection>
                {(item: string) => (
                  <ComboboxOption key={item} value={item}>
                    {item}
                  </ComboboxOption>
                )}
              </Combobox.Collection>
            </Combobox.Group>
          )}
        </Combobox.List>
      </ComboboxSurface>
    </Combobox.Root>
  ),
};

function RtlExample(): React.JSX.Element {
  const anchor = Combobox.useAnchor();
  return (
    <Field.Root dir="rtl">
      <Field.Label>الفئات</Field.Label>
      <Combobox.Root
        multiple
        autoHighlight
        items={CATEGORIES}
        defaultValue={[CATEGORIES[0]]}
        itemToStringValue={(item: (typeof CATEGORIES)[number]) => CATEGORY_LABELS_AR[item]}
      >
        <Combobox.Chips ref={anchor}>
          <Combobox.Value>
            {(values: (typeof CATEGORIES)[number][]) => (
              <React.Fragment>
                {values.map((value) => (
                  <RemovableChip key={value}>{CATEGORY_LABELS_AR[value]}</RemovableChip>
                ))}
                <Combobox.ChipsInput placeholder="أضف فئات" aria-label="الفئات" />
              </React.Fragment>
            )}
          </Combobox.Value>
        </Combobox.Chips>
        <ComboboxSurface anchor={anchor} dir="rtl">
          <Combobox.Empty>لم يتم العثور على فئات.</Combobox.Empty>
          <Combobox.List>
            {(item: (typeof CATEGORIES)[number]) => (
              <ComboboxOption key={item} value={item}>
                {CATEGORY_LABELS_AR[item]}
              </ComboboxOption>
            )}
          </Combobox.List>
        </ComboboxSurface>
      </Combobox.Root>
    </Field.Root>
  );
}

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left field the chips, input and popup mirror.' } } },
  render: () => <RtlExample />,
};

function QueryReadout(): React.JSX.Element {
  return <Text data-testid="query" variant="description">{`Query: ${Combobox.useQuery()}`}</Text>;
}

export const CanceledInput: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'A canceled input change leaves the input and `Combobox.useQuery` as they were. Runs only under Vitest.' } },
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('combobox');
    await userEvent.type(input, 'j1');
    await expect(input).toHaveValue('j');
    await expect(canvas.getByTestId('query').textContent).toBe('Query: j');
  },
  render: () => (
    <Combobox.Root
      items={FRAMEWORKS}
      open={false}
      onInputValueChange={(value, details) => {
        if (value.includes('1')) {
          details.cancel();
        }
      }}
    >
      <ComboboxField placeholder="Letters only" aria-label="Framework" />
      <QueryReadout />
    </Combobox.Root>
  ),
};

export const TriggerButtonTypes: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger is `type="button"` unless the caller passes a `type`, also with a custom `render`. Runs only under Vitest.' } } },
  play: async ({ canvasElement }) => {
    const types = Array.from(canvasElement.querySelectorAll('button'), (button) => button.type);
    await expect(types).toEqual(['button', 'submit', 'reset', 'button']);
  },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem' }}>
      {([undefined, 'submit', 'reset'] as const).map((type) => (
        <Combobox.Root key={String(type)} items={FRAMEWORKS}>
          <Combobox.Trigger type={type}>{type ?? 'default'}</Combobox.Trigger>
        </Combobox.Root>
      ))}
      <Combobox.Root items={FRAMEWORKS}>
        <Combobox.Trigger render={<button />}>custom</Combobox.Trigger>
      </Combobox.Root>
    </Box>
  ),
};
