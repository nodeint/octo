import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextHighlight } from '@workspace/ds/text-highlight';

const meta = {
  title: 'Components/TextHighlight',
  component: TextHighlight,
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
          '',
          '- A query that matches as a whole marks every occurrence of it.',
          '- Otherwise the query is split on spaces, dots, dashes, slashes and underscores, and each word is marked.',
          '  With more than one word, words shorter than two characters are ignored.',
          '- An empty query or a query without a match leaves the text unmarked.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof TextHighlight>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'The default text with one match. Use the controls to change the text and query.' } } },
};

export const MultipleMatches: Story = {
  parameters: { docs: { description: { story: 'Every occurrence of the query is marked, not only the first.' } } },
  args: { text: 'banana bandana', query: 'an' },
};

export const NoMatch: Story = {
  parameters: { docs: { description: { story: 'A query that is not in the text leaves it unmarked.' } } },
  args: { query: 'zzz' },
};

export const EmptyQuery: Story = {
  parameters: { docs: { description: { story: 'An empty query leaves the text unmarked.' } } },
  args: { query: '' },
};
