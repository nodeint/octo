import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { ButtonGroup, ButtonGroupSeparator } from '@workspace/ds/button-group';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPopup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { ArrowIcon, PlusIcon } from '../support/icons';
import { Matrix } from '../support/matrix';

const VARIANTS = ['outline', 'secondary', 'primary'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const ORIENTATIONS = ['horizontal', 'vertical'] as const;

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'inline-radio', options: ORIENTATIONS, description: 'The direction the items join in. Default `horizontal`.' },
    variant: { control: 'inline-radio', options: VARIANTS, description: 'Sets the fill, text and border of the buttons inside, over their own variant. Default `outline`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale. The items inside take it and cannot override it.' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { variant: 'outline', orientation: 'horizontal' },
  parameters: {
    docs: {
      description: {
        component: [
          'Joins adjacent buttons into one connected control with shared borders and rounded end caps.',
          'Use it for related actions; use `InputGroup` to attach a button to a field.',
          '',
          '- A nested `ButtonGroup` is spaced from its siblings instead of joined.',
          '- `ButtonGroupSeparator` divides items.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'Three joined buttons. Use the controls to change the variant, size and orientation.' } } },
  render: (args) => (
    <ButtonGroup {...args} aria-label="Actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every group variant over buttons; the last button is disabled.' } } },
  render: () => (
    <Stack gap="lg">
      {VARIANTS.map((variant) => (
        <ButtonGroup key={variant} variant={variant} aria-label={variant}>
          <Button>Save</Button>
          <Button>Cancel</Button>
          <Button shape="icon" aria-label="Send"><ArrowIcon /></Button>
          <Button shape="icon" aria-label="Add" disabled><PlusIcon /></Button>
        </ButtonGroup>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first; the group size sets each item.' } } },
  render: () => (
    <Matrix rows={['size']} columns={SIZES}>
      {(_row, size) => (
        <ButtonGroup size={size} aria-label={size}>
          <Button variant="outline">One</Button>
          <Button variant="outline">Two</Button>
          <Button variant="outline" shape="icon" aria-label="Add"><PlusIcon /></Button>
        </ButtonGroup>
      )}
    </Matrix>
  ),
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'A horizontal and a vertical group.' } } },
  render: () => (
    <Matrix rows={['orientation']} columns={ORIENTATIONS}>
      {(_row, orientation) => (
        <ButtonGroup orientation={orientation} aria-label={orientation}>
          <Button variant="outline" shape="icon" aria-label="Increase"><PlusIcon /></Button>
          <Button variant="outline" shape="icon" aria-label="Next"><ArrowIcon /></Button>
        </ButtonGroup>
      )}
    </Matrix>
  ),
};

export const Nested: Story = {
  parameters: { docs: { description: { story: 'Nested groups are spaced apart, each joined inside.' } } },
  render: () => (
    <ButtonGroup aria-label="Toolbar">
      <ButtonGroup>
        <Button variant="outline" shape="icon" aria-label="Add"><PlusIcon /></Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Report</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

export const Split: Story = {
  parameters: { docs: { description: { story: 'A split button: a primary action and an icon button divided by a `ButtonGroupSeparator`.' } } },
  render: () => (
    <Stack gap="lg">
      {VARIANTS.map((variant) => (
        <ButtonGroup variant={variant} aria-label="Split">
          <Button>Button</Button>
          <ButtonGroupSeparator />
          <Button shape="icon" aria-label="Add"><PlusIcon /></Button>
        </ButtonGroup>
      ))}
    </Stack>
  ),
};

export const WithDropdownMenu: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'A split button whose trailing icon button opens a `DropdownMenu` of related actions.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'More Options' }));
    const menu = await within(canvasElement.ownerDocument.body).findByRole('menu');
    await waitFor(() => expect(menu).toBeVisible());
  },
  render: () => (
    <ButtonGroup aria-label="Conversation">
      <Button variant="outline">Follow</Button>
      <DropdownMenu>
        <DropdownMenuTrigger variant="outline" shape="icon" aria-label="More Options">
          <Icon name="chevron-down" />
        </DropdownMenuTrigger>
        <DropdownMenuPopup align="end">
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem><Icon name="eye-off" />Mute Conversation</DropdownMenuItem>
              <DropdownMenuItem><Icon name="check" />Mark as Read</DropdownMenuItem>
              <DropdownMenuItem><Icon name="triangle-alert" />Report Conversation</DropdownMenuItem>
              <DropdownMenuItem><Icon name="copy" />Copy Conversation</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive"><Icon name="trash" />Delete Conversation</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenuPopup>
      </DropdownMenu>
    </ButtonGroup>
  ),
};
