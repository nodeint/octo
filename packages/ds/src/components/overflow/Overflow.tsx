import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { CollapseTarget, ItemStates } from '../../lib/overflow';
import { isDevelopment, NO_STATES, OverflowEngine } from './OverflowEngine';

const COLLAPSE_MENU = 'menu';
const COLLAPSE_HIDE = 'hide';
/** What a form takes while it is not the one shown: out of the flow, out of reach, out of the accessibility tree. */
const INACTIVE_PROPS = { 'data-collapsed': '', 'inert': true, 'aria-hidden': true, 'disabled': true };

/** What the parts register with. It never changes, so a part can depend on it in an effect. */
const EngineContext = React.createContext<OverflowEngine | null>(null);
const HiddenContext = React.createContext<ItemStates>(NO_STATES);
/** The `value` of the surrounding `Item`, for `useItem`. */
const ItemContext = React.createContext<string | null>(null);

function useEngine(part: string): OverflowEngine {
  const engine = React.use(EngineContext);
  if (engine === null) throw new Error(`[Overflow] Overflow.${part} must be inside Overflow.Root`);
  return engine;
}

/** How the `collapse` prop reads: `'menu'` wins over `'hide'`, and neither means the item stays. */
function collapseTarget(collapse: readonly CollapseTarget[] | undefined): CollapseTarget | null {
  if (collapse?.includes(COLLAPSE_MENU)) return COLLAPSE_MENU;
  return collapse?.includes(COLLAPSE_HIDE) ? COLLAPSE_HIDE : null;
}

/**
 * Holds which items are compact, in the menu or hidden. It owns no element: `List`, `Item`, `Menu` and `Trigger`
 * register theirs. It measures after every commit and when the list, an item or the trigger changes size, and
 * collapses the items that do not fit, last first. When the focused item leaves the row, focus moves to the menu
 * trigger, else to the next or the previous focusable shown item, else to the list.
 */
function Root({ children }: Root.Props): React.JSX.Element {
  const [states, setStates] = React.useState<ItemStates>(NO_STATES);
  const [engine] = React.useState(() => new OverflowEngine());

  React.useLayoutEffect(() => engine.connect(setStates), [engine]);
  // After every commit: plan again before paint, and move focus once the plan holds.
  React.useLayoutEffect(() => { engine.afterCommit(); });

  return (
    <EngineContext value={engine}>
      <HiddenContext value={states}>{children}</HiddenContext>
    </EngineContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.Root.Props`
namespace Root {
  export type Props = Readonly<{ children: React.ReactNode }>;
}

/**
 * The measured row that holds the `Item` parts, then the `Menu`. It takes the width of all its items, shrinks to
 * its container, and hides the items that no longer fit.
 *
 * Layout contract: render it as one non-wrapping horizontal row, such as `<Stack orientation="horizontal" gap="0" />`,
 * with no padding or border. The only element `Menu` adds to the row is the `Trigger`. Anything else in the row that is
 * not an `Item` or the `Menu` is not measured; wrap a separator in an `Item` without `collapse`. Margins on an item
 * are not measured; space items with the row's `gap`. In a wrapping parent, the list moves to its own line before it
 * shrinks.
 *
 * With `fill`, the list takes the full inline size of its host instead of the width of what is shown, so an item with
 * an auto margin can sit at the end of the row. Only use `fill` in a host whose inline size does not depend on its
 * content: a block box in normal flow, a stretched flex-column or grid item, or a box with a definite width. In a
 * shrink-to-fit host (`inline-block`, a float, `width: max-content`, a flex-row item sized by its content) the list
 * would size from the items it shows and could flip between states. Keep the default there.
 */
function List({ fill = false, render, ref = null, ...props }: List.Props): React.JSX.Element {
  const engine = useEngine('List');
  const elementRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    const element = elementRef.current;
    if (element === null) return undefined;
    return engine.registerList(element, fill);
  }, [engine, fill]);

  return useRender({
    defaultTagName: 'div',
    render,
    ref: [ref, elementRef],
    props: { 'data-overflow': 'list', 'data-overflow-fill': fill ? '' : undefined, ...props },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.List.Props`
namespace List {
  export type Props = useRender.ComponentProps<'div'> & {
    /** Takes the full inline size of the host, whose size must not depend on its content. Default `false`. */
    fill?: boolean
  };
}

/** Development only: the combinations of `Item` props that do not do what they say. */
function useItemWarnings(engine: OverflowEngine, { value, collapse, hasDuplicatedId }: ItemWarningInput): void {
  const hasIgnoredHide = collapse?.includes(COLLAPSE_MENU) === true && collapse.includes(COLLAPSE_HIDE);

  React.useEffect(() => {
    if (hasIgnoredHide) engine.warnOnce(`Overflow.Item "${value}" has collapse 'menu' and 'hide'. 'hide' is ignored.`);
    if (hasDuplicatedId) engine.warnOnce(`Overflow.Item "${value}" has an id and collapsed. Both forms render the id.`);
  }, [engine, value, hasIgnoredHide, hasDuplicatedId]);
}

type ItemWarningInput = Readonly<{
  value: string
  collapse: readonly CollapseTarget[] | undefined
  hasDuplicatedId: boolean
}>

/**
 * One action of the row. `render` is the element it shows in the row, for example `<Toolbar.Button />`; it must accept
 * `ref` and spread its props. `priority` keeps an item longer: the lowest priority collapses first, equal ones last
 * first, and an item takes all its steps before the next item starts.
 *
 * While the item does not fit, its steps are, in order: show `collapsed` instead of `children`, then leave the row as
 * `collapse` says. An item with neither stays and may overflow. A form that is not shown is out of the layout, inert,
 * and not in the accessibility tree; `ref` goes to the form that is shown.
 */
function Item({
  value, priority = 0, collapse, collapsed, follows, render, ref = null, ...props
}: Item.Props): React.JSX.Element {
  const engine = useEngine('Item');
  const state = React.use(HiddenContext).get(value);
  const id = React.useId();
  const elementRef = React.useRef<HTMLDivElement | null>(null);
  const compactRef = React.useRef<HTMLDivElement | null>(null);
  const target = collapseTarget(collapse);
  const hasCompact = collapsed !== undefined && collapsed !== null;
  const isCompact = state === 'compact';

  React.useLayoutEffect(
    () => engine.registerItem(id, {
      value,
      priority,
      collapse: target,
      follows: follows ?? null,
      elementRef,
      compactRef: hasCompact ? compactRef : null,
    }),
    [engine, id, value, priority, target, follows, hasCompact],
  );
  useItemWarnings(engine, { value, collapse, hasDuplicatedId: hasCompact && props.id !== undefined });

  const full = useRender({
    render,
    ref: isCompact ? [elementRef] : [ref, elementRef],
    props: {
      'data-overflow': 'item',
      'data-overflow-form': hasCompact ? 'full' : undefined,
      ...props,
      ...(state === undefined ? undefined : INACTIVE_PROPS),
    },
  });
  const compact = useRender({
    enabled: hasCompact,
    render,
    ref: isCompact ? [ref, compactRef] : [compactRef],
    props: {
      'data-overflow': 'item',
      'data-overflow-form': 'compact',
      ...props,
      'children': collapsed,
      ...(isCompact ? undefined : INACTIVE_PROPS),
    },
  });

  return (
    <ItemContext value={value}>
      {full}
      {compact}
    </ItemContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.Item.Props`
namespace Item {
  export type Props = Omit<useRender.ComponentProps<'div'>, 'render'> & {
    /** Pairs the item with its `MenuItem`. Unique among the items. */
    value: string
    /** The element the item shows in the row. */
    render: NonNullable<useRender.ComponentProps<'div'>['render']>
    /** Collapses last when low-priority items have. Default `0`. */
    priority?: number
    /**
     * Alternative content, shown in the row in place of `children` while the full content does not fit.
     *
     * `render` is mounted twice, once with each content, so that both widths can be measured. Props go to both
     * elements: do not give the item an `id`, and do not set ids inside either content. The two forms do not share
     * state and effects in the inactive one still run, so keep it presentational. It has no effect unless it is
     * narrower than `children`.
     */
    collapsed?: React.ReactNode
    /**
     * Where the item goes when even its smallest form does not fit: `'menu'` moves it to its `MenuItem`, `'hide'`
     * removes it with no menu row and no trigger. With both, `'menu'` wins. Without either the item stays.
     */
    collapse?: readonly CollapseTarget[]
    /**
     * The `value` of an item to leave the row with, for example the control a separator belongs to. A follower is
     * hidden while that item is in the menu or hidden. Do not combine it with `collapse` or `collapsed`.
     */
    follows?: string
  };
}

/**
 * For a part rendered inside an `Item`, typically one that opens a portaled popup, which the item's `inert` does not
 * reach.
 *
 * - `isShown` is false while the item is in the menu or hidden, and true in either of its forms. It changes once a
 *   size change has settled, not between measurement passes.
 * - `moveFocusOut` moves focus off the item: to the menu trigger when the item is in the menu, else to the next or
 *   the previous focusable shown item, else to the list. It does nothing while focus is on an element outside the
 *   item, so call it after the popup has closed.
 */
function useItem(): Readonly<{ isShown: boolean, moveFocusOut: () => void }> {
  const engine = useEngine('useItem');
  const value = React.use(ItemContext);
  if (value === null) throw new Error('[Overflow] Overflow.useItem must be called inside Overflow.Item');

  const subscribe = React.useCallback((listener: () => void) => engine.subscribe(listener), [engine]);
  const isShown = React.useSyncExternalStore(subscribe, () => engine.isShown(value), () => true);
  return React.useMemo(
    () => ({ isShown, moveFocusOut: () => { engine.moveFocusOut(value); } }),
    [engine, value, isShown],
  );
}

/**
 * The last child of `List`. It renders its children, the menu, only while an item is in the menu, so the menu closes
 * when the items fit again. It adds no element: put the `Trigger` in it, and the popup in a portal.
 */
function Menu({ children }: Menu.Props): React.JSX.Element | null {
  const states = React.use(HiddenContext);
  return [...states.values()].includes('menu') ? <>{children}</> : null;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.Menu.Props`
namespace Menu {
  export type Props = Readonly<{ children: React.ReactNode }>;
}

/**
 * Marks the button that opens the menu, so `Root` can measure its width and move focus to it when the focused item
 * hides. `render` is that button, for example `<DropdownMenu.Trigger render={<Toolbar.Button />} />`.
 * In development, its `aria-expanded` tells `Root` the menu is open, to warn about an item with no row.
 */
function Trigger({ render, ref = null, ...props }: Trigger.Props): React.JSX.Element {
  const engine = useEngine('Trigger');
  const elementRef = React.useRef<HTMLButtonElement | null>(null);

  React.useLayoutEffect(() => {
    const element = elementRef.current;
    if (element === null) return undefined;

    const unregister = engine.registerTrigger(element);
    if (!isDevelopment()) return unregister;

    const report = (): void => { engine.reportMenuOpen(element.getAttribute('aria-expanded') === 'true'); };
    report();
    const observer = new MutationObserver(report);
    observer.observe(element, { attributes: true, attributeFilter: ['aria-expanded'] });
    return () => {
      observer.disconnect();
      engine.reportMenuOpen(false);
      unregister();
    };
  }, [engine]);

  return useRender({
    render,
    ref: [ref, elementRef],
    props: { 'data-overflow': 'trigger', ...props },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.Trigger.Props`
namespace Trigger {
  export type Props = Omit<useRender.ComponentProps<'button'>, 'render'> & {
    /** The button that opens the menu. */
    render: NonNullable<useRender.ComponentProps<'button'>['render']>
  };
}

/**
 * The row for the item with the same `value`, shown while that item is in the menu. `render` is the menu row, for
 * example `<DropdownMenu.Item />`. Rows follow the order you write them in, not the order of the items.
 */
function MenuItem({ value, render, ref = null, ...props }: MenuItem.Props): React.JSX.Element | null {
  const engine = useEngine('MenuItem');
  const isInMenu = React.use(HiddenContext).get(value) === COLLAPSE_MENU;
  const id = React.useId();

  React.useLayoutEffect(() => engine.registerMenuItem(id, value), [engine, id, value]);

  const element = useRender({
    render,
    ref,
    props: { 'data-overflow': 'menu-item', ...props },
  });
  return isInMenu ? element : null;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.MenuItem.Props`
namespace MenuItem {
  export type Props = Omit<useRender.ComponentProps<'div'>, 'render'> & {
    /** The `value` of the `Item` this row stands for. */
    value: string
    /** The menu row. */
    render: NonNullable<useRender.ComponentProps<'div'>['render']>
  };
}

export { Item, List, Menu, MenuItem, Root, Trigger, useItem };
