import { Button } from '@workspace/ds/button';
import { DataTable } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

import { ROLE_LABELS, STATUS_LABELS, USER_ROLES, USER_STATUSES, type UserRole, type UserStatus } from '../../model/user';
import { hasActiveFilters, type UserQuery } from '../../model/user-query';
import { OptionSelect, type SelectOption } from '../../shared/option-select';
import { COLUMN_LABELS } from '../list/users-columns';
import { UsersSearch } from './users-search';

export type UsersView = 'table' | 'cards';

type RoleFilter = UserRole | 'all';
type StatusFilter = UserStatus | 'all';

const STATUS_FILTER_OPTIONS: readonly SelectOption<StatusFilter>[] = [
  { label: 'All statuses', value: 'all' },
  ...USER_STATUSES.map((status) => ({ label: STATUS_LABELS[status], value: status })),
];

const ROLE_FILTER_OPTIONS: readonly SelectOption<RoleFilter>[] = [
  { label: 'All roles', value: 'all' },
  ...USER_ROLES.map((role) => ({ label: ROLE_LABELS[role], value: role })),
];

function isUsersView(value: unknown): value is UsersView {
  return value === 'table' || value === 'cards';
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
  view: UsersView
  /** Whether the view is forced, as on a narrow viewport, so the switch and column options are hidden. */
  isViewFixed: boolean
  onViewChange: (view: UsersView) => void
  onSearchChange: (search: string) => void
  onRoleChange: (role: UserRole | null) => void
  onStatusChange: (status: UserStatus | null) => void
  onClear: () => void
};

/**
 * The search box, role and status filters, clear button, view switch and column options.
 * Needs a surrounding `DataTable.Root`.
 */
export function UsersToolbar(props: UsersToolbarProps): React.JSX.Element {
  const { query, view, isViewFixed, onViewChange, onSearchChange, onRoleChange, onStatusChange, onClear } = props;
  return (
    <Flex direction="column">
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
          <OptionSelect
            options={STATUS_FILTER_OPTIONS}
            value={query.status ?? 'all'}
            aria-label="Filter by status"
            width="sm"
            onValueChange={(status) => onStatusChange(status === 'all' ? null : status)}
          />
          {hasActiveFilters(query)
            ? <Button variant="ghost" onClick={onClear}><Icon name="x" /> Clear</Button>
            : null}
        </Flex>
        {isViewFixed ? null : (
          <Flex gap="sm" align="center">
            {view === 'table' ? <DataTable.ViewOptions labels={COLUMN_LABELS} /> : null}
            <ViewSwitch view={view} onChange={onViewChange} />
          </Flex>
        )}
      </Flex>
    </Flex>
  );
}
