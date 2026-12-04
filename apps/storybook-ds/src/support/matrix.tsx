import { Box } from '@workspace/ds/box';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

/**
 * A labelled grid: the first row holds column headings and the first cell of each row its heading.
 * `parts` splits a long list of rows into that many grids side by side, so the story stays inside the screenshot.
 */
export function Matrix<Row extends string, Column extends string>({ columns, rows, parts = 1, children }: {
  columns: readonly Column[];
  rows: readonly Row[];
  parts?: number;
  children: (row: Row, column: Column) => React.ReactNode;
}): React.JSX.Element {
  const size = Math.ceil(rows.length / parts);
  const groups = Array.from({ length: parts }, (_, index) => rows.slice(index * size, (index + 1) * size));
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      {groups.map((group) => (
        <MatrixGrid key={group.join()} columns={columns} rows={group}>{children}</MatrixGrid>
      ))}
    </div>
  );
}

function MatrixGrid<Row extends string, Column extends string>({ columns, rows, children }: {
  columns: readonly Column[];
  rows: readonly Row[];
  children: (row: Row, column: Column) => React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `max-content repeat(${columns.length}, max-content)`,
        columnGap: '1.5rem',
        rowGap: '1rem',
        alignItems: 'center',
        justifyItems: 'start',
      }}
    >
      <span aria-hidden="true" />
      {columns.map((column) => <Text key={column} variant="caption">{column}</Text>)}
      {rows.map((row) => (
        <MatrixRow key={row} row={row} columns={columns}>{children}</MatrixRow>
      ))}
    </div>
  );
}

/** One example with its caption underneath. */
export function Captioned({ caption, children }: {
  caption: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      {children}
      <Text variant="caption">{caption}</Text>
    </div>
  );
}

function MatrixRow<Row extends string, Column extends string>({ row, columns, children }: {
  row: Row;
  columns: readonly Column[];
  children: (row: Row, column: Column) => React.ReactNode;
}): React.JSX.Element {
  const cells = columns.map((column) => <React.Fragment key={column}>{children(row, column)}</React.Fragment>);
  return (
    <>
      <Text variant="caption">{row}</Text>
      {cells}
    </>
  );
}

/**
 * One example in a dashed frame with its caption above. Use it for content that is itself made of text, such as a
 * form field, where `Captioned` would put the caption below and make it read as part of the content.
 */
export function Framed({ caption, children }: {
  caption: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <Stack gap="sm">
      <Text variant="caption">{caption}</Text>
      <Box bordered borderType="dashed" radius="md" p="lg">{children}</Box>
    </Stack>
  );
}
