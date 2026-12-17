import { createColumnHelper } from '@tanstack/react-table';
import { Avatar } from '@workspace/ds/avatar';
import { DataTable, type DataTableFeatures } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import { SubscriptionStatusBadge } from '../../billing/components/subscription-status-badge';
import { formatDay } from '../../users/model/user-time';
import { Highlighted } from '../../users/shared/user-identity';
import type { Organization, OrganizationRow } from '../model/organization';
import { OrganizationActionsMenu } from './organization-actions-menu';
import { OrganizationStatusBadge } from './organization-status-badge';

const columnHelper = createColumnHelper<DataTableFeatures, OrganizationRow>();

const NAME_COLUMN_SIZE = 280;
const OWNER_COLUMN_SIZE = 240;
const PLAN_COLUMN_SIZE = 130;
const BADGE_COLUMN_SIZE = 130;
const MEMBERS_COLUMN_SIZE = 110;
const DATE_COLUMN_SIZE = 148;
const ACTIONS_COLUMN_SIZE = 56;
const INITIALS_LENGTH = 2;

type ColumnContext = Readonly<{
  search: string
  isBusy: boolean
  onEdit: (organization: Organization) => void
  onSetSuspended: (organization: Organization, isSuspended: boolean) => void
}>;

function toInitials(name: string): string {
  return name.split(/\s+/u).map((part) => part.charAt(0)).join('').slice(0, INITIALS_LENGTH).toUpperCase();
}

function nameColumn({ search }: ColumnContext) {
  return columnHelper.accessor('name', {
    id: 'name',
    size: NAME_COLUMN_SIZE,
    enableHiding: false,
    header: ({ column }) => <DataTable.ColumnHeader column={column} title="Organization" />,
    cell: ({ row }) => (
      <Flex gap="md" align="center">
        <Avatar.Root>
          <Avatar.Fallback tone={row.original.color}>{toInitials(row.original.name)}</Avatar.Fallback>
        </Avatar.Root>
        <Flex direction="column">
          <Text><Highlighted text={row.original.name} query={search} /></Text>
          <Text variant="body-sm" emphasis="subtle"><Highlighted text={row.original.slug} query={search} /></Text>
        </Flex>
      </Flex>
    ),
  });
}

function buildColumns(context: ColumnContext) {
  return columnHelper.columns([
    nameColumn(context),
    columnHelper.accessor('ownerEmail', {
      size: OWNER_COLUMN_SIZE,
      enableSorting: false,
      header: () => <Text variant="label">Owner</Text>,
      cell: ({ getValue }) => <Text emphasis="subtle"><Highlighted text={getValue()} query={context.search} /></Text>,
    }),
    columnHelper.accessor('planName', {
      size: PLAN_COLUMN_SIZE,
      enableSorting: false,
      header: () => <Text variant="label">Plan</Text>,
      cell: ({ getValue }) => <Text>{getValue()}</Text>,
    }),
    columnHelper.accessor('subscriptionStatus', {
      size: BADGE_COLUMN_SIZE,
      enableSorting: false,
      header: () => <Text variant="label">Subscription</Text>,
      cell: ({ getValue }) => <SubscriptionStatusBadge status={getValue()} />,
    }),
    columnHelper.accessor('memberCount', {
      size: MEMBERS_COLUMN_SIZE,
      enableSorting: false,
      header: () => <Text variant="label">Members</Text>,
      cell: ({ getValue }) => <Text numeric>{getValue()}</Text>,
    }),
    columnHelper.accessor('status', {
      size: BADGE_COLUMN_SIZE,
      enableSorting: false,
      header: () => <Text variant="label">Status</Text>,
      cell: ({ getValue }) => <OrganizationStatusBadge status={getValue()} />,
    }),
    columnHelper.accessor('createdAt', {
      id: 'created',
      size: DATE_COLUMN_SIZE,
      header: ({ column }) => <DataTable.ColumnHeader column={column} title="Created" />,
      cell: ({ getValue }) => <Text emphasis="subtle">{formatDay(getValue())}</Text>,
    }),
    columnHelper.display({
      id: 'actions',
      size: ACTIONS_COLUMN_SIZE,
      enableResizing: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Flex justify="flex-end">
          <OrganizationActionsMenu
            organization={row.original}
            isBusy={context.isBusy}
            onEdit={context.onEdit}
            onSetSuspended={context.onSetSuspended}
          />
        </Flex>
      ),
    }),
  ]);
}

export type OrganizationsColumns = ReturnType<typeof buildColumns>;

/** The columns of the organizations table. They are rebuilt only when what they read changes. */
export function useOrganizationsColumns(context: ColumnContext): OrganizationsColumns {
  const { search, isBusy, onEdit, onSetSuspended } = context;
  return React.useMemo(
    () => buildColumns({ search, isBusy, onEdit, onSetSuspended }),
    [search, isBusy, onEdit, onSetSuspended],
  );
}
