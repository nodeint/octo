import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { DataTable } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Tabs } from '@workspace/ds/tabs';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

import { ROLE_LABELS, STATUS_LABELS, USER_ROLES, USER_STATUSES, type UserRole, type UserStatus } from '../../model/user';
import { hasActiveFilters, type UserCounts, type UserQuery } from '../../model/user-query';
import { OptionSelect, type SelectOption } from '../../shared/option-select';
import { STATUS_TONES } from '../../shared/user-status';
import { COLUMN_LABELS } from '../list/users-columns';
import { UsersSearch } from './users-search';

export type UsersView = 'table' | 'cards';

type RoleFilter = UserRole | 'all';
type StatusTab = UserStatus | 'all';

const ROLE_FILTER_OPTIONS: readonly SelectOption<RoleFilter>[] = [
  { label: 'All roles', value: 'all' },
  ...USER_ROLES.map((role) => ({ label: ROLE_LABELS[role], value: role })),
];

function isStatusTab(value: unknown): value is StatusTab {
  return value === 'all' || USER_STATUSES.some((status) => status === value);
}

function isUsersView(value: unknown): value is UsersView {
  return value === 'table' || value === 'cards';
}

function toStatusTab(status: UserStatus | null): StatusTab {
  if (status === null) {
    return 'all';
  }
  return status;
}

type StatusTabsProps = {
  status: UserStatus | null
  counts: UserCounts
  onChange: (status: UserStatus | null) => void
};

function StatusTabs({ status, counts, onChange }: StatusTabsProps): React.JSX.Element {
  const selected = toStatusTab(status);
  return (
    <Tabs.Root
      value={selected}
      onValueChange={(value) => {
        if (isStatusTab(value)) {
          onChange(value === 'all' ? null : value);
        }
      }}
    >
      <Tabs.List>
        <Tabs.Indicator />
        <Tabs.Tab value="all">All <Badge tone={STATUS_TONES.all} emphasis="solid-subtle">{counts.all}</Badge></Tabs.Tab>
        {USER_STATUSES.map((value) => (
          <Tabs.Tab key={value} value={value}>
            {STATUS_LABELS[value]} <Badge tone={STATUS_TONES[value]} emphasis="solid-subtle" size="xs">{counts[value]}</Badge>
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}

function ViewSwitch({ view, onChange }: { view: UsersView, onChange: (view: UsersView) => void }): React.JSX.Element {
  return (
    <ToggleGroup
      aria-label="View"
      value={[view]}
      onValueChange={(next) => {
        const [value] = next;
        if (isUsersView(value)) {
          onChange(value);
        }
      }}
    >
      <Toggle value="table" shape="icon" aria-label="Table view"><Icon name="list" /></Toggle>
      <Toggle value="cards" shape="icon" aria-label="Card view"><Icon name="grid" /></Toggle>
    </ToggleGroup>
  );
}

type UsersToolbarProps = {
  query: UserQuery
  counts: UserCounts
  view: UsersView
  onViewChange: (view: UsersView) => void
  onSearchChange: (search: string) => void
  onRoleChange: (role: UserRole | null) => void
  onStatusChange: (status: UserStatus | null) => void
  onClear: () => void
};

/**
 * Status tabs; then the search box, role filter, clear button, view switch and column options.
 * Needs a surrounding `DataTable.Root`.
 */
export function UsersToolbar(props: UsersToolbarProps): React.JSX.Element {
  const { query, counts, view, onViewChange, onSearchChange, onRoleChange, onStatusChange, onClear } = props;
  return (
    <Flex direction="column" gap="md">
      <StatusTabs status={query.status} counts={counts} onChange={onStatusChange} />
      <Flex gap="sm" align="center" justify="space-between" wrap="wrap">
        <Flex gap="sm" align="center" wrap="wrap">
          <UsersSearch value={query.search} onChange={onSearchChange} />
          <OptionSelect
            options={ROLE_FILTER_OPTIONS}
            value={query.role ?? 'all'}
            aria-label="Filter by role"
            width="sm"
            onValueChange={(role) => onRoleChange(role === 'all' ? null : role)}
          />
          {hasActiveFilters(query)
            ? <Button variant="ghost" onClick={onClear}><Icon name="x" /> Clear</Button>
            : null}
        </Flex>
        <Flex gap="sm" align="center">
          {view === 'table' ? <DataTable.ViewOptions labels={COLUMN_LABELS} /> : null}
          <ViewSwitch view={view} onChange={onViewChange} />
        </Flex>
      </Flex>
    </Flex>
  );
}
