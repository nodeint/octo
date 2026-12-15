'use client';

import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Select } from '../select';
import { Separator as SeparatorBase } from '../separator';
import { Text } from '../text';
import { Toolbar } from '../toolbar';

/* eslint-disable no-magic-numbers -- the offered sizes are the data */
const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
/** Room for the digits of the last page plus the input's own padding. */
const PAGE_INPUT_EXTRA_CH = 3;
/* eslint-enable no-magic-numbers */

type PaginationState = {
  page: number
  setPage: (page: number) => void
  perPage: number
  totalCount: number
  /** At least 1, so an empty list still has a first page. */
  pageCount: number
  /** 1-based index of the first item on the page; 0 when there are no items. */
  firstItem: number
  /** 1-based index of the last item on the page; 0 when there are no items. */
  lastItem: number
};

const PaginationContext = React.createContext<PaginationState | null>(null);

function usePagination(part: string): PaginationState {
  const state = React.useContext(PaginationContext);
  if (state === null) {
    throw new Error(`[Pagination] ${part} must be rendered inside Pagination.Root`);
  }
  return state;
}

/**
 * The state holder and row layout of a pagination bar. Compose `Info`, `Separator`, `PageSize` and `Controls`
 * inside it; `Controls` sits at the end of the row. The parts wrap onto further rows when the row is too narrow.
 */
function Root({
  page,
  setPage,
  perPage,
  totalCount,
  children,
  align = 'center',
  gap = 'md',
  wrap = 'wrap',
  ...props
}: Root.Props): React.JSX.Element {
  const state = React.useMemo<PaginationState>(() => {
    const pageCount = Math.max(1, Math.ceil(totalCount / perPage));
    const firstItem = totalCount === 0 ? 0 : (page - 1) * perPage + 1;
    const lastItem = Math.min(page * perPage, totalCount);
    return { page, setPage, perPage, totalCount, pageCount, firstItem, lastItem };
  }, [page, setPage, perPage, totalCount]);

  return (
    <PaginationContext.Provider value={state}>
      <Flex data-pagination="root" align={align} gap={gap} wrap={wrap} {...props}>
        {children}
      </Flex>
    </PaginationContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Root.Props`
namespace Root {
  export type Props = Flex.Props & {
    /** The current page, starting at 1. */
    page: number
    /** Called with the page the user asks for, always within `1` and the last page. */
    setPage: (page: number) => void
    /** Items per page. */
    perPage: number
    /** Items across all pages. */
    totalCount: number
  };
}

/** The range on screen, such as `Showing 1-10 of 200`. */
function Info({ children, ...props }: Info.Props): React.JSX.Element {
  const { firstItem, lastItem, totalCount } = usePagination('Pagination.Info');
  return (
    <Text data-pagination="info" variant="body" emphasis="subtle" overflow="no-wrap" numeric {...props}>
      {children ?? `Showing ${firstItem}-${lastItem} of ${totalCount}`}
    </Text>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Info.Props`
namespace Info {
  export type Props = Text.Props;
}

/** A vertical line between two parts of the row. */
function Separator(props: Separator.Props): React.JSX.Element {
  return <SeparatorBase data-pagination="separator" orientation="vertical" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Separator.Props`
namespace Separator {
  export type Props = Omit<SeparatorBase.Props, 'orientation'>;
}

/** The choice of how many items one page holds. */
function PageSize({
  value,
  onChange,
  options = DEFAULT_PAGE_SIZE_OPTIONS,
  label = 'Per page:',
  ...props
}: PageSize.Props): React.JSX.Element {
  const items = options.map((size) => ({ label: String(size), value: size }));
  return (
    <Flex data-pagination="page-size" align="center" gap="sm" {...props}>
      <Text variant="body" emphasis="subtle" overflow="no-wrap">{label}</Text>
      <Select.Root
        items={items}
        value={value}
        onValueChange={(size) => {
          if (size !== null) {
            onChange(size);
          }
        }}
      >
        <Select.Trigger aria-label="Items per page">
          <Select.Value />
          <Select.Icon render={<Icon name="chevrons-up-down" />} />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Content>
                <Select.List>
                  {items.map((item) => (
                    <Select.Item key={item.value} value={item.value}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Content>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Flex>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.PageSize.Props`
namespace PageSize {
  export type Props = Omit<Flex.Props, 'children' | 'onChange'> & {
    /** The chosen page size. */
    value: number
    /** Called with the size the user picks. Reset the page here: the old page may no longer exist. */
    onChange: (size: number) => void
    /** The sizes offered. Defaults to 10, 20 and 50. */
    options?: readonly number[]
    /** The text before the select. */
    label?: React.ReactNode
  };
}

/** First, previous, current page, next and last, in one toolbar strip pushed to the end of the row. */
function Controls({ size, ...props }: Controls.Props): React.JSX.Element {
  const { page, setPage, pageCount } = usePagination('Pagination.Controls');
  const isFirstPage = page <= 1;
  const isLastPage = page >= pageCount;
  // The text being typed; null while the input shows the current page.
  const [draft, setDraft] = React.useState<string | null>(null);
  const commitDraft = (): void => {
    const requested = Number.parseInt(draft ?? '', 10);
    setDraft(null);
    if (!Number.isNaN(requested)) {
      setPage(Math.min(Math.max(requested, 1), pageCount));
    }
  };
  return (
    <>
      <Toolbar.Root data-pagination="controls" aria-label="Pagination" size={size} style={{ marginInlineStart: 'auto' }} {...props}>
        <Toolbar.Button aria-label="First page" disabled={isFirstPage} onClick={() => setPage(1)}>
          <Icon name="chevrons-left" />
        </Toolbar.Button>
        <Toolbar.Separator bleed />
        <Toolbar.Button aria-label="Previous page" disabled={isFirstPage} onClick={() => setPage(page - 1)}>
          <Icon name="chevron-left" />
        </Toolbar.Button>
        <Toolbar.Separator bleed />
        <Toolbar.Input
          inputMode="numeric"
          aria-label={`Page, of ${pageCount}`}
          value={draft ?? String(page)}
          style={{ width: `${String(pageCount).length + PAGE_INPUT_EXTRA_CH}ch`, textAlign: 'center' }}
          onChange={(event) => setDraft(event.target.value.replaceAll(/\D/g, ''))}
          onBlur={commitDraft}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              commitDraft();
            }
          }}
        />
        <Toolbar.Separator bleed />
        <Toolbar.Button aria-label="Next page" disabled={isLastPage} onClick={() => setPage(page + 1)}>
          <Icon name="chevron-right" />
        </Toolbar.Button>
        <Toolbar.Separator bleed />
        <Toolbar.Button aria-label="Last page" disabled={isLastPage} onClick={() => setPage(pageCount)}>
          <Icon name="chevrons-right" />
        </Toolbar.Button>
      </Toolbar.Root>
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Controls.Props`
namespace Controls {
  export type Props = OmitFromUnion<Toolbar.Root.Props, 'children'>;
}

export { Controls, Info, PageSize, Root, Separator };
