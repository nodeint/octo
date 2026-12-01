import * as React from 'react';

import {
  HeaderAction,
  HeaderContent,
  HeaderDescription,
  HeaderMedia,
  HeaderTitle,
} from '../header/Header';
import type { MediaProps } from '../media/Media';
import { Panel, PanelBody, PanelFooter, PanelHeader, PanelMedia, PanelMediaAction } from '../panel/Panel';

type CardSize = 'md' | 'sm'

type CardProps = React.ComponentProps<'div'> & {
  size?: CardSize
}

function Card({
  className,
  size = 'md',
  ...props
}: CardProps): React.JSX.Element {
  return (
    <Panel
      data-slot="card"
      data-size={size}
      size={size}
      transition
      mediaBleed
      revealScope
      data-box-surface="card"
      data-box-bordered="all"
      className={className}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeader
      data-slot="card-header"
      className={className}
      {...props}
    />
  );
}

function CardHeaderMedia({ className, ...props }: MediaProps): React.JSX.Element {
  return (
    <HeaderMedia
      data-slot="card-header-media"
      className={className}
      {...props}
    />
  );
}

function CardHeaderContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <HeaderContent
      data-slot="card-header-content"
      className={className}
      {...props}
    />
  );
}

function CardHeaderAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <HeaderAction
      data-slot="card-header-action"
      className={className}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <HeaderTitle
      data-slot="card-title"
      className={className}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <HeaderDescription
      data-slot="card-description"
      className={className}
      {...props}
    />
  );
}

function CardMedia({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelMedia
      data-slot="card-media"
      className={className}
      {...props}
    />
  );
}

function CardMediaAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelMediaAction
      data-slot="card-media-action"
      className={className}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelBody
      data-slot="card-content"
      className={className}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelFooter
      data-slot="card-footer"
      className={className}
      {...props}
    />
  );
}

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderAction,
  CardHeaderContent,
  CardHeaderMedia,
  CardMedia,
  CardMediaAction,
  CardTitle,
};
export type { CardProps, CardSize };
