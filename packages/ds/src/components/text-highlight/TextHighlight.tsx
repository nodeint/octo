import { splitTextHighlight } from '../../lib/text-highlight';
import { cn } from '../../lib/utils';

function TextHighlight({
  text,
  query,
  className,
  ...props
}: React.ComponentProps<'span'> & {
  text: string
  query: string
}): React.JSX.Element {
  const segments = splitTextHighlight(text, query);

  return (
    <span
      data-slot="text-highlight"
      className={cn('text-highlight', className)}
      {...props}
    >
      {segments.map((segment, index) => (
        <span
          key={`${segment.highlighted}-${index}`}
          data-slot={segment.highlighted ? 'text-highlight-mark' : undefined}
          className={segment.highlighted ? 'text-highlight-mark' : undefined}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
}

export { TextHighlight };
