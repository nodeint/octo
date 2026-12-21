import * as React from 'react';

import { Box } from '../box';

/** The scrolling frame around `Table.Root`, so a wide table scrolls inside its parent. */
function Container({ ...props }: Container.Props): React.JSX.Element {
  return <Box data-table="container" width="full" bordered radius="md" overflowX="auto" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Container.Props`
namespace Container {
  export type Props = Box.Props;
}

function Root({ ...props }: Root.Props): React.JSX.Element {
  return <Box<'table'> render={<table />} data-table="root" width="full" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Root.Props`
namespace Root {
  export type Props = Box.Props<'table'>;
}

function Header({ ...props }: Header.Props): React.JSX.Element {
  return <Box<'thead'> render={<thead />} data-table="header" bordered="bottom" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Header.Props`
namespace Header {
  export type Props = Box.Props<'thead'>;
}

function Body({ ...props }: Body.Props): React.JSX.Element {
  return <Box<'tbody'> render={<tbody />} data-table="body" divided="y" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Body.Props`
namespace Body {
  export type Props = Box.Props<'tbody'>;
}

function Footer({ ...props }: Footer.Props): React.JSX.Element {
  return <Box<'tfoot'> render={<tfoot />} data-table="footer" variant="secondary" bordered="top" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Footer.Props`
namespace Footer {
  export type Props = Box.Props<'tfoot'>;
}

function Row({ ...props }: Row.Props): React.JSX.Element {
  return <Box<'tr'> render={<tr />} data-table="row" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Row.Props`
namespace Row {
  export type Props = Box.Props<'tr'>;
}

function Head({ ...props }: Head.Props): React.JSX.Element {
  return <Box<'th'> render={<th />} data-table="head" px="md" py="sm"  textAlign="start" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Head.Props`
namespace Head {
  export type Props = Box.Props<'th'>;
}

function Cell({ ...props }: Cell.Props): React.JSX.Element {
  return <Box<'td'> render={<td />} px="md"  py="sm" data-table="cell" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Cell.Props`
namespace Cell {
  export type Props = Box.Props<'td'>;
}

function Caption({ ...props }: Caption.Props): React.JSX.Element {
  return <Box<'caption'> render={<caption />} data-table="caption" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Caption.Props`
namespace Caption {
  export type Props = Box.Props<'caption'>;
}

export { Body, Caption, Cell, Container, Footer, Head, Header, Root, Row };
