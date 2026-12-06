import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ButtonSize } from '@workspace/ui';
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPopup,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Field,
  FieldDescription,
  FieldLabel,
  Icon,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Stack,
  Textarea,
} from '@workspace/ui';
import { useState } from 'react';

const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly ButtonSize[];

const SIZE_LABELS = {
  sm: 'Small',
  md: 'Default',
  lg: 'Large',
} as const satisfies Record<(typeof SIZES)[number], string>;

const meta = {
  title: 'General/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    variant: { control: 'inline-radio', options: ['outline', 'secondary', 'primary'] },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

function MoreOptionsMenu(): React.JSX.Element {
  const [label, setLabel] = useState('personal');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
      
        shape="icon"
        aria-label="More Options"
      >
        <Icon name="more-horizontal" />
      </DropdownMenuTrigger>
      <DropdownMenuPopup align="end"><DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Icon name="check" />
            Mark as Read
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon name="file-archive" />
            Archive
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Icon name="history" />
            Snooze
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon name="calendar" />
            Add to Calendar
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon name="list-filter" />
            Add to List
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon name="tag" />
              Label As...
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent><DropdownMenuContent>
              <DropdownMenuRadioGroup value={label} onValueChange={setLabel}>
                <DropdownMenuRadioItem value="personal">
                  Personal
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="work">Work</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="other">
                  Other
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent></DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive">
            <Icon name="trash-2" />
            Trash
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent></DropdownMenuPopup>
    </DropdownMenu>
  );
}

export const Playground: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'Nest `ButtonGroup` components to space groups apart, and combine buttons with a `DropdownMenu` for extra actions.',
      },
    },
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroup>
        <Button shape="icon" aria-label="Go Back">
          <Icon name="arrow-left" />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Archive</Button>
        <Button>Report</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Snooze</Button>
        <MoreOptionsMenu />
      </ButtonGroup>
    </ButtonGroup>
  ),
};

export const Orientation: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'Set the `orientation` prop to change the direction of the group.',
      },
    },
  },
  args: { orientation: 'vertical', 'aria-label': 'Media controls' },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button shape="icon" aria-label="Increase">
        <Icon name="plus" />
      </Button>
      <Button shape="icon" aria-label="Decrease">
        <Icon name="minus" />
      </Button>
    </ButtonGroup>
  ),
};

export const Size: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'Control the size of the buttons using the `size` prop on each button.',
      },
    },
  },
  render: () => (
    <Stack gap="2xl">
      {SIZES.map((size) => (
        <ButtonGroup key={size}>
          <Button size={size}>
            {SIZE_LABELS[size]}
          </Button>
          <Button size={size}>
            Button
          </Button>
          <Button size={size}>
            Group
          </Button>
          <Button
          
            size={size}
            shape="icon"
            aria-label="Add"
          >
            <Icon name="plus" />
          </Button>
        </ButtonGroup>
      ))}
    </Stack>
  ),
};

export const Nested: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          '`ButtonGroup` components can be nested to create complex layouts with spacing between groups.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <ButtonGroup>
        <Button shape="icon" aria-label="Add">
          <Icon name="plus" />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Archive</Button>
        <Button>Report</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

export const Split: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'Create a split button by pairing a primary action with an icon button, divided by a `ButtonGroupSeparator`.',
      },
    },
  },
  render: () => (
    <ButtonGroup variant="secondary">
      <Button>Button</Button>
      <ButtonGroupSeparator />
      <Button shape="icon" aria-label="Add">
        <Icon name="plus" />
      </Button>
    </ButtonGroup>
  ),
};

export const WithDropdownMenu: Story = {
  name: 'Dropdown Menu',
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'Create a split button group with a `DropdownMenu` component.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <Button>Follow</Button>
      <DropdownMenu>
        <DropdownMenuTrigger
        
          shape="icon"
          aria-label="More Options"
        >
          <Icon name="chevron-down" />
        </DropdownMenuTrigger>
        <DropdownMenuPopup align="end"><DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Icon name="eye-off" />
              Mute Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon name="check" />
              Mark as Read
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon name="triangle-alert" />
              Report Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon name="octagon-x" />
              Block User
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon name="external-link" />
              Share Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon name="copy" />
              Copy Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">
              <Icon name="trash" />
              Delete Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent></DropdownMenuPopup>
      </DropdownMenu>
    </ButtonGroup>
  ),
};

export const Variants: Story = {
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story:
          'A `variant` on the group sets the fill, text and border of the buttons inside, over their own variant. Focus, invalid and disabled paint stay with the child.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {(['outline', 'secondary', 'primary'] as const).map((variant) => (
        <ButtonGroup key={variant} variant={variant}>
          <Button>Save</Button>
          <Button>Cancel</Button>
          <Button shape="icon" aria-label="Send">
            <Icon name="arrow-right" />
          </Button>
          <Button shape="icon" aria-label="Clear" disabled>
            <Icon name="check" />
          </Button>
        </ButtonGroup>
      ))}
    </Stack>
  ),
};

export const WithPopover: Story = {
  name: 'Popover',
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        story: 'Use a `Popover` component with a button group.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <Button>
        <Icon name="bot" />
        Copilot
      </Button>
      <Popover>
        <PopoverTrigger
          render={
            <Button
            
              shape="icon"
              aria-label="Open Popover"
            />
          }
        >
          <Icon name="chevron-down" />
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverHeader>
            <PopoverTitle>Start a new task with Copilot</PopoverTitle>
            <PopoverDescription>
              Describe your task in natural language.
            </PopoverDescription>
          </PopoverHeader>
          <Field>
            <FieldLabel htmlFor="task" className="sr-only">
              Task Description
            </FieldLabel>
            <Textarea id="task" placeholder="I need to..." />
            <FieldDescription>
              Copilot will open a pull request for review.
            </FieldDescription>
          </Field>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  ),
};
