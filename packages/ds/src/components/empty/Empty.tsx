import { Media as MediaBase } from '../media';
import { Stack } from '../stack';
import { Text } from '../text';

/**
 * A dashed frame around centered content. It is a `Stack`, so it takes every `Stack` and `Box` prop:
 * `bordered={false}` and `radius="0"` drop the frame for use inside a container that already has a border.
 */
function Root({
  className,
  bordered = true,
  borderType = 'dashed',
  radius = 'lg',
  gap = 'md',
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <Stack
      data-empty="root"
      data-stack-size="lg"
      p="xl"
      align="center"
      width="lg"
      bordered={bordered}
      borderType={borderType}
      radius={radius}
      gap={gap}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Root.Props`
namespace Root {
  export type Props = Stack.Props;
}

/** The media, title and description stacked in a centered column. */
function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return (
    <Stack
      data-empty="header"
      gap="0"
      align="center"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Header.Props`
namespace Header {
  export type Props = Stack.Props;
}

/** The leading media, centered above the title. */
function Media({ className, ...props }: Media.Props): React.JSX.Element {
  return <MediaBase data-empty="media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Media.Props`
namespace Media {
  export type Props = MediaBase.Props;
}

function Title({ className, ...props }: Title.Props): React.JSX.Element {
  return (
    <Text
      data-empty="title"
      variant="title-sm"
      align="center"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Title.Props`
namespace Title {
  export type Props = Text.Props;
}

function Description({ className, ...props }: Description.Props): React.JSX.Element {
  return (
    <Text
      data-empty="description"
      variant="description"
      align="center"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Description.Props`
namespace Description {
  export type Props = Text.Props;
}

function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return (
    <div
      data-empty="content"
      data-stack="root"
      data-stack-size="sm"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Empty.Content.Props`
namespace Content {
  export type Props = React.ComponentProps<'div'>;
}

export { Content, Description, Header, Media, Root, Title };
