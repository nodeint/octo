import type { Route } from './+types/dashboard';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Dashboard' }];
}

export default function Dashboard(): React.ReactElement {
  return <></>;
}
