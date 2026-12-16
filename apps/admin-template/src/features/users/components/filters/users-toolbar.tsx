import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { DataTable } from '@workspace/ds/data-table';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Overflow } from '@workspace/ds/overflow';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

import { ROLE_LABELS, STATUS_LABELS, USER_ROLES, USER_STATUSES, type UserRole, type UserStatus } from '../../model/user';
import { hasActiveFilters, type UserQuery } from '../../model/user-query';
import { OptionSelect, type SelectOption } from '../../shared/option-select';
import { COLUMN_LABELS } from '../list/users-columns';
import { UsersFilterSubmenu } from './users-filter-submenu';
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

type UsersFiltersProps = Pick<UsersToolbarProps, 'query' | 'onRoleChange' | 'onStatusChange' | 'onClear'>;

/** The role and status filters, which fold into a menu when they do not fit, and a clear button that never folds. */
function UsersFilters({ query, onRoleChange, onStatusChange, onClear }: UsersFiltersProps): React.JSX.Element {
  const role = query.role ?? 'all';
  const status = query.status ?? 'all';
  const changeRole = (next: RoleFilter): void => onRoleChange(next === 'all' ? null : next);
  const changeStatus = (next: StatusFilter): void => onStatusChange(next === 'all' ? null : next);
  return (
    <>
      <Overflow.Root>
      <Overflow.List render={<Flex gap="sm" align="center" />}>
        <Overflow.Item value="role" collapse={['menu']} render={<Box />}>
          <OptionSelect options={ROLE_FILTER_OPTIONS} value={role} aria-label="Filter by role" width="sm" onValueChange={changeRole} />
        </Overflow.Item>
        <Overflow.Item value="status" collapse={['menu']} render={<Box />}>
          <OptionSelect options={STATUS_FILTER_OPTIONS} value={status} aria-label="Filter by status" width="sm" onValueChange={changeStatus} />
        </Overflow.Item>
        <Overflow.Menu>
          <DropdownMenu.Root>
            <Overflow.Trigger render={<DropdownMenu.Trigger render={<Button variant="outline" shape="icon" aria-label="Filters" />} />}>
              <Icon name="list-filter" />
            </Overflow.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Positioner align="end">
                <DropdownMenu.Popup>
                  <DropdownMenu.Content width="md">
                    <UsersFilterSubmenu item="role" label="Role" options={ROLE_FILTER_OPTIONS} value={role} onValueChange={changeRole} />
                    <UsersFilterSubmenu item="status" label="Status" options={STATUS_FILTER_OPTIONS} value={status} onValueChange={changeStatus} />
                  </DropdownMenu.Content>
                </DropdownMenu.Popup>
              </DropdownMenu.Positioner>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </Overflow.Menu>
      </Overflow.List>
    </Overflow.Root>
      {hasActiveFilters(query)
        ? <Button variant="outline" onClick={onClear}><Icon name="x" /> Clear</Button>
        : null}
    </>
  );
}

/**
 * The search box, role and status filters, clear button, view switch and column options.
 * Needs a surrounding `DataTable.Root`.
 */
export function UsersToolbar(props: UsersToolbarProps): React.JSX.Element {
  const { query, view, isViewFixed, onViewChange, onSearchChange, onRoleChange, onStatusChange, onClear } = props;
  return (
    <Flex direction="column">
      <Flex gap="sm" align="center" justify="space-between" wrap="wrap">
        {/* `minWidth` lets the group get narrower than its filters; without it they never fold. */}
        <Flex gap="sm" align="center" grow={1} minWidth="xs">
          <Flex direction="column" grow={1} basis={0} minWidth="xs" maxWidth="md">
            <UsersSearch value={query.search} onChange={onSearchChange} />
          </Flex>
          <UsersFilters query={query} onRoleChange={onRoleChange} onStatusChange={onStatusChange} onClear={onClear} />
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
