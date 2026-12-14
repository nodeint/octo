import * as React from 'react';

import { Box } from '../box';
import { Collapsible as CollapsibleBase } from '../collapsible';
import { Guide } from '../guide';
import { Stack } from '../stack';
import { Text } from '../text';
import { TextButton } from '../text-button';

type Status = 'running' | 'error' | 'pending';
type Emphasis = 'quiet' | 'strong';

type LineState = { status?: Status, emphasis?: Emphasis };

/** The state of the enclosing `Trace.Line`; its icon and title read their color and weight from it. */
const LineContext = React.createContext<LineState>({});

/**
 * A list of steps, each one line. It is a `Stack` made only of DS components and carries no stylesheet.
 * Compose a line from `Trace.Line`, `Trace.Icon`, `Trace.Title` and `Trace.Description`; wrap a line in a link, a
 * button, a `Dialog.Trigger` or a `Trace.Collapsible` to make it act.
 */
function Root({ ...props }: Root.Props): React.JSX.Element {
  return <Stack data-trace="root" gap="sm" align="start" width="full" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Root.Props`
namespace Root {
  export type Props = Stack.Props;
}

function Line({ status, emphasis, render, ...props }: Line.Props): React.JSX.Element {
  const state = React.useMemo(() => ({ status, emphasis }), [status, emphasis]);
  return (
    <LineContext.Provider value={state}>
      <Stack
        orientation="horizontal"
        gap="xs"
        render={render ?? (
          <Text variant="body" tone={status === 'error' ? 'destructive' : 'base'} emphasis={status === 'pending' ? 'muted' : 'subtle'} />
        )}
        data-trace="line"
        data-status={status}
        data-emphasis={emphasis}
        {...props}
      />
    </LineContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Line.Props`
namespace Line {
  export type Props = Stack.Props & {
    /** `error` takes the destructive tone, `pending` the muted text level, and `running` shimmers the title. */
    status?: Status;
    /**
     * `quiet` mutes the icon, for a step that only reads.
     * `strong` gives the icon the warning tone and the title a heavier role, for a step that cannot be undone.
     * An `error` line keeps its own tone.
     */
    emphasis?: Emphasis;
  };
}

/**
 * The line's mark: an `Icon` or a `Spinner`. It is hidden from assistive technology. In a `Trace.CollapsibleTrigger`
 * it anchors the guide of the `Collapsible.Guide` below, which runs through its center.
 */
function Icon({ render, ...props }: Icon.Props): React.JSX.Element {
  const { status, emphasis } = React.useContext(LineContext);
  const anchor = Guide.useAnchor<HTMLDivElement>();
  const isError = status === 'error';
  return (
    <Stack
      data-trace="icon"
      ref={anchor}
      orientation="horizontal"
      gap="0"
      aria-hidden="true"
      render={render ?? (
        <Text
          tone={!isError && emphasis === 'strong' ? 'warning' : undefined}
          emphasis={isError || emphasis !== 'quiet' ? undefined : 'muted'}
        />
      )}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Icon.Props`
namespace Icon {
  export type Props = Stack.Props;
}

/** The step's name. It shimmers (`data-shimmer`) while the line is `running`. */
function Title({ ...props }: Title.Props): React.JSX.Element {
  const { status, emphasis } = React.useContext(LineContext);
  return (
    <Text
      data-trace="title"
      data-shimmer={status === 'running' ? '' : undefined}
      variant={emphasis === 'strong' && status !== 'error' ? 'label' : undefined}
      overflow="truncate"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Title.Props`
namespace Title {
  export type Props = Text.Props;
}

function Description({ ...props }: Description.Props): React.JSX.Element {
  return <Text data-trace="description" variant="caption" emphasis="muted" numeric {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Description.Props`
namespace Description {
  export type Props = Text.Props;
}

/** A line that opens to show its details. Put a `Trace.CollapsibleTrigger` and a `Trace.CollapsibleContent` in it. */
function Collapsible({ ...props }: Collapsible.Props): React.JSX.Element {
  return <CollapsibleBase.Root data-trace="collapsible" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.Collapsible.Props`
namespace Collapsible {
  export type Props = CollapsibleBase.Root.Props;
}

/**
 * The trigger: a ghost `TextButton`. Put a `Trace.Line` in it, then a `Collapsible.Icon`, the chevron that turns
 * while the content is open.
 */
function CollapsibleTrigger({ render, ...props }: CollapsibleTrigger.Props): React.JSX.Element {
  return (
    <CollapsibleBase.Trigger
      data-trace="collapsible-trigger"
      render={render ?? <TextButton variant="ghost" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.CollapsibleTrigger.Props`
namespace CollapsibleTrigger {
  export type Props = CollapsibleBase.Trigger.Props;
}

/** The details. Put the details in a `Collapsible.Guide`. */
function CollapsibleContent({ render, ...props }: CollapsibleContent.Props): React.JSX.Element {
  return (
    <CollapsibleBase.Panel
      data-trace="collapsible-content"
      render={render ?? <Box pt="xs" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Trace.CollapsibleContent.Props`
namespace CollapsibleContent {
  export type Props = CollapsibleBase.Panel.Props;
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger, Description, Icon, Line, Root, Title };
export type { Emphasis, Status };
