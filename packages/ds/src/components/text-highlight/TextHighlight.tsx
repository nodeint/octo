import { type HighlightSegment, splitTextHighlight } from '../../lib/text-highlight';

/** The wrapper of a highlighted text. Put plain segments and `TextHighlight.Mark` parts inside it. */
function Root({ className, ...props }: Root.Props): React.JSX.Element {
  return (
    <span
      data-text-highlight="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `TextHighlight.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'span'>;
}

/** One highlighted segment. */
function Mark({ className, ...props }: Mark.Props): React.JSX.Element {
  return (
    <span
      data-text-highlight="mark"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `TextHighlight.Mark.Props`
namespace Mark {
  export type Props = React.ComponentProps<'span'>;
}

/** A piece of text and whether the query matched it. */
type Segment = HighlightSegment;

/** Splits `text` by `query` into segments; render the highlighted ones in a `TextHighlight.Mark`. */
const split = splitTextHighlight;

export { Mark, Root, split };
export type { Segment };
