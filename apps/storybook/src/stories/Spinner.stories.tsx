import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  Item,
  ItemContent,
  ItemTitle,
  Media,
  Spinner,
  Stack,
} from '@workspace/ui';

import { storyWidthDecorator } from '../story-width';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/spinner:
 * - Spinner has no size prop. The Size story sets `width` and `height` through inline styles.
 * - The Customization example swaps the glyph through a Tailwind class; the component has no such hook, so it
 *   is omitted. The Input Group story uses a disabled `Input`.
 * - The RTL story uses a `dir="rtl"` wrapper instead of the shadcn translation helper.
 */

const meta = {
  title: 'Data Display/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: { storyWidth: 'md' },
  decorators: [storyWidthDecorator],
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Item variant="secondary">
      <Media>
        <Spinner />
      </Media>
      <ItemContent>
        <ItemTitle>Processing payment...</ItemTitle>
      </ItemContent>
      <span>$100.00</span>
    </Item>
  ),
};

export const Size: Story = {
  render: () => (
    <Stack orientation="horizontal" gap="2xl">
      {['0.75rem', '1rem', '1.5rem', '2rem'].map((size) => (
        <Spinner key={size} style={{ width: size, height: size }} />
      ))}
    </Stack>
  ),
};

export const InButton: Story = {
  name: 'Button',
  render: () => (
    <Stack gap="lg">
      <Button disabled>
        <Spinner />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <Spinner />
        Please wait
      </Button>
      <Button variant="secondary" disabled>
        <Spinner />
        Processing
      </Button>
    </Stack>
  ),
};

export const InBadge: Story = {
  name: 'Badge',
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      <Badge>
        <Spinner />
        Syncing
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline">
        <Spinner />
        Processing
      </Badge>
    </Stack>
  ),
};

export const InputGroupStory: Story = {
  name: 'Input Group',
  render: () => (
    <InputGroup>
      <Input aria-label="Message" placeholder="Send a message..." disabled />
      <InputGroupAddon align="inline-end">
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const InEmpty: Story = {
  name: 'Empty',
  parameters: { storyWidth: 'lg' },
  render: () => (
    <Empty>
      <Media size="md">
        <Spinner />
      </Media>
      <EmptyHeader>
        <EmptyTitle>Processing your request</EmptyTitle>
        <EmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">
          <Icon name="x" />
          Cancel
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

export const Rtl: Story = {
  name: 'RTL',
  render: () => (
    <div dir="rtl">
      <Item variant="secondary">
        <Media>
          <Spinner />
        </Media>
        <ItemContent>
          <ItemTitle>جاري معالجة الدفع...</ItemTitle>
        </ItemContent>
        <span>١٠٠.٠٠ دولار</span>
      </Item>
    </div>
  ),
};
