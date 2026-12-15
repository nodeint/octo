import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { type HiddenValues, isDevelopment, NO_HIDDEN, OverflowEngine } from './OverflowEngine';

const COLLAPSE_MENU = 'menu';

/** What the parts register with. It never changes, so a part can depend on it in an effect. */
const EngineContext = React.createContext<OverflowEngine | null>(null);
const HiddenContext = React.createContext<HiddenValues>(NO_HIDDEN);

function useEngine(part: string): OverflowEngine {
  const engine = React.use(EngineContext);
  if (engine === null) throw new Error(`[Overflow] Overflow.${part} must be inside Overflow.Root`);
  return engine;
}

/**
 * Holds which items are hidden. It owns no element: `List`, `Item`, `Menu` and `Trigger` register theirs.
 * It measures after every commit and when the list, an item or the trigger changes size, and hides the items that
 * do not fit, last first.
 */
function Root({ children }: Root.Props): React.JSX.Element {
  const [hidden, setHidden] = React.useState<HiddenValues>(NO_HIDDEN);
  const [engine] = React.useState(() => new OverflowEngine());

  React.useLayoutEffect(() => engine.connect(setHidden), [engine]);
  // After every commit: move focus off an item that hid, then settle the hidden set before paint.
  React.useLayoutEffect(() => { engine.afterCommit(); });

  return (
    <EngineContext value={engine}>
      <HiddenContext value={hidden}>{children}</HiddenContext>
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
 */
function List({ render, ref = null, ...props }: List.Props): React.JSX.Element {
  const engine = useEngine('List');
  const elementRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    const element = elementRef.current;
    if (element === null) return undefined;
    return engine.registerList(element);
  }, [engine]);

  return useRender({
    defaultTagName: 'div',
    render,
    ref: [ref, elementRef],
    props: { 'data-overflow': 'list', ...props },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.List.Props`
namespace List {
  export type Props = useRender.ComponentProps<'div'>;
}

/**
 * One action of the row. `render` is the element it shows in the row, for example `<Toolbar.Button />`; it must accept
 * `ref` and spread its props. While the item does not fit it is hidden: out of the layout, inert, and not in the
 * accessibility tree. An item hides only when `collapse` contains `'menu'`; the others stay and may overflow.
 * `priority` keeps an item longer: the lowest priority hides first, and equal ones hide last first.
 * Pair it with a `MenuItem` of the same `value`.
 */
function Item({ value, priority = 0, collapse, render, ref = null, ...props }: Item.Props): React.JSX.Element {
  const engine = useEngine('Item');
  const isHidden = React.use(HiddenContext).has(value);
  const id = React.useId();
  const elementRef = React.useRef<HTMLDivElement | null>(null);
  const isCollapsible = collapse?.includes(COLLAPSE_MENU) ?? false;

  React.useLayoutEffect(
    () => engine.registerItem(id, { value, priority, isCollapsible, elementRef }),
    [engine, id, value, priority, isCollapsible],
  );

  return useRender({
    render,
    ref: [ref, elementRef],
    props: {
      'data-overflow': 'item',
      ...props,
      ...(isHidden ? { 'data-collapsed': '', 'inert': true, 'aria-hidden': true, 'disabled': true } : undefined),
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Overflow.Item.Props`
namespace Item {
  export type Props = Omit<useRender.ComponentProps<'div'>, 'render'> & {
    /** Pairs the item with its `MenuItem`. Unique among the items. */
    value: string
    /** The element the item shows in the row. */
    render: NonNullable<useRender.ComponentProps<'div'>['render']>
    /** Hides last when low-priority items are gone. Default `0`. */
    priority?: number
    /** Where the item goes when it does not fit. Without `'menu'` it never hides. */
    collapse?: readonly 'menu'[]
  };
}

/**
 * The last child of `List`. It renders its children, the menu, only while an item is hidden, so the menu closes when
 * the items fit again. It adds no element: put the `Trigger` in it, and the popup in a portal.
 */
function Menu({ children }: Menu.Props): React.JSX.Element | null {
  const hidden = React.use(HiddenContext);
  return hidden.size > 0 ? <>{children}</> : null;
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
 * The row for the item with the same `value`, shown while that item is hidden. `render` is the menu row, for example
 * `<DropdownMenu.Item />`. Rows follow the order you write them in, not the order of the items.
 */
function MenuItem({ value, render, ref = null, ...props }: MenuItem.Props): React.JSX.Element | null {
  const engine = useEngine('MenuItem');
  const isHidden = React.use(HiddenContext).has(value);
  const id = React.useId();

  React.useLayoutEffect(() => engine.registerMenuItem(id, value), [engine, id, value]);

  const element = useRender({
    render,
    ref,
    props: { 'data-overflow': 'menu-item', ...props },
  });
  return isHidden ? element : null;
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

export { Item, List, Menu, MenuItem, Root, Trigger };
