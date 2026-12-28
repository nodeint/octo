# TextHighlight

`TextHighlight` marks the parts of a text that match a search query.

Source: `packages/ds/src/components/text-highlight/TextHighlight.tsx`; the matching is in `packages/ds/src/lib/text-highlight.ts`.

## Role

- Use it in a search result, a list filter, or a combobox option to show why an item matched.
- It marks text only; it does not filter.

## Parts

| Part | Use |
| --- | --- |
| `TextHighlight.Root` | A `<span>` wrapping the whole text |
| `TextHighlight.Mark` | A `<span>` around one matched segment |
| `TextHighlight.split(text, query)` | Splits `text` into `Segment`s: `{ text, highlighted }` |

## Matching

`split` is case-insensitive and trims the query.

1. If the whole query occurs in the text, every occurrence is highlighted.
2. Otherwise the query is split on spaces, `.`, `_`, `-`, `/`, and `\` into tokens, and every occurrence of each token is highlighted.
   With more than one token, tokens shorter than two characters are skipped.
3. Overlapping or touching ranges merge. An empty query returns one unhighlighted segment.

## Examples

```tsx
import { TextHighlight } from '@workspace/ds/text-highlight';

<TextHighlight.Root>
  {TextHighlight.split(item.name, query).map((segment, index) =>
    segment.highlighted
      ? <TextHighlight.Mark key={index}>{segment.text}</TextHighlight.Mark>
      : segment.text)}
</TextHighlight.Root>
```

## API reference

`TextHighlight.Root.Props` and `TextHighlight.Mark.Props` are the native `span` props. There are no others.
The segment type is exported as `TextHighlight.Segment`.
