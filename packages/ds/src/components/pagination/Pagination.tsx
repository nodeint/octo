'use client';

import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Overflow } from '../overflow';
import { Select } from '../select';
import { Separator as SeparatorBase } from '../separator';
import { Text } from '../text';
import { Toolbar } from '../toolbar';

/* eslint-disable no-magic-numbers -- the offered sizes are the data */
const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
/** The `Overflow.Item` value of `PageSize`, which a `Separator` follows out of the row. */
const PAGE_SIZE_VALUE = 'page-size';
/** `Per page` leaves the row first; the range shortens only after it has left. */
const PAGE_SIZE_PRIORITY = 0;
const INFO_PRIORITY = 1;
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
 * inside it; `Controls` sits at the end of the row.
 *
 * The row never wraps. While the parts do not fit, `PageSize` leaves it together with its `Separator`, then `Info`
 * shows its short form, then `Info` leaves; `Controls` stays. The row measures the full width of its host, so render
 * it in a host whose width does not depend on its content, as `Overflow.List` with `fill` requires.
 *
 * A child that is not one of the parts is not measured: wrap it in an `Overflow.Item`.
 */
function Root({
  page,
  setPage,
  perPage,
  totalCount,
  children,
  align = 'center',
  gap = 'md',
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
      <Overflow.Root>
        <Overflow.List fill render={<Flex data-pagination="root" align={align} gap={gap} {...props} wrap="nowrap" />}>
          {children}
        </Overflow.List>
      </Overflow.Root>
    </PaginationContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Root.Props`
namespace Root {
  export type Props = Omit<Flex.Props, 'wrap'> & {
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

/**
 * The range on screen, such as `Showing 1-10 of 200`, which shortens to `1-10 of 200` when the row is narrow and leaves
 * it when even that does not fit. Custom `children` have a short form only with `collapsed`.
 */
function Info({ children, collapsed, ref = null, ...props }: Info.Props): React.JSX.Element {
  const { firstItem, lastItem, totalCount } = usePagination('Pagination.Info');
  const range = `${firstItem}-${lastItem} of ${totalCount}`;
  return (
    <Overflow.Item
      value="info"
      priority={INFO_PRIORITY}
      collapse={['hide']}
      collapsed={collapsed ?? (children === undefined ? range : undefined)}
      // On the item, not on `render`: both forms render `render`, and only the item knows which one is shown.
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- `render` makes it a `Text`
      ref={ref as React.Ref<HTMLDivElement>}
      render={<Text data-pagination="info" variant="body" emphasis="subtle" overflow="no-wrap" numeric {...props} />}
    >
      {children ?? `Showing ${range}`}
    </Overflow.Item>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Info.Props`
namespace Info {
  export type Props = Text.Props & {
    /**
     * Shown in place of the range while the row is too narrow for it. Defaults to the range without `Showing` when
     * there are no `children`. Both forms are mounted: do not set an `id` on the part or inside either content.
     */
    collapsed?: React.ReactNode
  };
}

/** A vertical line between two parts of the row. It leaves the row with the part it `follows`. */
function Separator({ follows = PAGE_SIZE_VALUE, ...props }: Separator.Props): React.JSX.Element {
  // A row can have several separators, and item values are unique.
  const value = React.useId();
  return (
    <Overflow.Item
      value={value}
      follows={follows}
      render={<SeparatorBase data-pagination="separator" orientation="vertical" {...props} />}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Separator.Props`
namespace Separator {
  export type Props = Omit<SeparatorBase.Props, 'orientation'> & {
    /** The `Overflow.Item` value of the part the line leaves the row with. Defaults to `PageSize`. */
    follows?: string
  };
}

/**
 * The select of `PageSize`. It is a part of its own because it reads the state of the item around it: the listbox is
 * portaled, so the item turning inert does not close it.
 */
function PageSizeSelect({
  value,
  onChange,
  options,
}: Required<Pick<PageSize.Props, 'value' | 'onChange' | 'options'>>): React.JSX.Element {
  const { isShown, moveFocusOut } = Overflow.useItem();
  const [open, setOpen] = React.useState(false);
  const closedByCollapse = React.useRef(false);
  const popup = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    if (isShown || !open) return;
    closedByCollapse.current = true;
    setOpen(false);
  }, [isShown, open]);

  const items = options.map((size) => ({ label: String(size), value: size }));
  return (
    <Select.Root
      items={items}
      value={value}
      onValueChange={(size) => {
        if (size !== null) {
          onChange(size);
        }
      }}
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen || !closedByCollapse.current) return;
        closedByCollapse.current = false;
        // Base UI reports the close while focus is still on an option, and its own
        // focus return targets the trigger, which is inert by now.
        const focused = document.activeElement;
        if (focused instanceof HTMLElement && popup.current?.contains(focused)) {
          focused.blur();
        }
        moveFocusOut();
      }}
    >
      <Select.Trigger aria-label="Items per page">
        <Select.Value />
        <Select.Icon render={<Icon name="chevrons-up-down" />} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup ref={popup}>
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
  );
}

/** The choice of how many items one page holds. It is the first part to leave a row that is too narrow. */
function PageSize({
  value,
  onChange,
  options = DEFAULT_PAGE_SIZE_OPTIONS,
  label = 'Per page:',
  ...props
}: PageSize.Props): React.JSX.Element {
  return (
    <Overflow.Item
      value={PAGE_SIZE_VALUE}
      priority={PAGE_SIZE_PRIORITY}
      collapse={['hide']}
      render={<Flex data-pagination="page-size" align="center" gap="sm" {...props} />}
    >
      <Text variant="body" emphasis="subtle" overflow="no-wrap">{label}</Text>
      <PageSizeSelect value={value} onChange={onChange} options={options} />
    </Overflow.Item>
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
    <Overflow.Item
      value="controls"
      render={<Toolbar.Root data-pagination="controls" aria-label="Pagination" size={size} style={{ marginInlineStart: 'auto' }} {...props} />}
    >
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
    </Overflow.Item>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Pagination.Controls.Props`
namespace Controls {
  export type Props = OmitFromUnion<Toolbar.Root.Props, 'children'>;
}

export { Controls, Info, PageSize, Root, Separator };
