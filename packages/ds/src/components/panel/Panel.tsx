import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { cn } from '../../lib/utils';
import type { BoxProps } from '../box/Box';
import { Box } from '../box/Box';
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
import type { ScrollAreaProps } from '../scroll-area/ScrollArea';
import { ScrollArea } from '../scroll-area/ScrollArea';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';

/** One scale for every panel: inset, gap and corner radius (`recipes/panel.css`). */
type PanelSize = 'xs' | 'sm' | 'md' | 'lg';

const PanelSizeContext = React.createContext<PanelSize>('md');

type PanelProps = useRender.ComponentProps<'div'> & {
  /** Inset, gap and radius step. Defaults to `md`. */
  size?: PanelSize;
  /** Transitions color, background, border and shadow. */
  transition?: boolean;
  /** Direct `PanelFigure` children bleed to the sides; a `placement` or the first and last child also take an end. */
  figureBleed?: boolean;
  /** Hovering or focusing inside reveals a `data-reveal="hover-keep-pressed"` `PanelFigureAction`. */
  revealScope?: boolean;
};

function Panel({
  size = 'md',
  transition,
  figureBleed,
  revealScope,
  className,
  render,
  ...props
}: PanelProps): React.JSX.Element {
  const element = useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { 'data-slot': 'panel', 'className': cn('panel', className) } as React.ComponentProps<'div'>,
      props
    ),
    state: {
      'panel-size': size,
      'panel-transition': transition,
      'panel-figure-bleed': figureBleed,
      'panel-reveal-scope': revealScope,
    },
    render,
  });
  return <PanelSizeContext.Provider value={size}>{element}</PanelSizeContext.Provider>;
}

type PanelHeaderMediaProps = HeaderMediaProps;
type PanelHeaderContentProps = HeaderContentProps;
type PanelHeaderActionProps = HeaderActionProps;
type PanelHeaderTitleProps = HeaderTitleProps;
type PanelHeaderDescriptionProps = HeaderDescriptionProps;

type PanelHeaderProps = HeaderProps & {
  /** Draws the bottom rule and bleeds the header to the top and sides. Off by default. */
  bordered?: boolean;
  /** Paints the muted fill and bleeds the header to the top and sides. Off by default. */
  filled?: boolean;
};

/** A header whose type set follows the panel size. With `bordered` or `filled` it bleeds to the top and sides. */
function PanelHeader({ bordered, filled, className, ...props }: PanelHeaderProps): React.JSX.Element {
  const size = React.useContext(PanelSizeContext);
  return (
    <Header
      size={size === 'md' || size === 'lg' ? 'md' : 'sm'}
      data-slot="panel-header"
      data-panel-header-bordered={bordered ? '' : undefined}
      data-panel-header-filled={filled ? '' : undefined}
      className={cn('panel-header', className)}
      {...props}
    />
  );
}

/** The header media. It adds no panel styling: `Header` owns the layout, so a `fill` size puts it above the title. */
function PanelHeaderMedia(props: PanelHeaderMediaProps): React.JSX.Element {
  return <HeaderMedia data-slot="panel-header-media" {...props} />;
}

/** The text column of a panel header. `Header` owns its layout. */
function PanelHeaderContent(props: PanelHeaderContentProps): React.JSX.Element {
  return <HeaderContent data-slot="panel-header-content" {...props} />;
}

/** The trailing actions of a panel header. `Header` owns its layout. */
function PanelHeaderAction(props: PanelHeaderActionProps): React.JSX.Element {
  return <HeaderAction data-slot="panel-header-action" {...props} />;
}

/** The title of a panel header. `Header` owns its type, which follows the size `PanelHeader` hands down. */
function PanelHeaderTitle(props: PanelHeaderTitleProps): React.JSX.Element {
  return <HeaderTitle data-slot="panel-header-title" {...props} />;
}

/** The description of a panel header. `Header` owns its type, which follows the size `PanelHeader` hands down. */
function PanelHeaderDescription(props: PanelHeaderDescriptionProps): React.JSX.Element {
  return <HeaderDescription data-slot="panel-header-description" {...props} />;
}

/** A `Box` for the content between header and footer. It pads its block axis with the panel gap. */
function PanelBody({ className, ...props }: BoxProps): React.JSX.Element {
  return <Box data-slot="panel-body" className={cn('panel-body', className)} {...props} />;
}

type PanelScrollAreaProps = ScrollAreaProps;

/**
 * The region between header and footer that scrolls. The panel needs a bounded height, or there is nothing to scroll.
 * It bleeds to the sides so the scrollbar sits on the panel edge, and pads its content with the inset again.
 */
function PanelScrollArea({ className, ...props }: PanelScrollAreaProps): React.JSX.Element {
  return (
    <ScrollArea
      data-slot="panel-scroll-area"
      data-box-bleed="x"
      className={cn('panel-scroll-area', className)}
      {...props}
    />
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
      data-slot="panel-figure"
      data-panel-figure-placement={placement}
      className={cn('panel-figure', className)}
      {...props}
    />
  );
}

function PanelFigureAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="panel-figure-action"
      className={cn('panel-figure-action', className)}
      {...props}
    />
  );
}

type PanelFooterProps = StackProps & {
  /** Draws the top rule. Defaults to `true`. */
  bordered?: boolean;
  /** Paints the muted fill. Defaults to `true`. */
  filled?: boolean;
};

/**
 * A horizontal `Stack` band that bleeds past the inset to the bottom and sides. It has a rule and a muted fill
 * unless turned off.
 */
function PanelFooter({ bordered = true, filled = true, className, ...props }: PanelFooterProps): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      data-slot="panel-footer"
      data-panel-footer-bordered={bordered ? '' : undefined}
      data-panel-footer-filled={filled ? '' : undefined}
      className={cn('panel-footer', className)}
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
