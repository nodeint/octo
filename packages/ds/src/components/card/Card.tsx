import type { OmitFromUnion } from '../../lib/paint';
import { Panel } from '../panel';

type Size = 'md' | 'sm';

/** A `Panel.Root` with a transition, figure bleed and reveal scope on. Its parts are `Panel` parts. */
function Root({ className, size = 'md', ...props }: Root.Props): React.JSX.Element {
  return (
    <Panel.Root
      data-card="root"
      size={size}
      transition
      figureBleed
      revealScope
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Root.Props`
namespace Root {
  export type Props = OmitFromUnion<Panel.Root.Props, 'size' | 'transition' | 'figureBleed' | 'revealScope'> & {
    size?: Size;
  };
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <Panel.Header data-card="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

function HeaderMedia({ className, ...props }: HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia data-card="header-media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = Panel.HeaderMedia.Props;
}

function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-card="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

function HeaderAction({ className, ...props }: HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction data-card="header-action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.HeaderAction.Props`
namespace HeaderAction {
  export type Props = Panel.HeaderAction.Props;
}

function Title({ className, ...props }: Title.Props): React.JSX.Element {
  return <Panel.HeaderTitle data-card="title" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Title.Props`
namespace Title {
  export type Props = Panel.HeaderTitle.Props;
}

function Description({ className, ...props }: Description.Props): React.JSX.Element {
  return <Panel.HeaderDescription data-card="description" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Description.Props`
namespace Description {
  export type Props = Panel.HeaderDescription.Props;
}

function Media({ className, ...props }: Media.Props): React.JSX.Element {
  return <Panel.Figure data-card="media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Media.Props`
namespace Media {
  export type Props = Panel.Figure.Props;
}

function MediaAction({ className, ...props }: MediaAction.Props): React.JSX.Element {
  return <Panel.FigureAction data-card="media-action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.MediaAction.Props`
namespace MediaAction {
  export type Props = Panel.FigureAction.Props;
}

function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return <Panel.Body data-card="content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Content.Props`
namespace Content {
  export type Props = Panel.Body.Props;
}

function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer data-card="footer" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Card.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

export {
  Content,
  Description,
  Footer,
  Header,
  HeaderAction,
  HeaderContent,
  HeaderMedia,
  Media,
  MediaAction,
  Root,
  Title,
};
export type { Size };
