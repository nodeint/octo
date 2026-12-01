import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { cn } from '../../lib/utils';
import type { HeaderProps } from '../header/Header';
import { Header } from '../header/Header';
import type { ScrollAreaProps } from '../scroll-area/ScrollArea';
import { ScrollArea } from '../scroll-area/ScrollArea';

/** One scale for every panel: inset, gap and corner radius (`recipes/panel.css`). */
type PanelSize = 'xs' | 'sm' | 'md' | 'lg';

const PanelSizeContext = React.createContext<PanelSize>('md');

type PanelProps = useRender.ComponentProps<'div'> & {
  /** Inset, gap and radius step. Defaults to `md`. */
  size?: PanelSize;
  /** Transitions color, background, border and shadow. */
  transition?: boolean;
  /** Direct `PanelMedia` children bleed to the edge; the first and last also take the corners. */
  mediaBleed?: boolean;
  /** Hovering or focusing inside reveals a `data-reveal="hover-keep-pressed"` `PanelMediaAction`. */
  revealScope?: boolean;
};

function Panel({
  size = 'md',
  transition,
  mediaBleed,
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
      'panel-media-bleed': mediaBleed,
      'panel-reveal-scope': revealScope,
    },
    render,
  });
  return <PanelSizeContext.Provider value={size}>{element}</PanelSizeContext.Provider>;
}

/** A header whose type set follows the panel size. With the `border-b` class it bleeds to the top and sides. */
function PanelHeader({ className, ...props }: HeaderProps): React.JSX.Element {
  const size = React.useContext(PanelSizeContext);
  return (
    <Header
      size={size === 'md' || size === 'lg' ? 'md' : 'sm'}
      data-slot="panel-header"
      className={cn('panel-header', className)}
      {...props}
    />
  );
}

/** The content region between header and footer. It adds no layout: the panel gap spaces it from its siblings. */
function PanelBody({ className, render, ...props }: useRender.ComponentProps<'div'>): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: { 'data-slot': 'panel-body', ...props, className },
    render,
  });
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

function PanelMedia({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="panel-media"
      className={cn('panel-media', className)}
      {...props}
    />
  );
}

function PanelMediaAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="panel-media-action"
      className={cn('panel-media-action', className)}
      {...props}
    />
  );
}

/** The muted band that bleeds past the inset to the bottom and sides. */
function PanelFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="panel-footer"
      className={cn('panel-footer', className)}
      {...props}
    />
  );
}

export { Panel, PanelBody, PanelFooter, PanelHeader, PanelMedia, PanelMediaAction,PanelScrollArea };
export type { PanelProps, PanelScrollAreaProps, PanelSize };
