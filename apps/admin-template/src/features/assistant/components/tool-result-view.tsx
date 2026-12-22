import { Card } from '@workspace/ds/card';
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Table } from '@workspace/ds/table';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { Link } from 'react-router';
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis } from 'recharts';

import { formatMoney } from '../../plans/model/plan-money';
import type { ResultLink, TableCell, TableColumn, ToolResult } from '../model/tool-result';

type ResultOf<Type extends ToolResult['type']> = Extract<ToolResult, { type: Type }>;

function ShowAll({ link, shown, total }: { link: ResultLink, shown: number, total: number }): React.JSX.Element {
  return (
    <Flex align="center" justify="space-between" gap="sm" wrap="wrap">
      <Text variant="body-sm" emphasis="muted">
        {shown < total ? `Showing ${shown} of ${total}.` : `${total} in all.`}
      </Text>
      <LinkButton render={<Link to={link.to} />}>{link.label}</LinkButton>
    </Flex>
  );
}

function Figures({ result }: { result: ResultOf<'figures'> }): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, sm: Grid.COLUMN_COUNTS.three }} gap="sm">
      {result.figures.map((figure) => (
        <Card.Root key={figure.label} size="sm">
          <Card.Content>
            <Stack gap="xs">
              <Text variant="caption" emphasis="muted">{figure.label}</Text>
              <Text variant="title-md" numeric>{figure.value}</Text>
              <LinkButton render={<Link to={figure.to} />}>Open</LinkButton>
            </Stack>
          </Card.Content>
        </Card.Root>
      ))}
    </Grid>
  );
}

function Records({ result }: { result: ResultOf<'records'> }): React.JSX.Element {
  return (
    <Stack gap="sm">
      <Text variant="label">{result.title}</Text>
      {result.records.length === 0
        ? <Text variant="body-sm" emphasis="muted">Nothing to show.</Text>
        : (
            <Stack gap="xs" render={<ul />}>
              {result.records.map((record) => (
                <Stack key={record.id} gap="xxs" render={<li />}>
                  <LinkButton tone="base" render={<Link to={record.to} />}>{record.title}</LinkButton>
                  <Text variant="body-sm" emphasis="muted">{record.detail}</Text>
                </Stack>
              ))}
            </Stack>
          )}
      <LinkButton render={<Link to={result.link.to} />}>{result.link.label}</LinkButton>
    </Stack>
  );
}

function Cell({ cell }: { cell: TableCell }): React.JSX.Element {
  return cell.to === undefined
    ? <>{cell.text}</>
    : <LinkButton tone="base" render={<Link to={cell.to} />}>{cell.text}</LinkButton>;
}

function alignOf(column: TableColumn): 'end' | 'start' {
  return column.align ?? 'start';
}

function toRowKey(row: readonly TableCell[]): string {
  return row.map((cell) => cell.text).join('|');
}

function DataRow({ row, columns }: { row: readonly TableCell[], columns: readonly TableColumn[] }): React.JSX.Element {
  return (
    <Table.Row>
      {columns.map((column, index) => {
        const cell = row.at(index);
        return (
          <Table.Cell key={column.label} textAlign={alignOf(column)}>
            {cell === undefined ? null : <Cell cell={cell} />}
          </Table.Cell>
        );
      })}
    </Table.Row>
  );
}

function DataTable({ result }: { result: ResultOf<'table'> }): React.JSX.Element {
  return (
    <Stack gap="sm">
      <Text variant="label">{result.title}</Text>
      {result.rows.length === 0
        ? <Text variant="body-sm" emphasis="muted">Nothing matches.</Text>
        : (
            <Table.Container>
              <Table.Root>
                <Table.Header>
                  <Table.Row>
                    {result.columns.map((column) => (
                      <Table.Head key={column.label} textAlign={alignOf(column)}>{column.label}</Table.Head>
                    ))}
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {result.rows.map((row) => (
                    <DataRow key={toRowKey(row)} row={row} columns={result.columns} />
                  ))}
                </Table.Body>
              </Table.Root>
            </Table.Container>
          )}
      <ShowAll link={result.link} shown={result.rows.length} total={result.total} />
    </Stack>
  );
}

const CENTS_PER_DOLLAR = 100;

function toBars(result: ResultOf<'chart'>): readonly Readonly<{ plan: string, value: number }>[] {
  return result.points.map((point) => ({ plan: point.label, value: point.value / CENTS_PER_DOLLAR }));
}

const CHART_CONFIG: ChartConfig = { value: { label: 'MRR', color: 'var(--chart-1)' } };

function MrrChart({ result }: { result: ResultOf<'chart'> }): React.JSX.Element {
  const rows = React.useMemo(() => toBars(result), [result]);
  return (
    <Stack gap="sm">
      <Text variant="label">{result.title}</Text>
      <Chart.Root config={CHART_CONFIG} height="sm" role="group" aria-label={result.title}>
        <BarChart data={rows}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="plan" tickLine={false} axisLine={false} />
          <Tooltip isAnimationActive={false} content={<Chart.TooltipContent hideLabel={false} />} />
          <Bar dataKey="value" fill="var(--color-value)" radius={4} isAnimationActive={false} />
        </BarChart>
      </Chart.Root>
      <Flex align="center" justify="space-between" gap="sm" wrap="wrap">
        <Text variant="body-sm" emphasis="muted" numeric>{`Total ${formatMoney(result.total)} a month.`}</Text>
        <LinkButton render={<Link to={result.link.to} />}>{result.link.label}</LinkButton>
      </Flex>
    </Stack>
  );
}

/** What a lookup found, drawn by its type. Every shape links to the admin page with the same numbers. */
export function ToolResultView({ result }: { result: ToolResult }): React.JSX.Element {
  switch (result.type) {
    case 'figures':
      return <Figures result={result} />;
    case 'records':
      return <Records result={result} />;
    case 'table':
      return <DataTable result={result} />;
    case 'chart':
      return <MrrChart result={result} />;
    default: {
      const unreachable: never = result;
      throw new Error(`Unknown result ${JSON.stringify(unreachable)}.`);
    }
  }
}
