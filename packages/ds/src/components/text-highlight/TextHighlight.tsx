import { splitTextHighlight } from '../../lib/text-highlight';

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
      data-text-highlight="root"
      className={className}
      {...props}
    >
      {segments.map((segment, index) => (
        <span
          key={`${segment.highlighted}-${index}`}
          data-text-highlight={segment.highlighted ? 'mark' : undefined}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
}

export { TextHighlight };
