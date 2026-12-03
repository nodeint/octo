import type { SurfaceTone, SwatchTone } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type {
  HeaderActionProps,
  HeaderContentProps,
  HeaderDescriptionProps,
  HeaderMediaProps,
  HeaderTitleProps,
} from '../header/Header';
import {
  Header,
  HeaderAction,
  HeaderContent,
  HeaderDescription,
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

/** The tone each banner variant paints with; every banner is `solid-subtle`. */
const BANNER_TONE = {
  base: 'base',
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  destructive: 'destructive',
} as const satisfies Record<BannerVariant, SurfaceTone>;

type BannerProps = React.ComponentProps<'div'> & {
  variant?: BannerVariant
  /** A swatch hue for a custom callout; replaces the paint the variant implies. */
  tone?: SwatchTone
}
type BannerMediaProps = HeaderMediaProps;
type BannerContentProps = HeaderContentProps;
type BannerTitleProps = HeaderTitleProps;
type BannerDescriptionProps = HeaderDescriptionProps;
type BannerActionProps = HeaderActionProps;

/** A Header that a Box paints and frames; the banner sets no color, type or layout of its own. */
function Banner({
  className,
  variant = 'base',
  tone,
  ...props
}: BannerProps): React.JSX.Element {
  return (
    <Header
      tone={tone ?? BANNER_TONE[variant]}
      emphasis="solid-subtle"
      role={BANNER_ROLE[variant]}
      size="sm"
      width="full"
      px="md"
      py="sm"
      radius="md"
      bordered
      data-slot="banner"
      data-variant={variant}
      className={className}
      {...props}
    />
  );
}

function BannerMedia({ className, ...props }: BannerMediaProps): React.JSX.Element {
  return <HeaderMedia data-slot="banner-media" className={cn('banner-media', className)} {...props} />;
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

export { Banner, BannerAction, BannerContent, BannerDescription, BannerMedia, BannerTitle };
export type {
  BannerActionProps,
  BannerContentProps,
  BannerDescriptionProps,
  BannerMediaProps,
  BannerProps,
  BannerTitleProps,
  BannerVariant,
};
