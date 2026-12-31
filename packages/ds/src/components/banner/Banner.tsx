import * as React from 'react';

import type { SurfaceEmphasis, SurfaceTone, SwatchTone } from '../../lib/paint';
import type { Box } from '../box';
import { Header } from '../header';

type Variant = 'base' | 'primary' | 'info' | 'success' | 'warning' | 'destructive'

/** Urgent states interrupt a screen reader; the rest wait their turn. */
const BANNER_ROLE: Record<Variant, 'alert' | 'status'> = {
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
} as const satisfies Record<Variant, SurfaceTone>;

/** The tone the enclosing banner paints with, so its media can paint a solid chip in the same hue. */
const ToneContext = React.createContext<SurfaceTone>('base');

type Size = 'sm' | 'md'

/** The padding step of each banner size; the radius takes the size itself. */
const BANNER_PADDING = { sm: 'sm', md: 'md' } as const satisfies Record<Size, Box.Padding>;

/** A `Header.Root` that a Box paints and frames; the banner sets no color, type or layout of its own. */
function Root({
  className,
  variant = 'base',
  tone,
  size = 'md',
  emphasis = 'control-soft',
  bordered = true,
  ...props
}: Root.Props): React.JSX.Element {
  const resolvedTone = tone ?? BANNER_TONE[variant];
  return (
    <ToneContext value={resolvedTone}>
      <Header.Root
        tone={resolvedTone}
        emphasis={emphasis}
        role={BANNER_ROLE[variant]}
        size={size}
        width="full"
        p={BANNER_PADDING[size]}
        radius={size}
        bordered={bordered}
        data-banner="root"
        data-variant={variant}
        className={className}
        {...props}
      />
    </ToneContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'div'> & {
    variant?: Variant;
    /** A swatch hue for a custom callout; replaces the paint the variant implies. */
    tone?: SwatchTone;
    /** The type set of the title and description. */
    size?: Size;
    /** How the banner paints in its tone; a subtle fill by default. */
    emphasis?: SurfaceEmphasis;
    /** Draws the border around the banner; on by default. */
    bordered?: boolean;
  };
}

function Media({ className, emphasis = 'control-solid', radius = 'adaptive', ...props }: Media.Props): React.JSX.Element {
  const tone = React.use(ToneContext);
  return (
    <Header.Media
      data-banner="media"
      tone={tone}
      emphasis={emphasis}
      radius={radius}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Media.Props`
namespace Media {
  export type Props = Omit<Header.Media.Props, 'variant' | 'tone' | 'emphasis'> & {
    /** How the media paints in the banner's tone; a solid chip by default. */
    emphasis?: SurfaceEmphasis;
  };
}

function Icon({ className, ...props }: Icon.Props): React.JSX.Element {
  return <Header.Icon data-banner="icon" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Icon.Props`
namespace Icon {
  export type Props = Header.Icon.Props;
}

function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return <Header.Content data-banner="content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Content.Props`
namespace Content {
  export type Props = Header.Content.Props;
}

function Title({ className, ...props }: Title.Props): React.JSX.Element {
  const tone = React.use(ToneContext);
  return <Header.Title data-banner="title" tone={tone} className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Title.Props`
namespace Title {
  export type Props = Header.Title.Props;
}

function Description({ className, ...props }: Description.Props): React.JSX.Element {
  const tone = React.use(ToneContext);
  return <Header.Description data-banner="description" tone={tone} className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Description.Props`
namespace Description {
  export type Props = Header.Description.Props;
}

function Action({ className, ...props }: Action.Props): React.JSX.Element {
  return <Header.Action data-banner="action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Banner.Action.Props`
namespace Action {
  export type Props = Header.Action.Props;
}

export { Action, Content, Description, Icon, Media, Root, Title };
export type { Size, Variant };
