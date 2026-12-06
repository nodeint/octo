import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Accordion,
  AccordionGuide,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  type AccordionProps,
  AccordionSeparator,
  AccordionTrigger,
} from '@workspace/ds/accordion';
import { Text } from '@workspace/ds/text';
import { Fragment } from 'react';
import { expect, userEvent, within } from 'storybook/test';

const ITEMS = [
  { value: 'build', title: 'Build settings', body: 'Build command pnpm build, output directory dist.' },
  { value: 'env', title: 'Environment variables', body: 'Variables are injected at build and run time.' },
  { value: 'domains', title: 'Domains', body: 'Attach a custom domain to this deployment.' },
] as const;

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    multiple: { control: 'boolean', description: 'Lets several items stay open at once.' },
    disabled: { control: 'boolean', description: 'Disables every trigger.' },
    defaultValue: { control: false, description: 'The values of the items open at first.' },
    onValueChange: { control: false, description: 'Receives the values of the open items.' },
    render: { control: false, description: 'Replaces the default Stack root.' },
    children: { control: false, description: 'The items, each with a trigger and a panel.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'A group of disclosures where each item opens one panel. Use it for several related sections; '
          + 'use Collapsible for a single region. It shares the disclosure recipe with Collapsible.',
      },
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

function Items({ guide = false }: { guide?: boolean }): React.JSX.Element {
  return (
    <>
      {ITEMS.map((item, index) => (
        <Fragment key={item.value}>
          {index > 0 && !guide && <AccordionSeparator />}
          <AccordionItem value={item.value}>
            <AccordionHeader>
              <AccordionTrigger>
                {item.title}
                <AccordionIcon />
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>
              {guide
                ? <AccordionGuide py="sm"><Text variant="description">{item.body}</Text></AccordionGuide>
                : <Text variant="description">{item.body}</Text>}
            </AccordionPanel>
          </AccordionItem>
        </Fragment>
      ))}
    </>
  );
}

export const Demo: Story = {
  args: { multiple: false, disabled: false, defaultValue: ['build'] },
  parameters: {
    docs: { description: { story: 'Open an item with its trigger; use the controls to allow several open items or disable it.' } },
  },
  render: (args: AccordionProps) => <Accordion {...args}><Items /></Accordion>,
};

export const Multiple: Story = {
  parameters: {
    docs: { description: { story: 'With `multiple`, opening an item leaves the others open.' } },
  },
  render: () => <Accordion multiple defaultValue={['build', 'env']}><Items /></Accordion>,
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'A disabled accordion keeps its open state and ignores the triggers.' } },
  },
  render: () => <Accordion disabled defaultValue={['build']}><Items /></Accordion>,
};

export const WithGuide: Story = {
  parameters: {
    docs: { description: { story: 'An `AccordionGuide` in each panel draws a guide line instead of separators between items.' } },
  },
  render: () => <Accordion defaultValue={['build']}><Items guide /></Accordion>,
};

export const SingleOpen: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Opening a second item closes the first when `multiple` is off.' } },
  },
  render: () => <Accordion><Items /></Accordion>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const build = canvas.getByRole('button', { name: 'Build settings' });
    const env = canvas.getByRole('button', { name: 'Environment variables' });
    await userEvent.click(build);
    await expect(build).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(env);
    await expect(env).toHaveAttribute('aria-expanded', 'true');
    await expect(build).toHaveAttribute('aria-expanded', 'false');
  },
};
