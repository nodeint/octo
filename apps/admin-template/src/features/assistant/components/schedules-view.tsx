import { Badge } from '@workspace/ds/badge';
import { Banner } from '@workspace/ds/banner';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Table } from '@workspace/ds/table';

import { type Schedule,SCHEDULE_STATUS_LABELS } from '../model/schedules';
import { PageHeader } from './page-header';

/** Schedules are counted in UTC, so the next run is shown in UTC too, whatever the viewer's time zone. */
const nextRunFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });

type SchedulesViewProps = Readonly<{ schedules: readonly Schedule[] }>;

/** Sample recurring tasks. They are a list to read: nothing starts, pauses or runs them. */
export function SchedulesView({ schedules }: SchedulesViewProps): React.JSX.Element {
  return (
    <Stack gap="xl">
      <PageHeader title="Schedules" description="Recurring tasks the assistant could run on its own." />
      <Banner.Root>
        <Banner.Icon><Icon name="info" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>These schedules are samples</Banner.Title>
          <Banner.Description>They show how recurring tasks could look. None of them runs.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
      <Table.Container>
        <Table.Root>
          <Table.Caption>Sample schedules</Table.Caption>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>Script</Table.Head>
              <Table.Head>Frequency</Table.Head>
              <Table.Head>Next run</Table.Head>
              <Table.Head>Status</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {schedules.map((schedule) => (
              <Table.Row key={schedule.id}>
                <Table.Cell>{schedule.name}</Table.Cell>
                <Table.Cell>{schedule.script}</Table.Cell>
                <Table.Cell>{schedule.frequency}</Table.Cell>
                <Table.Cell>{nextRunFormat.format(new Date(schedule.nextRunAt))} UTC</Table.Cell>
                <Table.Cell>
                  <Badge tone={schedule.status === 'active' ? 'success' : 'base'} emphasis="solid-subtle">
                    {SCHEDULE_STATUS_LABELS[schedule.status]}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.Container>
    </Stack>
  );
}
