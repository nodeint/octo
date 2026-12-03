import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BannerVariant } from '@workspace/ds/banner';
import {
  Banner,
  BannerAction,
  BannerContent,
  BannerDescription,
  BannerMedia,
  BannerTitle,
} from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';

const VARIANTS = [
  'base',
  'primary',
  'info',
  'success',
  'warning',
  'destructive',
] as const satisfies readonly BannerVariant[];

const meta = {
  title: 'Components/Banner',
  component: Banner,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%', maxWidth: 448 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Banner>;

export default meta;

type Story = StoryObj<typeof meta>;

/*
 * The icon catalog has no circle-alert glyph, so the destructive stories use octagon-x.
 */

export const Demo: Story = {
  render: (args) => (
    <Stack gap="lg">
      <Banner {...args}>
        <Icon name="circle-check" />
        <BannerContent>
          <BannerTitle>Payment successful</BannerTitle>
          <BannerDescription>
            Your payment of $29.99 has been processed. A receipt has been sent to your email address.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args}>
        <Icon name="info" />
        <BannerContent>
          <BannerTitle>New feature available</BannerTitle>
          <BannerDescription>
            We&apos;ve added dark mode support. You can enable it in your account settings.
          </BannerDescription>
        </BannerContent>
      </Banner>
    </Stack>
  ),
};

export const Basic: Story = {
  render: (args) => (
    <Banner {...args}>
      <Icon name="circle-check" />
      <BannerContent>
        <BannerTitle>Account updated successfully</BannerTitle>
        <BannerDescription>
          Your profile information has been saved. Changes will be reflected immediately.
        </BannerDescription>
      </BannerContent>
    </Banner>
  ),
};

export const Destructive: Story = {
  render: (args) => (
    <Banner {...args} variant="destructive">
      <Icon name="octagon-x" />
      <BannerContent>
        <BannerTitle>Payment failed</BannerTitle>
        <BannerDescription>
          Your payment could not be processed. Please check your payment method and try again.
        </BannerDescription>
      </BannerContent>
    </Banner>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <Stack gap="lg">
      <Banner {...args} variant="base">
        <Icon name="info" />
        <BannerContent>
          <BannerTitle>Base</BannerTitle>
          <BannerDescription>A neutral callout for general information.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="primary">
        <Icon name="info" />
        <BannerContent>
          <BannerTitle>Primary</BannerTitle>
          <BannerDescription>A highlighted callout for the main message.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="info">
        <Icon name="info" />
        <BannerContent>
          <BannerTitle>Info</BannerTitle>
          <BannerDescription>A new version is available.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="success">
        <Icon name="circle-check" />
        <BannerContent>
          <BannerTitle>Success</BannerTitle>
          <BannerDescription>Your changes have been saved.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="warning">
        <Icon name="triangle-alert" />
        <BannerContent>
          <BannerTitle>Warning</BannerTitle>
          <BannerDescription>Your storage is almost full.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="destructive">
        <Icon name="octagon-x" />
        <BannerContent>
          <BannerTitle>Destructive</BannerTitle>
          <BannerDescription>Something went wrong. Please try again.</BannerDescription>
        </BannerContent>
      </Banner>
    </Stack>
  ),
};

export const Action: Story = {
  render: (args) => (
    <Banner {...args}>
      <BannerContent>
        <BannerTitle>Dark mode is now available</BannerTitle>
        <BannerDescription>Enable it under your profile settings to get started.</BannerDescription>
      </BannerContent>
      <BannerAction>
        <Button size="xs">Enable</Button>
      </BannerAction>
    </Banner>
  ),
};

export const WithMedia: Story = {
  name: 'With Media',
  render: (args) => (
    <Banner {...args} variant="info">
      <BannerMedia tone="info" emphasis="solid-subtle">
        <Icon name="info" />
      </BannerMedia>
      <BannerContent>
        <BannerTitle>New feature available</BannerTitle>
        <BannerDescription>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </BannerDescription>
      </BannerContent>
      <BannerAction>
        <Button size="xs">Enable</Button>
      </BannerAction>
    </Banner>
  ),
};

export const CustomColors: Story = {
  name: 'Custom Colors',
  render: (args) => (
    <Banner {...args} tone="purple">
      <Icon name="triangle-alert" />
      <BannerContent>
        <BannerTitle>Your subscription will expire in 3 days.</BannerTitle>
        <BannerDescription>
          Renew now to avoid service interruption or upgrade to a paid plan to continue using the
          service.
        </BannerDescription>
      </BannerContent>
    </Banner>
  ),
};

export const Rtl: Story = {
  name: 'RTL',
  render: (args) => (
    <Stack dir="rtl" gap="lg">
      <Banner {...args}>
        <Icon name="circle-check" />
        <BannerContent>
          <BannerTitle>تم الدفع بنجاح</BannerTitle>
          <BannerDescription>
            تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args}>
        <Icon name="info" />
        <BannerContent>
          <BannerTitle>ميزة جديدة متاحة</BannerTitle>
          <BannerDescription>
            لقد أضفنا دعم الوضع الداكن. يمكنك تفعيله في إعدادات حسابك.
          </BannerDescription>
        </BannerContent>
      </Banner>
    </Stack>
  ),
};
