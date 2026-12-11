import * as React from 'react';

import type { OmitFromUnion, SurfaceAxes, SurfacePaint } from '../../lib/paint';
import { Box } from '../box';
import { Flex } from '../flex';
import { Header as HeaderBase } from '../header';
import { ScrollArea } from '../scroll-area';
import { Stack } from '../stack';

/** One scale for every panel: space and corner radius (`recipes/panel.css`). */
type Size = 'xs' | 'sm' | 'md' | 'lg';

/** The paint of a panel that sets none. */
const DEFAULT_PAINT = { tone: 'base', emphasis: 'surface' } as const satisfies SurfaceAxes;

/** The secondary surface of a filled band. */
const FILLED_PAINT: SurfacePaint = { tone: 'base', emphasis: 'surface-secondary' };

/** The padding step of each panel size; the radius takes the size itself. */
const PANEL_PADDING = { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg' } as const satisfies Record<Size, Box.Padding>;

const SizeContext = React.createContext<Size>('md');

/**
 * A vertical Stack with no gap. The Box props pad it (`p`) and round it (`radius`) by the size step, which also
 * declares `--inset` and `--box-radius` for the parts inside; `recipes/panel.css` keeps only the rules a Box prop
 * cannot say.
 */
function Root({
  size = 'md',
  transition,
  figureBleed,
  revealScope,
  className,
  variant,
  tone,
  emphasis,
  ...props
}: Root.Props): React.JSX.Element {
  const paint: SurfacePaint = variant === undefined
    ? { tone: tone ?? DEFAULT_PAINT.tone, emphasis: emphasis ?? DEFAULT_PAINT.emphasis }
    : { variant };
  return (
    <SizeContext.Provider value={size}>
      <Stack
        data-panel-size={size}
        data-panel-transition={transition ? '' : undefined}
        data-panel-figure-bleed={figureBleed ? '' : undefined}
        data-panel-reveal-scope={revealScope ? '' : undefined}
        gap="0"
        p={PANEL_PADDING[size]}
        radius={size}
        data-panel="root"
        className={className}
        bordered={true}
        {...paint}
        {...props}
      />
    </SizeContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.Root.Props`
namespace Root {
  export type Props = Stack.Props & {
    /** Inset, gap and radius step. Defaults to `md`. */
    size?: Size;
    /** Transitions color, background, border and shadow. */
    transition?: boolean;
    /** Direct `Panel.Figure` children bleed to the sides; a `placement` or first or last child also takes an end. */
    figureBleed?: boolean;
    /** Hovering or focusing inside reveals a `data-reveal="hover-keep-pressed"` `Panel.FigureAction`. */
    revealScope?: boolean;
  };
}

/**
 * A header whose type set follows the panel size. With `bordered` or `filled` it is a band: it bleeds to the top and
 * sides, pads itself by the size step, and draws its rule or surface fill with Box props.
 */
function Header({ bordered, filled, className, ...props }: Header.Props): React.JSX.Element {
  const size = React.useContext(SizeContext);
  const isBand = bordered || filled;
  return (
    <HeaderBase.Root
      size={size === 'md' || size === 'lg' ? 'md' : 'sm'}
      data-panel-header-bordered={bordered ? '' : undefined}
      data-panel-header-filled={filled ? '' : undefined}
      bleed={isBand ? ['x', 'top'] : undefined}
      p={isBand ? PANEL_PADDING[size] : undefined}
      bordered={bordered ? 'bottom' : undefined}
      {...(filled ? FILLED_PAINT : {})}
      data-panel="header"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.Header.Props`
namespace Header {
  export type Props = OmitFromUnion<HeaderBase.Root.Props, 'bordered' | 'bleed' | 'width' | 'variant' | 'tone' | 'emphasis'> & {
    /** Draws the bottom rule and bleeds the header to the top and sides. Off by default. */
    bordered?: boolean;
    /** Paints the muted fill and bleeds the header to the top and sides. Off by default. */
    filled?: boolean;
  };
}

/** The header media. It adds no panel styling: `Header` owns the layout, so a `fill` size puts it above the title. */
function HeaderMedia({ className, ...props }: HeaderMedia.Props): React.JSX.Element {
  return <HeaderBase.Media data-panel="header-media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = HeaderBase.Media.Props;
}

/** The text column of a panel header. `Header` owns its layout. */
function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <HeaderBase.Content data-panel="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.HeaderContent.Props`
namespace HeaderContent {
  export type Props = HeaderBase.Content.Props;
}

/** The trailing actions of a panel header. `Header` owns its layout. */
function HeaderAction({ className, ...props }: HeaderAction.Props): React.JSX.Element {
  return <HeaderBase.Action data-panel="header-action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.HeaderAction.Props`
namespace HeaderAction {
  export type Props = HeaderBase.Action.Props;
}

/** The title of a panel header. `Header` owns its type, which follows the size `Panel.Header` hands down. */
function HeaderTitle({ className, ...props }: HeaderTitle.Props): React.JSX.Element {
  return <HeaderBase.Title data-panel="header-title" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.HeaderTitle.Props`
namespace HeaderTitle {
  export type Props = HeaderBase.Title.Props;
}

/** The description of a panel header. `Header` owns its type, which follows the size `Panel.Header` hands down. */
function HeaderDescription({ className, ...props }: HeaderDescription.Props): React.JSX.Element {
  return <HeaderBase.Description data-panel="header-description" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.HeaderDescription.Props`
namespace HeaderDescription {
  export type Props = HeaderBase.Description.Props;
}

/** A `Box` for the content between header and footer. It pads its block axis with the panel gap. */
function Body({ className, ...props }: Body.Props): React.JSX.Element {
  return <Box data-panel="body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.Body.Props`
namespace Body {
  export type Props = Box.Props;
}

/**
 * The frame of the region between header and footer that scrolls: a `ScrollArea.Root`. Put a `ScrollArea.Viewport`
 * in it, then a `ScrollArea.Scrollbar` with its `ScrollArea.Thumb`, and a `ScrollArea.Corner`.
 * The panel needs a bounded height, or there is nothing to scroll.
 * It bleeds to the sides so the scrollbar sits on the panel edge, and pads its content with the inset again.
 */
function ScrollAreaRoot({ className, ...props }: ScrollAreaRoot.Props): React.JSX.Element {
  return (
    <ScrollArea.Root
      data-box-bleed="x"
      data-panel="scroll-area"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.ScrollArea.Props`
namespace ScrollAreaRoot {
  export type Props = ScrollArea.Root.Props;
}

/**
 * Where a figure sits in the content, whatever its place in the source. `leading` is first. `trailing` is last but
 * stays above a `Panel.Footer`, which is always the floor of the panel.
 */
type FigurePlacement = 'leading' | 'trailing';

function Figure({ placement, className, ...props }: Figure.Props): React.JSX.Element {
  return (
    <div
      data-panel-figure-placement={placement}
      data-panel="figure"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.Figure.Props`
namespace Figure {
  export type Props = React.ComponentProps<'div'> & {
    /**
     * Moves the figure to the start or end of the content and, with `figureBleed`, takes that edge and its corners.
     * A trailing figure reaches the bottom edge only when there is no footer.
     * Without a placement the figure stays in source order.
     */
    placement?: FigurePlacement;
  };
}

function FigureAction({ className, ...props }: FigureAction.Props): React.JSX.Element {
  return (
    <div
      data-panel="figure-action"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.FigureAction.Props`
namespace FigureAction {
  export type Props = React.ComponentProps<'div'>;
}

/**
 * A horizontal `Flex` band: `justify` and `align` place the actions, `direction="column"` stacks them. With a rule or
 * a fill it bleeds to the bottom and sides, pads itself by the size step, and draws its rule, surface fill and bottom
 * corners with Box props. Both are on unless turned off.
 */
function Footer({ bordered = true, filled = true, className, ...props }: Footer.Props): React.JSX.Element {
  const size = React.useContext(SizeContext);
  const isBand = bordered || filled;
  return (
    <Flex.Root
      direction="row"
      align="center"
      data-panel-footer-bordered={bordered ? '' : undefined}
      data-panel-footer-filled={filled ? '' : undefined}
      bleed={isBand ? ['x', 'bottom'] : undefined}
      p={isBand ? PANEL_PADDING[size] : undefined}
      radiusBottom={isBand ? size : undefined}
      bordered={bordered ? 'top' : undefined}
      {...(filled ? FILLED_PAINT : {})}
      data-panel="footer"
      className={className}
      gap="sm"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Panel.Footer.Props`
namespace Footer {
  export type Props = OmitFromUnion<Flex.Root.Props, 'bordered' | 'bleed' | 'width' | 'variant' | 'tone' | 'emphasis'> & {
    /** Draws the top rule. Defaults to `true`. */
    bordered?: boolean;
    /** Paints the muted fill. Defaults to `true`. */
    filled?: boolean;
  };
}

export {
  Body,
  Figure,
  FigureAction,
  Footer,
  Header,
  HeaderAction,
  HeaderContent,
  HeaderDescription,
  HeaderMedia,
  HeaderTitle,
  Root,
  ScrollAreaRoot as ScrollArea,
};
export type { FigurePlacement, Size };
