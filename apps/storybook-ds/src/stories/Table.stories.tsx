import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Stack } from '@workspace/ds/stack';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ds/table';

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
  component: Table,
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
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'An invoice list with a caption, a header, rows and a total in the footer.' } } },
  render: (args) => (
    <Table {...args}>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead style={END}>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {INVOICES.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell>{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell style={END}>{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell style={END}>$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

export const Composition: Story = {
  parameters: { docs: { description: { story: 'A cell holds any control, here a button group in an end-aligned column.' } } },
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Price</TableHead>
          <TableHead style={END}>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PRODUCTS.map((product) => (
          <TableRow key={product.name}>
            <TableCell>{product.name}</TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell style={END}>
              <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
                <Button tone="base" emphasis="ghost" size="sm">Edit</Button>
                <Button tone="destructive" emphasis="ghost" size="sm">Delete</Button>
              </Stack>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left container the columns, caption and alignment mirror.' } } },
  render: () => (
    <div dir="rtl">
      <Table>
        <TableCaption>قائمة بفواتيرك الأخيرة.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>الفاتورة</TableHead>
            <TableHead>الحالة</TableHead>
            <TableHead>الطريقة</TableHead>
            <TableHead>المبلغ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.slice(0, RTL_ROWS).map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell>{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell>{invoice.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};
