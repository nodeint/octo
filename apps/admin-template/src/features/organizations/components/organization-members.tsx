import { Card } from '@workspace/ds/card';
import { Table } from '@workspace/ds/table';

import { formatDay } from '../../users/model/user-time';
import type { Member, MemberRole } from '../model/organization';

const ROLE_LABELS: Readonly<Record<MemberRole, string>> = { owner: 'Owner', admin: 'Admin', member: 'Member' };

/** The people in an organization, read-only: members are not edited here (D5). */
export function OrganizationMembers({ members }: { members: readonly Member[] }): React.JSX.Element {
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Members</Card.Title>
          <Card.Description>{`${members.length} ${members.length === 1 ? 'person' : 'people'} in this organization.`}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Table.Container>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.Head>Name</Table.Head>
                <Table.Head>Email</Table.Head>
                <Table.Head>Role</Table.Head>
                <Table.Head>Joined</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {members.map((member) => (
                <Table.Row key={member.id} bordered="bottom">
                  <Table.Cell>{member.name}</Table.Cell>
                  <Table.Cell>{member.email}</Table.Cell>
                  <Table.Cell>{ROLE_LABELS[member.role]}</Table.Cell>
                  <Table.Cell>{formatDay(member.joinedAt)}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Table.Container>
      </Card.Content>
    </Card.Root>
  );
}
