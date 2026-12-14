import { createColumnHelper } from '@tanstack/react-table';
import { DataTable, type DataTableFeatures } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';
import { Tooltip } from '@workspace/ds/tooltip';
import * as React from 'react';

import type { User } from '../../model/user';
import { formatDateTime, formatDay, formatRelative } from '../../model/user-time';
import { UserActionsMenu,type UserCommand } from '../../shared/user-actions';
import { RoleBadge, StatusBadge } from '../../shared/user-badges';
import { Highlighted, UserAvatar } from '../../shared/user-identity';

const columnHelper = createColumnHelper<DataTableFeatures, User>();

const SELECT_COLUMN_SIZE = 48;
const USER_COLUMN_SIZE = 280;
const ROLE_COLUMN_SIZE = 112;
const STATUS_COLUMN_SIZE = 120;
const DATE_COLUMN_SIZE = 148;
const ACTIONS_COLUMN_SIZE = 56;

/** The names the column menu shows for the columns that can be hidden. */
export const COLUMN_LABELS = { role: 'Role', status: 'Status', lastActive: 'Last active', created: 'Created' };

type ColumnContext = Readonly<{
  search: string
  now: number
  onCommand: (command: UserCommand, user: User) => void
}>;

function selectColumn() {
  return columnHelper.display({
    id: 'select',
    size: SELECT_COLUMN_SIZE,
    enableResizing: false,
    enableHiding: false,
    header: ({ table }) => <DataTable.SelectAll table={table} />,
    cell: ({ row }) => <DataTable.SelectRow row={row} />,
  });
}

function userColumn({ search, onCommand }: ColumnContext) {
  return columnHelper.accessor('name', {
    id: 'name',
    size: USER_COLUMN_SIZE,
    enableHiding: false,
    header: ({ column }) => <DataTable.ColumnHeader column={column} title="User" />,
    cell: ({ row }) => (
      <Flex gap="md" align="center">
        <UserAvatar name={row.original.name} />
        <Flex direction="column">
          <TextButton onClick={() => onCommand('view', row.original)}>
            <Highlighted text={row.original.name} query={search} />
          </TextButton>
          <Text variant="body-sm" emphasis="subtle">
            <Highlighted text={row.original.email} query={search} />
          </Text>
        </Flex>
      </Flex>
    ),
  });
}

function roleColumn() {
  return columnHelper.accessor('role', {
    size: ROLE_COLUMN_SIZE,
    enableSorting: false,
    header: () => <Text variant="label">Role</Text>,
    cell: ({ getValue }) => <RoleBadge role={getValue()} />,
  });
}

function statusColumn() {
  return columnHelper.accessor('status', {
    size: STATUS_COLUMN_SIZE,
    enableSorting: false,
    header: () => <Text variant="label">Status</Text>,
    cell: ({ getValue }) => <StatusBadge status={getValue()} />,
  });
}

function LastActive({ iso, now }: { iso: string | null, now: number }): React.JSX.Element {
  if (iso === null) {
    return <Text emphasis="muted">Never</Text>;
  }
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Text emphasis="subtle" />}>{formatRelative(iso, now)}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup><Tooltip.Content>{formatDateTime(iso)}</Tooltip.Content></Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function lastActiveColumn({ now }: ColumnContext) {
  return columnHelper.accessor('lastActiveAt', {
    id: 'lastActive',
    size: DATE_COLUMN_SIZE,
    header: ({ column }) => <DataTable.ColumnHeader column={column} title="Last active" />,
    cell: ({ getValue }) => <LastActive iso={getValue()} now={now} />,
  });
}

function createdColumn() {
  return columnHelper.accessor('createdAt', {
    id: 'created',
    size: DATE_COLUMN_SIZE,
    header: ({ column }) => <DataTable.ColumnHeader column={column} title="Created" />,
    cell: ({ getValue }) => <Text emphasis="subtle">{formatDay(getValue())}</Text>,
  });
}

function actionsColumn({ onCommand }: ColumnContext) {
  return columnHelper.display({
    id: 'actions',
    size: ACTIONS_COLUMN_SIZE,
    enableResizing: false,
    enableHiding: false,
    cell: ({ row }) => (
      <Flex justify="flex-end">
        <UserActionsMenu user={row.original} onCommand={onCommand} />
      </Flex>
    ),
  });
}

function buildColumns(context: ColumnContext) {
  return columnHelper.columns([
    selectColumn(),
    userColumn(context),
    roleColumn(),
    statusColumn(),
    lastActiveColumn(context),
    createdColumn(),
    actionsColumn(context),
  ]);
}

export type UsersColumns = ReturnType<typeof buildColumns>;

/** The columns of the users table. They are rebuilt only when what they read changes. */
export function useUsersColumns({ search, now, onCommand }: ColumnContext): UsersColumns {
  return React.useMemo(() => buildColumns({ search, now, onCommand }), [search, now, onCommand]);
}
