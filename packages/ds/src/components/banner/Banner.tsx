import * as React from 'react';

import type { SurfaceEmphasis, SurfaceTone, SwatchTone } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { BoxPadding } from '../box/Box';
import type {
  HeaderActionProps,
  HeaderContentProps,
  HeaderDescriptionProps,
  HeaderIconProps,
  HeaderMediaProps,
  HeaderTitleProps,
} from '../header/Header';
import {
  Header,
  HeaderAction,
  HeaderContent,
  HeaderDescription,
  HeaderIcon,
  HeaderMedia,
  HeaderTitle,
} from '../header/Header';

type BannerVariant = 'base' | 'primary' | 'info' | 'success' | 'warning' | 'destructive'

/** Urgent states interrupt a screen reader; the rest wait their turn. */
const BANNER_ROLE: Record<BannerVariant, 'alert' | 'status'> = {
  base: 'alert',
  primary: 'status',
  info: 'status',
  success: 'status',
  warning: 'alert',
  destructive: 'alert',
};

/** The tone each banner variant paints with; a banner is `solid-subtle` unless `emphasis` says otherwise. */
const BANNER_TONE = {
  base: 'base',
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  destructive: 'destructive',
} as const satisfies Record<BannerVariant, SurfaceTone>;

/** The tone the enclosing banner paints with, so its media can paint a solid chip in the same hue. */
const BannerToneContext = React.createContext<SurfaceTone>('base');

type BannerSize = 'sm' | 'md'

/** The padding step of each banner size; the radius takes the size itself. */
const BANNER_PADDING = { sm: 'md', md: 'lg' } as const satisfies Record<BannerSize, BoxPadding>;

type BannerProps = React.ComponentProps<'div'> & {
  variant?: BannerVariant
  /** A swatch hue for a custom callout; replaces the paint the variant implies. */
  tone?: SwatchTone
  /** The type set of the title and description. */
  size?: BannerSize
  /** How the banner paints in its tone; a subtle fill by default. */
  emphasis?: SurfaceEmphasis
  /** Draws the border around the banner; on by default. */
  bordered?: boolean
}
type BannerMediaProps = Omit<HeaderMediaProps, 'variant' | 'tone' | 'emphasis'> & {
  /** How the media paints in the banner's tone; a solid chip by default. */
  emphasis?: SurfaceEmphasis
};
type BannerIconProps = HeaderIconProps;
type BannerContentProps = HeaderContentProps;
type BannerTitleProps = HeaderTitleProps;
type BannerDescriptionProps = HeaderDescriptionProps;
type BannerActionProps = HeaderActionProps;

/** A Header that a Box paints and frames; the banner sets no color, type or layout of its own. */
function Banner({
  className,
  variant = 'base',
  tone,
  size = 'md',
  emphasis = 'solid-subtle',
  bordered = true,
  ...props
}: BannerProps): React.JSX.Element {
  const resolvedTone = tone ?? BANNER_TONE[variant];
  return (
    <BannerToneContext value={resolvedTone}>
      <Header
        tone={resolvedTone}
        emphasis={emphasis}
        role={BANNER_ROLE[variant]}
        size={size}
        width="full"
        p={BANNER_PADDING[size]}
        radius={size}
        bordered={bordered}
        data-slot="banner"
        data-variant={variant}
        className={className}
        {...props}
      />
    </BannerToneContext>
  );
}

function BannerMedia({ className, emphasis = 'solid', radius = 'adaptive', ...props }: BannerMediaProps): React.JSX.Element {
  const tone = React.use(BannerToneContext);
  return (
    <HeaderMedia
      tone={tone}
      emphasis={emphasis}
      radius={radius}
      data-slot="banner-media"
      className={cn('banner-media', className)}
      {...props}
    />
  );
}

function BannerIcon({ className, ...props }: BannerIconProps): React.JSX.Element {
  return <HeaderIcon data-slot="banner-icon" className={cn('banner-icon', className)} {...props} />;
}

function BannerContent({ className, ...props }: BannerContentProps): React.JSX.Element {
  return <HeaderContent data-slot="banner-content" className={cn('banner-content', className)} {...props} />;
}

function BannerTitle({ className, ...props }: BannerTitleProps): React.JSX.Element {
  return <HeaderTitle data-slot="banner-title" className={cn('banner-title', className)} {...props} />;
}

function BannerDescription({ className, ...props }: BannerDescriptionProps): React.JSX.Element {
  return <HeaderDescription data-slot="banner-description" className={cn('banner-description', className)} {...props} />;
}

function BannerAction({ className, ...props }: BannerActionProps): React.JSX.Element {
  return <HeaderAction data-slot="banner-action" className={cn('banner-action', className)} {...props} />;
}

export { Banner, BannerAction, BannerContent, BannerDescription, BannerIcon, BannerMedia, BannerTitle };
export type {
  BannerActionProps,
  BannerContentProps,
  BannerDescriptionProps,
  BannerIconProps,
  BannerMediaProps,
  BannerProps,
  BannerSize,
  BannerTitleProps,
  BannerVariant,
};
