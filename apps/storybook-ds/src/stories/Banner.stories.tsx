import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';

import { Captioned } from '../support/matrix';

const VARIANTS = [
  'base',
  'primary',
  'info',
  'success',
  'warning',
  'destructive',
] as const satisfies readonly Banner.Variant[];

const SIZES = ['sm', 'md'] as const;
type Emphasis = NonNullable<Banner.Root.Props['emphasis']>;

const EMPHASES = [
  { emphasis: 'control-solid', bordered: false, mediaEmphasis: 'surface', mediaBordered: false },
  { emphasis: 'control-soft', bordered: false, mediaEmphasis: 'control-solid', mediaBordered: false },
  { emphasis: 'control-ghost', bordered: true, mediaEmphasis: 'control-soft', mediaBordered: false },
] as const satisfies readonly {
  emphasis: Emphasis;
  bordered: boolean;
  mediaEmphasis: Emphasis;
  mediaBordered: boolean;
}[];

const BORDERLESS_VARIANTS = [
  { variant: 'base', icon: 'info', description: 'A neutral callout for general information.' },
  { variant: 'primary', icon: 'info', description: 'A highlighted callout for the main message.' },
  { variant: 'info', icon: 'info', description: 'A new version is available.' },
  { variant: 'success', icon: 'circle-check', description: 'Your changes have been saved.' },
  { variant: 'warning', icon: 'triangle-alert', description: 'Your storage is almost full.' },
  { variant: 'destructive', icon: 'octagon-x', description: 'Something went wrong. Please try again.' },
] as const satisfies readonly { variant: Banner.Variant; icon: string; description: string }[];

const meta = {
  title: 'Components/Banner',
  component: Banner.Root,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'inline-radio', options: ['sm', 'md'], description: 'The type set of the title and description.' },
    emphasis: {
      control: 'select',
      options: ['control-solid', 'control-soft', 'control-ghost'],
      description: 'How the banner paints in its tone.',
    },
    bordered: { control: 'boolean', description: 'Draws the border around the banner.' },
  },
  decorators: [
    (Story) => (
      <Box style={{ width: '100%', maxWidth: 448 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof Banner.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/*
 * The icon catalog has no circle-alert glyph, so the destructive stories use octagon-x.
 */

export const Demo: Story = {
  render: (args) => (
    <Stack gap="xl">
      <Banner.Root {...args}>
        <Banner.Icon><Icon name="circle-check" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Payment successful</Banner.Title>
          <Banner.Description>
            Your payment of $29.99 has been processed. A receipt has been sent to your email address.
          </Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args}>
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>New feature available</Banner.Title>
          <Banner.Description>
            We&apos;ve added dark mode support. You can enable it in your account settings.
          </Banner.Description>
        </Banner.Content>
      </Banner.Root>
    </Stack>
  ),
};

export const Basic: Story = {
  render: (args) => (
    <Banner.Root {...args}>
      <Banner.Icon><Icon name="circle-check" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>Account updated successfully</Banner.Title>
        <Banner.Description>
          Your profile information has been saved. Changes will be reflected immediately.
        </Banner.Description>
      </Banner.Content>
    </Banner.Root>
  ),
};

export const Destructive: Story = {
  render: (args) => (
    <Banner.Root {...args} variant="destructive">
      <Banner.Icon><Icon name="octagon-x" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>Payment failed</Banner.Title>
        <Banner.Description>
          Your payment could not be processed. Please check your payment method and try again.
        </Banner.Description>
      </Banner.Content>
    </Banner.Root>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <Stack gap="xl">
      <Banner.Root {...args} variant="base">
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Base</Banner.Title>
          <Banner.Description>A neutral callout for general information.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args} variant="primary">
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Primary</Banner.Title>
          <Banner.Description>A highlighted callout for the main message.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args} variant="info">
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Info</Banner.Title>
          <Banner.Description>A new version is available.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args} variant="success">
        <Banner.Icon><Icon name="circle-check" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Success</Banner.Title>
          <Banner.Description>Your changes have been saved.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args} variant="warning">
        <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Warning</Banner.Title>
          <Banner.Description>Your storage is almost full.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args} variant="destructive">
        <Banner.Icon><Icon name="octagon-x" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>Destructive</Banner.Title>
          <Banner.Description>Something went wrong. Please try again.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Both sizes; `md` is the default and sets the larger type and padding.' } } },
  render: (args) => (
    <Stack gap="xl">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Banner.Root {...args} size={size}>
            <Banner.Media>
              <Icon name="info" />
            </Banner.Media>
            <Banner.Content>
              <Banner.Title>New feature available</Banner.Title>
              <Banner.Description>You can enable dark mode in your account settings.</Banner.Description>
            </Banner.Content>
            <Banner.Action>
              <Button size="xs">Enable</Button>
            </Banner.Action>
          </Banner.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Emphases: Story = {
  parameters: {
    docs: {
      description: { story: 'Every emphasis of the banner, each with its own border and a media painted to stand apart.' },
    },
  },
  render: (args) => (
    <Stack gap="xl">
      {EMPHASES.map(({ emphasis, bordered, mediaEmphasis, mediaBordered }) => (
        <Captioned
          key={emphasis}
          caption={emphasis}
        >
          <Banner.Root {...args} variant="primary" emphasis={emphasis} bordered={bordered}>
            <Banner.Media emphasis={mediaEmphasis} bordered={mediaBordered}>
              <Icon name="info" />
            </Banner.Media>
            <Banner.Content>
              <Banner.Title>New feature available</Banner.Title>
              <Banner.Description>You can enable dark mode in your account settings.</Banner.Description>
            </Banner.Content>
          </Banner.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Borderless: Story = {
  parameters: {
    docs: { description: { story: '`bordered={false}` removes the border from every variant, leaving only the subtle fill.' } },
  },
  render: (args) => (
    <Stack gap="xl">
      {BORDERLESS_VARIANTS.map(({ variant, icon, description }) => (
        <Banner.Root key={variant} {...args} variant={variant} bordered={false}>
          <Banner.Icon><Icon name={icon} /></Banner.Icon>
          <Banner.Content>
            <Banner.Title>{variant}</Banner.Title>
            <Banner.Description>{description}</Banner.Description>
          </Banner.Content>
        </Banner.Root>
      ))}
    </Stack>
  ),
};

export const Action: Story = {
  render: (args) => (
    <Banner.Root {...args}>
      <Banner.Content>
        <Banner.Title>Dark mode is now available</Banner.Title>
        <Banner.Description>Enable it under your profile settings to get started.</Banner.Description>
      </Banner.Content>
      <Banner.Action>
        <Button size="xs">Enable</Button>
      </Banner.Action>
    </Banner.Root>
  ),
};

export const WithMedia: Story = {
  name: 'With Media',
  render: (args) => (
    <Banner.Root {...args} variant="info">
      <Banner.Media>
        <Icon name="info" />
      </Banner.Media>
      <Banner.Content>
        <Banner.Title>New feature available</Banner.Title>
        <Banner.Description>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </Banner.Description>
      </Banner.Content>
    </Banner.Root>
  ),
};

export const CustomColors: Story = {
  name: 'Custom Colors',
  render: (args) => (
    <Banner.Root {...args} tone="purple">
      <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>Your subscription will expire in 3 days.</Banner.Title>
        <Banner.Description>
          Renew now to avoid service interruption or upgrade to a paid plan to continue using the
          service.
        </Banner.Description>
      </Banner.Content>
    </Banner.Root>
  ),
};

export const Rtl: Story = {
  name: 'RTL',
  render: (args) => (
    <Stack dir="rtl" gap="xl">
      <Banner.Root {...args}>
        <Banner.Icon><Icon name="circle-check" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>تم الدفع بنجاح</Banner.Title>
          <Banner.Description>
            تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.
          </Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Banner.Root {...args}>
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>ميزة جديدة متاحة</Banner.Title>
          <Banner.Description>
            لقد أضفنا دعم الوضع الداكن. يمكنك تفعيله في إعدادات حسابك.
          </Banner.Description>
        </Banner.Content>
      </Banner.Root>
    </Stack>
  ),
};
