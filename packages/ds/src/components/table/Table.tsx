import * as React from 'react';

/** The scrolling frame around `Table.Root`, so a wide table scrolls inside its parent. */
function Container({ className, ...props }: Container.Props): React.JSX.Element {
  return <div data-table="container" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Container.Props`
namespace Container {
  export type Props = React.ComponentProps<'div'>;
}

function Root({ className, ...props }: Root.Props): React.JSX.Element {
  return <table data-table="root" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'table'>;
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <thead data-table="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Header.Props`
namespace Header {
  export type Props = React.ComponentProps<'thead'>;
}

function Body({ className, ...props }: Body.Props): React.JSX.Element {
  return <tbody data-table="body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Body.Props`
namespace Body {
  export type Props = React.ComponentProps<'tbody'>;
}

function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <tfoot data-table="footer" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Footer.Props`
namespace Footer {
  export type Props = React.ComponentProps<'tfoot'>;
}

function Row({ className, ...props }: Row.Props): React.JSX.Element {
  return <tr data-table="row" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Row.Props`
namespace Row {
  export type Props = React.ComponentProps<'tr'>;
}

function Head({ className, ...props }: Head.Props): React.JSX.Element {
  return <th data-table="head" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Head.Props`
namespace Head {
  export type Props = React.ComponentProps<'th'>;
}

function Cell({ className, ...props }: Cell.Props): React.JSX.Element {
  return <td data-table="cell" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Cell.Props`
namespace Cell {
  export type Props = React.ComponentProps<'td'>;
}

function Caption({ className, ...props }: Caption.Props): React.JSX.Element {
  return <caption data-table="caption" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Table.Caption.Props`
namespace Caption {
  export type Props = React.ComponentProps<'caption'>;
}

export { Body, Caption, Cell, Container, Footer, Head, Header, Root, Row };
