import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BannerProps, BannerVariant } from '@workspace/ds/banner';
import {
  Banner,
  BannerAction,
  BannerContent,
  BannerDescription,
  BannerIcon,
  BannerMedia,
  BannerTitle,
} from '@workspace/ds/banner';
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
] as const satisfies readonly BannerVariant[];

const SIZES = ['sm', 'md'] as const;
type Emphasis = NonNullable<BannerProps['emphasis']>;

const EMPHASES = [
  { emphasis: 'solid', bordered: false, mediaEmphasis: 'contrast', mediaBordered: false },
  { emphasis: 'solid-subtle', bordered: false, mediaEmphasis: 'solid', mediaBordered: false },
  { emphasis: 'ghost', bordered: true, mediaEmphasis: 'solid-subtle', mediaBordered: false },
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
] as const satisfies readonly { variant: BannerVariant; icon: string; description: string }[];

const meta = {
  title: 'Components/Banner',
  component: Banner,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'inline-radio', options: ['sm', 'md'], description: 'The type set of the title and description.' },
    emphasis: {
      control: 'select',
      options: ['solid', 'solid-subtle', 'ghost'],
      description: 'How the banner paints in its tone.',
    },
    bordered: { control: 'boolean', description: 'Draws the border around the banner.' },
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
        <BannerIcon><Icon name="circle-check" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Payment successful</BannerTitle>
          <BannerDescription>
            Your payment of $29.99 has been processed. A receipt has been sent to your email address.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args}>
        <BannerIcon><Icon name="info" /></BannerIcon>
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
      <BannerIcon><Icon name="circle-check" /></BannerIcon>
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
      <BannerIcon><Icon name="octagon-x" /></BannerIcon>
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
        <BannerIcon><Icon name="info" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Base</BannerTitle>
          <BannerDescription>A neutral callout for general information.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="primary">
        <BannerIcon><Icon name="info" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Primary</BannerTitle>
          <BannerDescription>A highlighted callout for the main message.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="info">
        <BannerIcon><Icon name="info" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Info</BannerTitle>
          <BannerDescription>A new version is available.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="success">
        <BannerIcon><Icon name="circle-check" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Success</BannerTitle>
          <BannerDescription>Your changes have been saved.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="warning">
        <BannerIcon><Icon name="triangle-alert" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Warning</BannerTitle>
          <BannerDescription>Your storage is almost full.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args} variant="destructive">
        <BannerIcon><Icon name="octagon-x" /></BannerIcon>
        <BannerContent>
          <BannerTitle>Destructive</BannerTitle>
          <BannerDescription>Something went wrong. Please try again.</BannerDescription>
        </BannerContent>
      </Banner>
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Both sizes; `md` is the default and sets the larger type and padding.' } } },
  render: (args) => (
    <Stack gap="lg">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Banner {...args} size={size}>
            <BannerMedia>
              <Icon name="info" />
            </BannerMedia>
            <BannerContent>
              <BannerTitle>New feature available</BannerTitle>
              <BannerDescription>You can enable dark mode in your account settings.</BannerDescription>
            </BannerContent>
            <BannerAction>
              <Button size="xs">Enable</Button>
            </BannerAction>
          </Banner>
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
    <Stack gap="lg">
      {EMPHASES.map(({ emphasis, bordered, mediaEmphasis, mediaBordered }) => (
        <Captioned
          key={emphasis}
          caption={emphasis}
        >
          <Banner {...args} variant="primary" emphasis={emphasis} bordered={bordered}>
            <BannerMedia emphasis={mediaEmphasis} bordered={mediaBordered}>
              <Icon name="info" />
            </BannerMedia>
            <BannerContent>
              <BannerTitle>New feature available</BannerTitle>
              <BannerDescription>You can enable dark mode in your account settings.</BannerDescription>
            </BannerContent>
          </Banner>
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
    <Stack gap="lg">
      {BORDERLESS_VARIANTS.map(({ variant, icon, description }) => (
        <Banner key={variant} {...args} variant={variant} bordered={false}>
          <BannerIcon><Icon name={icon} /></BannerIcon>
          <BannerContent>
            <BannerTitle>{variant}</BannerTitle>
            <BannerDescription>{description}</BannerDescription>
          </BannerContent>
        </Banner>
      ))}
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
      <BannerMedia>
        <Icon name="info" />
      </BannerMedia>
      <BannerContent>
        <BannerTitle>New feature available</BannerTitle>
        <BannerDescription>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </BannerDescription>
      </BannerContent>
    </Banner>
  ),
};

export const CustomColors: Story = {
  name: 'Custom Colors',
  render: (args) => (
    <Banner {...args} tone="purple">
      <BannerIcon><Icon name="triangle-alert" /></BannerIcon>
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
        <BannerIcon><Icon name="circle-check" /></BannerIcon>
        <BannerContent>
          <BannerTitle>تم الدفع بنجاح</BannerTitle>
          <BannerDescription>
            تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner {...args}>
        <BannerIcon><Icon name="info" /></BannerIcon>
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
