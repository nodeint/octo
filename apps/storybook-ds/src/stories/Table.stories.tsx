import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Stack } from '@workspace/ds/stack';
import { Table } from '@workspace/ds/table';

const RTL_ROWS = 3;
const END = { textAlign: 'end' } as const;

const INVOICES = [
  { invoice: 'INV001', paymentStatus: 'Paid', totalAmount: '$250.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV002', paymentStatus: 'Pending', totalAmount: '$150.00', paymentMethod: 'PayPal' },
  { invoice: 'INV003', paymentStatus: 'Unpaid', totalAmount: '$350.00', paymentMethod: 'Bank Transfer' },
  { invoice: 'INV004', paymentStatus: 'Paid', totalAmount: '$450.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV005', paymentStatus: 'Paid', totalAmount: '$550.00', paymentMethod: 'PayPal' },
  { invoice: 'INV006', paymentStatus: 'Pending', totalAmount: '$200.00', paymentMethod: 'Bank Transfer' },
  { invoice: 'INV007', paymentStatus: 'Unpaid', totalAmount: '$300.00', paymentMethod: 'Credit Card' },
] as const;

const PRODUCTS = [
  { name: 'Wireless Mouse', price: '$29.99' },
  { name: 'Mechanical Keyboard', price: '$129.99' },
  { name: 'USB-C Hub', price: '$49.99' },
] as const;

const meta = {
  title: 'Components/Table',
  component: Table.Root,
  tags: ['autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A semantic table with a header, body, footer and caption, inside a container that scrolls sideways. '
          + 'Use it for rows of comparable records.',
      },
    },
  },
} satisfies Meta<typeof Table.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'An invoice list with a caption, a header, rows and a total in the footer.' } } },
  render: (args) => (
    <Table.Container>
<Table.Root {...args}>
      <Table.Caption>A list of your recent invoices.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Invoice</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Method</Table.Head>
          <Table.Head style={END}>Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {INVOICES.map((invoice) => (
          <Table.Row key={invoice.invoice}>
            <Table.Cell>{invoice.invoice}</Table.Cell>
            <Table.Cell>{invoice.paymentStatus}</Table.Cell>
            <Table.Cell>{invoice.paymentMethod}</Table.Cell>
            <Table.Cell style={END}>{invoice.totalAmount}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={3}>Total</Table.Cell>
          <Table.Cell style={END}>$2,500.00</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table.Root>
</Table.Container>
  ),
};

export const Composition: Story = {
  parameters: { docs: { description: { story: 'A cell holds any control, here a button group in an end-aligned column.' } } },
  render: () => (
    <Table.Container>
<Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>Product</Table.Head>
          <Table.Head>Price</Table.Head>
          <Table.Head style={END}>Actions</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {PRODUCTS.map((product) => (
          <Table.Row key={product.name}>
            <Table.Cell>{product.name}</Table.Cell>
            <Table.Cell>{product.price}</Table.Cell>
            <Table.Cell style={END}>
              <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
                <Button variant="ghost" size="sm">Edit</Button>
                <Button variant="destructive" size="sm">Delete</Button>
              </Stack>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
</Table.Container>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left container the columns, caption and alignment mirror.' } } },
  render: () => (
    <div dir="rtl">
      <Table.Container>
<Table.Root>
        <Table.Caption>قائمة بفواتيرك الأخيرة.</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>الفاتورة</Table.Head>
            <Table.Head>الحالة</Table.Head>
            <Table.Head>الطريقة</Table.Head>
            <Table.Head>المبلغ</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {INVOICES.slice(0, RTL_ROWS).map((invoice) => (
            <Table.Row key={invoice.invoice}>
              <Table.Cell>{invoice.invoice}</Table.Cell>
              <Table.Cell>{invoice.paymentStatus}</Table.Cell>
              <Table.Cell>{invoice.paymentMethod}</Table.Cell>
              <Table.Cell>{invoice.totalAmount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
</Table.Container>
    </div>
  ),
};
