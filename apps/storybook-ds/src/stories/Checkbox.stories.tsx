// Deviations from the shadcn page: the RTL example uses a `dir="rtl"` wrapper instead of the shadcn translation
// helper, and the table example omits the `w-8` header class.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field, FieldChoiceCard, FieldDescription, FieldGroup, FieldHeader, FieldLabel, FieldSet, FieldSetDescription, FieldSetHeader, FieldSetTitle, FieldTitle } from '@workspace/ds/field';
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
    <FieldGroup>
      <Field orientation="horizontal">
        <Checkbox.Root id="checkbox-demo-1" name="checkbox-demo-1">
          <Checkbox.Indicator>
            <Icon name="check" size="xs" />
            <Icon name="minus" size="xs" />
          </Checkbox.Indicator>
        </Checkbox.Root>
        <Label htmlFor="checkbox-demo-1">Accept terms and conditions</Label>
      </Field>
      <Field orientation="horizontal">
        <CheckboxControl id="checkbox-demo-2" name="checkbox-demo-2" defaultChecked />
        <FieldHeader>
          <FieldLabel htmlFor="checkbox-demo-2">Accept terms and conditions</FieldLabel>
          <FieldDescription>By clicking this checkbox, you agree to the terms.</FieldDescription>
        </FieldHeader>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-demo-3" name="checkbox-demo-3" disabled />
        <FieldLabel htmlFor="checkbox-demo-3">Enable notifications</FieldLabel>
      </Field>
      <FieldChoiceCard htmlFor="checkbox-demo-4">
        <Field orientation="horizontal">
          <CheckboxControl id="checkbox-demo-4" name="checkbox-demo-4" />
          <FieldHeader>
            <FieldTitle>Enable notifications</FieldTitle>
            <FieldDescription>You can enable or disable notifications at any time.</FieldDescription>
          </FieldHeader>
        </Field>
      </FieldChoiceCard>
    </FieldGroup>
  ),
};

export const CheckedState: Story = {
  render: function CheckedStateStory() {
    const [checked, setChecked] = React.useState(false);

    return (
      <Field orientation="horizontal">
        <CheckboxControl id="checkbox-checked" checked={checked} onCheckedChange={setChecked} />
        <FieldLabel htmlFor="checkbox-checked">{checked ? 'Checked' : 'Not checked'}</FieldLabel>
      </Field>
    );
  },
};

export const InvalidState: Story = {
  render: () => (
    <Field orientation="horizontal" data-invalid>
      <CheckboxControl id="checkbox-invalid" name="checkbox-invalid" aria-invalid />
      <FieldLabel htmlFor="checkbox-invalid">Accept terms and conditions</FieldLabel>
    </Field>
  ),
};

export const InvalidChecked: Story = {
  parameters: { docs: { description: { story: 'A checked box that is invalid fills with the destructive color, not only its border.' } } },
  render: () => (
    <FieldGroup>
      <Field orientation="horizontal" data-invalid>
        <CheckboxControl id="checkbox-invalid-checked" defaultChecked aria-invalid />
        <FieldLabel htmlFor="checkbox-invalid-checked">Accept terms and conditions</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <CheckboxControl id="checkbox-invalid-indeterminate" indeterminate aria-invalid />
        <FieldLabel htmlFor="checkbox-invalid-indeterminate">Select all</FieldLabel>
      </Field>
    </FieldGroup>
  ),
};

export const Basic: Story = {
  render: () => (
    <Field orientation="horizontal">
      <CheckboxControl id="checkbox-basic" name="checkbox-basic" />
      <FieldLabel htmlFor="checkbox-basic">Accept terms and conditions</FieldLabel>
    </Field>
  ),
};

export const Description: Story = {
  render: () => (
    <Field orientation="horizontal">
      <CheckboxControl id="checkbox-desc" name="checkbox-desc" defaultChecked />
      <FieldHeader>
        <FieldLabel htmlFor="checkbox-desc">Accept terms and conditions</FieldLabel>
        <FieldDescription>By clicking this checkbox, you agree to the terms and conditions.</FieldDescription>
      </FieldHeader>
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <CheckboxControl id="checkbox-disabled" name="checkbox-disabled" disabled />
      <FieldLabel htmlFor="checkbox-disabled">Enable notifications</FieldLabel>
    </Field>
  ),
};

export const CheckedDisabled: Story = {
  parameters: { docs: { description: { story: 'A checked box that is disabled keeps its check mark visible in light and dark.' } } },
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <CheckboxControl id="checkbox-checked-disabled" defaultChecked disabled />
      <FieldLabel htmlFor="checkbox-checked-disabled">Enable notifications</FieldLabel>
    </Field>
  ),
};

export const Indeterminate: Story = {
  parameters: { docs: { description: { story: 'A mixed state shows a dash instead of a check, enabled and disabled.' } } },
  render: () => (
    <FieldGroup>
      <Field orientation="horizontal">
        <CheckboxControl id="checkbox-indeterminate" indeterminate />
        <FieldLabel htmlFor="checkbox-indeterminate">Select all</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-indeterminate-disabled" indeterminate disabled />
        <FieldLabel htmlFor="checkbox-indeterminate-disabled">Select all, disabled</FieldLabel>
      </Field>
    </FieldGroup>
  ),
};

export const Group: Story = {
  render: () => (
    <FieldSet>
      <FieldSetHeader>
        <FieldSetTitle variant="label">Show these items on the desktop:</FieldSetTitle>
        <FieldSetDescription>Select the items you want to show on the desktop.</FieldSetDescription>
      </FieldSetHeader>
      <FieldGroup>
        {DESKTOP_ITEMS.map((item) => (
          <Field key={item.id} orientation="horizontal">
            <CheckboxControl id={`checkbox-group-${item.id}`} name={`checkbox-group-${item.id}`} defaultChecked={item.checked} />
            <FieldLabel htmlFor={`checkbox-group-${item.id}`}>{item.label}</FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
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
    <FieldGroup dir="rtl">
      <Field orientation="horizontal">
        <CheckboxControl id="checkbox-rtl-1" name="checkbox-rtl-1" />
        <Label htmlFor="checkbox-rtl-1">قبول الشروط والأحكام</Label>
      </Field>
      <Field orientation="horizontal">
        <CheckboxControl id="checkbox-rtl-2" name="checkbox-rtl-2" defaultChecked />
        <FieldHeader>
          <FieldLabel htmlFor="checkbox-rtl-2">قبول الشروط والأحكام</FieldLabel>
          <FieldDescription>بالنقر على هذا المربع، فإنك توافق على الشروط.</FieldDescription>
        </FieldHeader>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <CheckboxControl id="checkbox-rtl-3" name="checkbox-rtl-3" disabled />
        <FieldLabel htmlFor="checkbox-rtl-3">تفعيل الإشعارات</FieldLabel>
      </Field>
    </FieldGroup>
  ),
};
