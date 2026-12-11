import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextHighlight } from '@workspace/ds/text-highlight';
import * as React from 'react';
import { expect } from 'storybook/test';

/** Assembles the parts: plain segments as text, matched segments in a `TextHighlight.Mark`. */
type HighlightedProps = TextHighlight.Root.Props & { text: string, query: string };

function Highlighted({ text, query, ...props }: HighlightedProps): React.JSX.Element {
  return (
    <TextHighlight.Root data-testid="highlighted" {...props}>
      {TextHighlight.split(text, query).map((segment, index) => (
        segment.highlighted
          ? <TextHighlight.Mark key={index}>{segment.text}</TextHighlight.Mark>
          : <React.Fragment key={index}>{segment.text}</React.Fragment>
      ))}
    </TextHighlight.Root>
  );
}

const meta = {
  title: 'Components/TextHighlight',
  component: Highlighted,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', description: 'The full text to render.' },
    query: { control: 'text', description: 'The search text; each match in `text` is marked, ignoring case.' },
    className: { control: false, description: 'Merged after the built-in classes.' },
  },
  args: {
    text: 'Highlight the matching part of this sentence',
    query: 'match',
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Inline text with the parts that match a search query marked. Use it to show why a result matched;',
          'use `Text` for plain copy.',
          '`TextHighlight.Root` wraps the text; `TextHighlight.split` splits it by the query, and each matched',
          'segment goes in a `TextHighlight.Mark`.',
          '',
          '- A query that matches as a whole marks every occurrence of it.',
          '- Otherwise the query is split on spaces, dots, dashes, slashes and underscores, and each word is marked.',
          '  With more than one word, words shorter than two characters are ignored.',
          '- An empty query or a query without a match leaves the text unmarked.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Highlighted>;

export default meta;

type Story = StoryObj<typeof meta>;

const MARK = '[data-text-highlight="mark"]';

export const Demo: Story = {
  play: async ({ canvas }) => {
    const marks = canvas.getByTestId('highlighted').querySelectorAll(MARK);
    await expect(marks).toHaveLength(1);
    await expect(marks[0].textContent).toBe('match');
  },
  parameters: { docs: { description: { story: 'The default text with one match. Use the controls to change the text and query.' } } },
};

export const MultipleMatches: Story = {
  parameters: { docs: { description: { story: 'Every occurrence of the query is marked, not only the first.' } } },
  args: { text: 'banana bandana', query: 'an' },
};

export const NoMatch: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('highlighted').querySelector(MARK)).toBeNull();
  },
  parameters: { docs: { description: { story: 'A query that is not in the text leaves it unmarked.' } } },
  args: { query: 'zzz' },
};

export const EmptyQuery: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('highlighted').querySelector(MARK)).toBeNull();
  },
  parameters: { docs: { description: { story: 'An empty query leaves the text unmarked.' } } },
  args: { query: '' },
};
