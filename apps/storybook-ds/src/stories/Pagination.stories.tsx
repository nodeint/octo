import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from '@workspace/ds/pagination';
import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';

/* eslint-disable no-magic-numbers -- story data: page numbers, sizes and counts are the content */
const meta = {
  title: 'Components/Pagination',
  component: Pagination.Root,
  tags: ['autodocs'],
  args: { setPage: fn() },
  argTypes: {
    page: { control: 'number', description: 'The current page, starting at 1.' },
    setPage: { table: { disable: true } },
    perPage: { control: 'number', description: 'Items per page.' },
    totalCount: { control: 'number', description: 'Items across all pages.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A bar for paging through a list: the range on screen, a page size choice, and first, previous, next and last page controls. Compose `Pagination.Info`, `Pagination.Separator`, `Pagination.PageSize` and `Pagination.Controls` inside `Pagination.Root`. Use `Table` for the rows themselves.',
      },
    },
  },
} satisfies Meta<typeof Pagination.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { docs: { description: { story: 'The default bar. The page and the page size are held by the caller.' } } },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    const [perPage, setPerPage] = useState(args.perPage);
    return (
      <Pagination.Root {...args} page={page} setPage={setPage} perPage={perPage}>
        <Pagination.Info />
        <Pagination.Separator />
        <Pagination.PageSize
          value={perPage}
          onChange={(size) => {
            setPerPage(size);
            setPage(1);
          }}
        />
        <Pagination.Controls />
      </Pagination.Root>
    );
  },
};

export const CustomPageSizeOptions: Story = {
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { docs: { description: { story: '`options` sets the sizes the select offers.' } } },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    const [perPage, setPerPage] = useState(args.perPage);
    return (
      <Pagination.Root {...args} page={page} setPage={setPage} perPage={perPage}>
        <Pagination.Info />
        <Pagination.Separator />
        <Pagination.PageSize
          value={perPage}
          onChange={(size) => {
            setPerPage(size);
            setPage(1);
          }}
          options={[10, 20, 50]}
        />
        <Pagination.Controls />
      </Pagination.Root>
    );
  },
};

export const MiddlePage: Story = {
  args: { page: 5, perPage: 10, totalCount: 200 },
  parameters: { docs: { description: { story: 'On a middle page every control is enabled.' } } },
  render: Demo.render,
};

export const LastPage: Story = {
  args: { page: 20, perPage: 10, totalCount: 195 },
  parameters: { docs: { description: { story: 'On the last page, next and last are disabled and the range ends at the total.' } } },
  render: Demo.render,
};

export const Empty: Story = {
  args: { page: 1, perPage: 10, totalCount: 0 },
  parameters: { docs: { description: { story: 'With no items the range reads 0 and every page control is disabled.' } } },
  render: Demo.render,
};

export const NextPageMovesRange: Story = {
  tags: ['!autodocs'],
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { docs: { description: { story: 'Pressing next moves to page 2 and updates the range.' } } },
  render: Demo.render,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getByText('Showing 11-20 of 200')).toBeVisible();
  },
};

export const TypingAPageJumps: Story = {
  tags: ['!autodocs'],
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { docs: { description: { story: 'Typing a page number in the input and pressing Enter goes to that page, clamped to the last page.' } } },
  render: Demo.render,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: /Page/ });
    await userEvent.clear(input);
    await userEvent.type(input, '99{Enter}');
    await expect(canvas.getByText('Showing 191-200 of 200')).toBeVisible();
  },
};
