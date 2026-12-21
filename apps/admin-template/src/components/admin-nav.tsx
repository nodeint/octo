import { Sidebar } from '@workspace/ds/sidebar';
import { NavLink, useLocation } from 'react-router';

type NavItem = Readonly<{
  label: string
  icon: Sidebar.MenuIcon.Props['name']
  to: string
  /** Selected only on this exact path, not on the paths below it. */
  end?: boolean
  /** Other exact paths that also select it, such as the tabs of a page. */
  alsoOn?: readonly string[]
}>;

type NavGroup = Readonly<{ id: string, label: string, items: readonly NavItem[] }>;

const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: 'platform',
    label: 'Platform',
    items: [
      { label: 'Dashboard', icon: 'home', to: '/admin', end: true, alsoOn: ['/admin/operations'] },
      { label: 'Users', icon: 'users', to: '/admin/users' },
    ],
  },
  {
    id: 'business',
    label: 'Business',
    items: [
      { label: 'Organizations', icon: 'building', to: '/admin/organizations' },
      { label: 'Subscriptions', icon: 'refresh-cw', to: '/admin/billing' },
      { label: 'Invoices', icon: 'file-text', to: '/admin/invoices' },
      { label: 'Plans', icon: 'tag', to: '/admin/plans' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: [
      { label: 'Assistant', icon: 'sparkles', to: '/admin/assistant' },
    ],
  },
];

function isSelected(item: NavItem, pathname: string): boolean {
  if (item.alsoOn?.includes(pathname) === true) {
    return true;
  }
  return item.end === true ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);
}

function NavEntry({ item, pathname }: { item: NavItem, pathname: string }): React.JSX.Element {
  const isCurrent = isSelected(item, pathname);
  return (
    <Sidebar.MenuItem selected={isCurrent}>
      <Sidebar.Button>
        <Sidebar.MenuIcon name={item.icon} />
        <Sidebar.ButtonTrigger
          iconLabel={item.label}
          aria-current={isCurrent ? 'page' : undefined}
          render={<NavLink to={item.to} end={item.end === true} />}
        >
          <Sidebar.ButtonLabel>{item.label}</Sidebar.ButtonLabel>
        </Sidebar.ButtonTrigger>
      </Sidebar.Button>
    </Sidebar.MenuItem>
  );
}

function NavGroupSection({ group, pathname }: { group: NavGroup, pathname: string }): React.JSX.Element {
  const labelId = `admin-nav-${group.id}`;
  return (
    <Sidebar.Group aria-labelledby={labelId}>
      <Sidebar.GroupHeader>
        <Sidebar.GroupLabel id={labelId}>{group.label}</Sidebar.GroupLabel>
      </Sidebar.GroupHeader>
      <Sidebar.Menu aria-label={group.label}>
        {group.items.map((item) => <NavEntry key={item.to} item={item} pathname={pathname} />)}
      </Sidebar.Menu>
    </Sidebar.Group>
  );
}

/** The sidebar groups. The item whose path matches the current page is selected and marked `aria-current`. */
export function AdminNav(): React.JSX.Element {
  const { pathname } = useLocation();
  return (
    <>
      {NAV_GROUPS.map((group) => <NavGroupSection key={group.id} group={group} pathname={pathname} />)}
    </>
  );
}
