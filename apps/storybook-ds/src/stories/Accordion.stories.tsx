import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from '@workspace/ds/accordion';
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
  component: Accordion.Root,
  tags: ['autodocs'],
  argTypes: {
    multiple: { control: 'boolean', description: 'Lets several items stay open at once.' },
    disabled: { control: 'boolean', description: 'Disables every trigger.' },
    defaultValue: { control: false, description: 'The values of the items open at first.' },
    onValueChange: { control: false, description: 'Receives the values of the open items.' },
    gap: { control: false, description: 'The gap between items of the default Stack root. Defaults to `sm`.' },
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
} satisfies Meta<typeof Accordion.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

function Items({ guide = false }: { guide?: boolean }): React.JSX.Element {
  return (
    <>
      {ITEMS.map((item, index) => (
        <Fragment key={item.value}>
          {index > 0 && !guide && <Accordion.Separator />}
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger>
                {item.title}
                <Accordion.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              {guide
                ? <Accordion.Guide><Text variant="description">{item.body}</Text></Accordion.Guide>
                : <Text variant="description">{item.body}</Text>}
            </Accordion.Panel>
          </Accordion.Item>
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
  render: (args: Accordion.Root.Props) => <Accordion.Root {...args}><Items /></Accordion.Root>,
};

export const Multiple: Story = {
  parameters: {
    docs: { description: { story: 'With `multiple`, opening an item leaves the others open.' } },
  },
  render: () => <Accordion.Root multiple defaultValue={['build', 'env']}><Items /></Accordion.Root>,
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'A disabled accordion keeps its open state and ignores the triggers.' } },
  },
  render: () => <Accordion.Root disabled defaultValue={['build']}><Items /></Accordion.Root>,
};

export const WithGuide: Story = {
  parameters: {
    docs: { description: { story: 'An `Accordion.Guide` in each panel draws a guide line instead of separators between items.' } },
  },
  render: () => <Accordion.Root defaultValue={['build']}><Items guide /></Accordion.Root>,
};

export const SingleOpen: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Opening a second item closes the first when `multiple` is off.' } },
  },
  render: () => <Accordion.Root><Items /></Accordion.Root>,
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
