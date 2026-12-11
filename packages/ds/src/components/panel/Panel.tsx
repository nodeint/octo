import * as React from 'react';

import type { OmitFromUnion, SurfaceAxes, SurfacePaint } from '../../lib/paint';
import { Box } from '../box';
import { Flex } from '../flex';
import type {
  HeaderActionProps,
  HeaderContentProps,
  HeaderDescriptionProps,
  HeaderMediaProps,
  HeaderProps,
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
import { ScrollArea } from '../scroll-area';
import { Stack } from '../stack';

/** One scale for every panel: space and corner radius (`recipes/panel.css`). */
type PanelSize = 'xs' | 'sm' | 'md' | 'lg';

/** The paint of a panel that sets none. */
const DEFAULT_PAINT = { tone: 'base', emphasis: 'surface' } as const satisfies SurfaceAxes;

/** The secondary surface of a filled band. */
const FILLED_PAINT: SurfacePaint = { tone: 'base', emphasis: 'surface-secondary' };

/** The padding step of each panel size; the radius takes the size itself. */
const PANEL_PADDING = { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg' } as const satisfies Record<PanelSize, Box.Padding>;

const PanelSizeContext = React.createContext<PanelSize>('md');

type PanelProps = Stack.Props & {
  /** Inset, gap and radius step. Defaults to `md`. */
  size?: PanelSize;
  /** Transitions color, background, border and shadow. */
  transition?: boolean;
  /** Direct `PanelFigure` children bleed to the sides; a `placement` or the first and last child also take an end. */
  figureBleed?: boolean;
  /** Hovering or focusing inside reveals a `data-reveal="hover-keep-pressed"` `PanelFigureAction`. */
  revealScope?: boolean;
};

/**
 * A vertical Stack with no gap. The Box props pad it (`p`) and round it (`radius`) by the size step, which also
 * declares `--inset` and `--box-radius` for the parts inside; `recipes/panel.css` keeps only the rules a Box prop
 * cannot say.
 */
function Panel({
  size = 'md',
  transition,
  figureBleed,
  revealScope,
  className,
  variant,
  tone,
  emphasis,
  ...props
}: PanelProps): React.JSX.Element {
  const paint: SurfacePaint = variant === undefined
    ? { tone: tone ?? DEFAULT_PAINT.tone, emphasis: emphasis ?? DEFAULT_PAINT.emphasis }
    : { variant };
  return (
    <PanelSizeContext.Provider value={size}>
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
    </PanelSizeContext.Provider>
  );
}

type PanelHeaderMediaProps = HeaderMediaProps;
type PanelHeaderContentProps = HeaderContentProps;
type PanelHeaderActionProps = HeaderActionProps;
type PanelHeaderTitleProps = HeaderTitleProps;
type PanelHeaderDescriptionProps = HeaderDescriptionProps;

type PanelHeaderProps = OmitFromUnion<HeaderProps, 'bordered' | 'bleed' | 'width' | 'variant' | 'tone' | 'emphasis'> & {
  /** Draws the bottom rule and bleeds the header to the top and sides. Off by default. */
  bordered?: boolean;
  /** Paints the muted fill and bleeds the header to the top and sides. Off by default. */
  filled?: boolean;
};

/**
 * A header whose type set follows the panel size. With `bordered` or `filled` it is a band: it bleeds to the top and
 * sides, pads itself by the size step, and draws its rule or surface fill with Box props.
 */
function PanelHeader({ bordered, filled, className, ...props }: PanelHeaderProps): React.JSX.Element {
  const size = React.useContext(PanelSizeContext);
  const isBand = bordered || filled;
  return (
    <Header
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

/** The header media. It adds no panel styling: `Header` owns the layout, so a `fill` size puts it above the title. */
function PanelHeaderMedia(props: PanelHeaderMediaProps): React.JSX.Element {
  return <HeaderMedia {...props} />;
}

/** The text column of a panel header. `Header` owns its layout. */
function PanelHeaderContent(props: PanelHeaderContentProps): React.JSX.Element {
  return <HeaderContent {...props} />;
}

/** The trailing actions of a panel header. `Header` owns its layout. */
function PanelHeaderAction(props: PanelHeaderActionProps): React.JSX.Element {
  return <HeaderAction {...props} />;
}

/** The title of a panel header. `Header` owns its type, which follows the size `PanelHeader` hands down. */
function PanelHeaderTitle(props: PanelHeaderTitleProps): React.JSX.Element {
  return <HeaderTitle {...props} />;
}

/** The description of a panel header. `Header` owns its type, which follows the size `PanelHeader` hands down. */
function PanelHeaderDescription(props: PanelHeaderDescriptionProps): React.JSX.Element {
  return <HeaderDescription {...props} />;
}

/** A `Box` for the content between header and footer. It pads its block axis with the panel gap. */
function PanelBody({ className, ...props }: Box.Props): React.JSX.Element {
  return <Box data-panel="body" className={className} {...props} />;
}

type PanelScrollAreaProps = ScrollArea.Root.Props & Pick<ScrollArea.Viewport.Props, 'anchor' | 'maxHeight'> & {
  /** The element that scrolls. */
  viewportRef?: React.Ref<HTMLDivElement>;
  /** `hidden` keeps the scrolling and draws no scrollbar. */
  scrollbar?: 'auto' | 'hidden';
};

/**
 * The region between header and footer that scrolls. The panel needs a bounded height, or there is nothing to scroll.
 * It bleeds to the sides so the scrollbar sits on the panel edge, and pads its content with the inset again.
 */
function PanelScrollArea({
  className,
  children,
  viewportRef,
  anchor,
  maxHeight,
  orientation = 'vertical',
  scrollbar = 'auto',
  ...props
}: PanelScrollAreaProps): React.JSX.Element {
  // Temporary: assembles the scroll area parts until P6 turns this into a single part (see the P4 sequence).
  return (
    <ScrollArea.Root
      data-box-bleed="x"
      data-panel="scroll-area"
      orientation={orientation}
      className={className}
      {...props}
    >
      <ScrollArea.Viewport ref={viewportRef} anchor={anchor} maxHeight={maxHeight} orientation={orientation}>
        {children}
      </ScrollArea.Viewport>
      {scrollbar === 'hidden' ? null : (
        <ScrollArea.Scrollbar orientation={orientation}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

/**
 * Where a figure sits in the content, whatever its place in the source. `leading` is first. `trailing` is last but
 * stays above a `PanelFooter`, which is always the floor of the panel.
 */
type PanelFigurePlacement = 'leading' | 'trailing';

type PanelFigureProps = React.ComponentProps<'div'> & {
  /**
   * Moves the figure to the start or end of the content and, with `figureBleed`, takes that edge and its corners.
   * A trailing figure reaches the bottom edge only when there is no footer.
   * Without a placement the figure stays in source order.
   */
  placement?: PanelFigurePlacement;
};

function PanelFigure({ placement, className, ...props }: PanelFigureProps): React.JSX.Element {
  return (
    <div
      data-panel-figure-placement={placement}
      data-panel="figure"
      className={className}
      {...props}
    />
  );
}

function PanelFigureAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-panel="figure-action"
      className={className}
      {...props}
    />
  );
}

type PanelFooterProps = OmitFromUnion<Flex.Root.Props, 'bordered' | 'bleed' | 'width' | 'variant' | 'tone' | 'emphasis'> & {
  /** Draws the top rule. Defaults to `true`. */
  bordered?: boolean;
  /** Paints the muted fill. Defaults to `true`. */
  filled?: boolean;
};

/**
 * A horizontal `Flex` band: `justify` and `align` place the actions, `direction="column"` stacks them. With a rule or
 * a fill it bleeds to the bottom and sides, pads itself by the size step, and draws its rule, surface fill and bottom
 * corners with Box props. Both are on unless turned off.
 */
function PanelFooter({ bordered = true, filled = true, className, ...props }: PanelFooterProps): React.JSX.Element {
  const size = React.useContext(PanelSizeContext);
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

export {
  Panel,
  PanelBody,
  PanelFigure,
  PanelFigureAction,
  PanelFooter,
  PanelHeader,
  PanelHeaderAction,
  PanelHeaderContent,
  PanelHeaderDescription,
  PanelHeaderMedia,
  PanelHeaderTitle,
  PanelScrollArea,
};
export type {
  PanelFigurePlacement,
  PanelFigureProps,
  PanelFooterProps,
  PanelHeaderActionProps,
  PanelHeaderContentProps,
  PanelHeaderDescriptionProps,
  PanelHeaderMediaProps,
  PanelHeaderProps,
  PanelHeaderTitleProps,
  PanelProps,
  PanelScrollAreaProps,
  PanelSize,
};
