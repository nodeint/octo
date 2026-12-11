import * as React from 'react';

import type { MediaProps } from '../media/Media';
import {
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
} from '../panel/Panel';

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
      size={size}
      transition
      figureBleed
      revealScope
      className={className}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeader
      className={className}
      {...props}
    />
  );
}

function CardHeaderMedia({ className, ...props }: MediaProps): React.JSX.Element {
  return (
    <PanelHeaderMedia
      className={className}
      {...props}
    />
  );
}

function CardHeaderContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeaderContent
      className={className}
      {...props}
    />
  );
}

function CardHeaderAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeaderAction
      className={className}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeaderTitle
      className={className}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelHeaderDescription
      className={className}
      {...props}
    />
  );
}

function CardMedia({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelFigure
      className={className}
      {...props}
    />
  );
}

function CardMediaAction({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelFigureAction
      className={className}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <PanelBody
      className={className}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<typeof PanelFooter>): React.JSX.Element {
  return (
    <PanelFooter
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
