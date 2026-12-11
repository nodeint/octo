// Deviations from the shadcn page: the RTL example uses a `dir="rtl"` wrapper instead of the shadcn translation
// helper, and the table example omits the `w-8` header class.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { Label } from '@workspace/ds/label';
import { Table } from '@workspace/ds/table';
import * as React from 'react';

import { CheckboxControl } from '../support/choice';

const USERS = [
  { id: '1', name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Admin' },
  { id: '2', name: 'Marcus Rodriguez', email: 'marcus.rodriguez@example.com', role: 'User' },
  { id: '3', name: 'Priya Patel', email: 'priya.patel@example.com', role: 'User' },
  { id: '4', name: 'David Kim', email: 'david.kim@example.com', role: 'Editor' },
] as const;

const DESKTOP_ITEMS = [
  { id: 'hard-disks', label: 'Hard disks', checked: true },
  { id: 'external-disks', label: 'External disks', checked: true },
  { id: 'cds-dvds', label: 'CDs, DVDs, and iPods', checked: false },
  { id: 'servers', label: 'Connected servers', checked: false },
] as const;

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox.Root,
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: { storyWidth: 'md' },
} satisfies Meta<typeof Checkbox.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Field.Group>
      <Field.Root orientation="horizontal">
        <Checkbox.Root id="checkbox-demo-1" name="checkbox-demo-1">
          <Checkbox.Indicator>
            <Icon name="check" size="xs" />
            <Icon name="minus" size="xs" />
          </Checkbox.Indicator>
        </Checkbox.Root>
        <Label htmlFor="checkbox-demo-1">Accept terms and conditions</Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <CheckboxControl id="checkbox-demo-2" name="checkbox-demo-2" defaultChecked />
        <Field.Header>
          <Field.Label htmlFor="checkbox-demo-2">Accept terms and conditions</Field.Label>
          <Field.Description>By clicking this checkbox, you agree to the terms.</Field.Description>
        </Field.Header>
      </Field.Root>
      <Field.Root orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-demo-3" name="checkbox-demo-3" disabled />
        <Field.Label htmlFor="checkbox-demo-3">Enable notifications</Field.Label>
      </Field.Root>
      <Field.ChoiceCard htmlFor="checkbox-demo-4">
        <Field.Root orientation="horizontal">
          <CheckboxControl id="checkbox-demo-4" name="checkbox-demo-4" />
          <Field.Header>
            <Field.Title>Enable notifications</Field.Title>
            <Field.Description>You can enable or disable notifications at any time.</Field.Description>
          </Field.Header>
        </Field.Root>
      </Field.ChoiceCard>
    </Field.Group>
  ),
};

export const CheckedState: Story = {
  render: function CheckedStateStory() {
    const [checked, setChecked] = React.useState(false);

    return (
      <Field.Root orientation="horizontal">
        <CheckboxControl id="checkbox-checked" checked={checked} onCheckedChange={setChecked} />
        <Field.Label htmlFor="checkbox-checked">{checked ? 'Checked' : 'Not checked'}</Field.Label>
      </Field.Root>
    );
  },
};

export const InvalidState: Story = {
  render: () => (
    <Field.Root orientation="horizontal" data-invalid>
      <CheckboxControl id="checkbox-invalid" name="checkbox-invalid" aria-invalid />
      <Field.Label htmlFor="checkbox-invalid">Accept terms and conditions</Field.Label>
    </Field.Root>
  ),
};

export const InvalidChecked: Story = {
  parameters: { docs: { description: { story: 'A checked box that is invalid fills with the destructive color, not only its border.' } } },
  render: () => (
    <Field.Group>
      <Field.Root orientation="horizontal" data-invalid>
        <CheckboxControl id="checkbox-invalid-checked" defaultChecked aria-invalid />
        <Field.Label htmlFor="checkbox-invalid-checked">Accept terms and conditions</Field.Label>
      </Field.Root>
      <Field.Root orientation="horizontal" data-invalid>
        <CheckboxControl id="checkbox-invalid-indeterminate" indeterminate aria-invalid />
        <Field.Label htmlFor="checkbox-invalid-indeterminate">Select all</Field.Label>
      </Field.Root>
    </Field.Group>
  ),
};

export const Basic: Story = {
  render: () => (
    <Field.Root orientation="horizontal">
      <CheckboxControl id="checkbox-basic" name="checkbox-basic" />
      <Field.Label htmlFor="checkbox-basic">Accept terms and conditions</Field.Label>
    </Field.Root>
  ),
};

export const Description: Story = {
  render: () => (
    <Field.Root orientation="horizontal">
      <CheckboxControl id="checkbox-desc" name="checkbox-desc" defaultChecked />
      <Field.Header>
        <Field.Label htmlFor="checkbox-desc">Accept terms and conditions</Field.Label>
        <Field.Description>By clicking this checkbox, you agree to the terms and conditions.</Field.Description>
      </Field.Header>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root orientation="horizontal" data-disabled>
      <CheckboxControl id="checkbox-disabled" name="checkbox-disabled" disabled />
      <Field.Label htmlFor="checkbox-disabled">Enable notifications</Field.Label>
    </Field.Root>
  ),
};

export const CheckedDisabled: Story = {
  parameters: { docs: { description: { story: 'A checked box that is disabled keeps its check mark visible in light and dark.' } } },
  render: () => (
    <Field.Root orientation="horizontal" data-disabled>
      <CheckboxControl id="checkbox-checked-disabled" defaultChecked disabled />
      <Field.Label htmlFor="checkbox-checked-disabled">Enable notifications</Field.Label>
    </Field.Root>
  ),
};

export const Indeterminate: Story = {
  parameters: { docs: { description: { story: 'A mixed state shows a dash instead of a check, enabled and disabled.' } } },
  render: () => (
    <Field.Group>
      <Field.Root orientation="horizontal">
        <CheckboxControl id="checkbox-indeterminate" indeterminate />
        <Field.Label htmlFor="checkbox-indeterminate">Select all</Field.Label>
      </Field.Root>
      <Field.Root orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-indeterminate-disabled" indeterminate disabled />
        <Field.Label htmlFor="checkbox-indeterminate-disabled">Select all, disabled</Field.Label>
      </Field.Root>
    </Field.Group>
  ),
};

export const Group: Story = {
  render: () => (
    <Field.Set>
      <Field.SetHeader>
        <Field.SetTitle variant="label">Show these items on the desktop:</Field.SetTitle>
        <Field.SetDescription>Select the items you want to show on the desktop.</Field.SetDescription>
      </Field.SetHeader>
      <Field.Group>
        {DESKTOP_ITEMS.map((item) => (
          <Field.Root key={item.id} orientation="horizontal">
            <CheckboxControl id={`checkbox-group-${item.id}`} name={`checkbox-group-${item.id}`} defaultChecked={item.checked} />
            <Field.Label htmlFor={`checkbox-group-${item.id}`}>{item.label}</Field.Label>
          </Field.Root>
        ))}
      </Field.Group>
    </Field.Set>
  ),
};

export const InTable: Story = {
  parameters: { storyWidth: 'lg' },
  render: function InTableStory() {
    const [selected, setSelected] = React.useState<ReadonlySet<string>>(new Set(['1']));
    const isAllSelected = selected.size === USERS.length;
    const isSomeSelected = selected.size > 0 && !isAllSelected;

    function toggleAll(isChecked: boolean): void {
      setSelected(isChecked ? new Set(USERS.map((user) => user.id)) : new Set());
    }

    function toggleRow(id: string, isChecked: boolean): void {
      const next = new Set(selected);
      if (isChecked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      setSelected(next);
    }

    return (
      <Table.Container>
<Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>
              <CheckboxControl id="checkbox-select-all" aria-label="Select all" checked={isAllSelected} indeterminate={isSomeSelected} onCheckedChange={toggleAll} />
            </Table.Head>
            <Table.Head>Name</Table.Head>
            <Table.Head>Role</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {USERS.map((user) => (
            <Table.Row key={user.id} data-state={selected.has(user.id) ? 'selected' : undefined}>
              <Table.Cell>
                <CheckboxControl
                  id={`checkbox-row-${user.id}`}
                  aria-label={`Select ${user.name}`}
                  checked={selected.has(user.id)}
                  onCheckedChange={(isChecked) => {
                    toggleRow(user.id, isChecked);
                  }}
                />
              </Table.Cell>
              <Table.Cell>{user.name}</Table.Cell>
              <Table.Cell>{user.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
</Table.Container>
    );
  },
};

export const Rtl: Story = {
  render: () => (
    <Field.Group dir="rtl">
      <Field.Root orientation="horizontal">
        <CheckboxControl id="checkbox-rtl-1" name="checkbox-rtl-1" />
        <Label htmlFor="checkbox-rtl-1">قبول الشروط والأحكام</Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <CheckboxControl id="checkbox-rtl-2" name="checkbox-rtl-2" defaultChecked />
        <Field.Header>
          <Field.Label htmlFor="checkbox-rtl-2">قبول الشروط والأحكام</Field.Label>
          <Field.Description>بالنقر على هذا المربع، فإنك توافق على الشروط.</Field.Description>
        </Field.Header>
      </Field.Root>
      <Field.Root orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-rtl-3" name="checkbox-rtl-3" disabled />
        <Field.Label htmlFor="checkbox-rtl-3">تفعيل الإشعارات</Field.Label>
      </Field.Root>
    </Field.Group>
  ),
};
