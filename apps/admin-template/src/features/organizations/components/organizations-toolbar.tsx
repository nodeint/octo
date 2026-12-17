import { Button } from '@workspace/ds/button';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';

import { SearchBox } from '../../../components/search-box';
import { OptionSelect, type SelectOption } from '../../users/shared/option-select';
import { ORGANIZATION_STATUS_LABELS, ORGANIZATION_STATUSES, type OrganizationStatus } from '../model/organization';
import type { OrganizationQuery } from '../model/organization-query';

type StatusFilter = OrganizationStatus | 'all';

const STATUS_FILTER_OPTIONS: readonly SelectOption<StatusFilter>[] = [
  { label: 'All statuses', value: 'all' },
  ...ORGANIZATION_STATUSES.map((status) => ({ label: ORGANIZATION_STATUS_LABELS[status], value: status })),
];

type OrganizationsToolbarProps = Readonly<{
  query: OrganizationQuery
  hasFilters: boolean
  onSearchChange: (search: string) => void
  onStatusChange: (status: OrganizationStatus | null) => void
  onClear: () => void
}>;

/** The search box, the status filter and, once a filter is set, a button that clears them. */
export function OrganizationsToolbar(props: OrganizationsToolbarProps): React.JSX.Element {
  const { query, hasFilters, onSearchChange, onStatusChange, onClear } = props;
  return (
    <Flex gap="sm" align="center" wrap="wrap">
      <SearchBox
        value={query.search}
        onChange={onSearchChange}
        placeholder="Search name, slug or owner"
        label="Search organizations"
      />
      <OptionSelect
        options={STATUS_FILTER_OPTIONS}
        value={query.status ?? 'all'}
        aria-label="Filter by status"
        width="sm"
        onValueChange={(status) => onStatusChange(status === 'all' ? null : status)}
      />
      {hasFilters ? <Button variant="outline" onClick={onClear}><Icon name="x" /> Clear</Button> : null}
    </Flex>
  );
}
