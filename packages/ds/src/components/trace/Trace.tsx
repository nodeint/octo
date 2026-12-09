import * as React from 'react';

import { cn } from '../../lib/utils';
import {
  Collapsible,
  CollapsibleGuide,
  CollapsibleIcon,
  CollapsiblePanel,
  type CollapsiblePanelProps,
  type CollapsibleProps,
  CollapsibleTrigger,
} from '../collapsible/Collapsible';
import { Stack, type StackProps } from '../stack/Stack';
import { Text, type TextProps } from '../text/Text';
import { TextButton } from '../text-button/TextButton';

type TraceStatus = 'running' | 'error' | 'pending';
type TraceEmphasis = 'quiet' | 'strong';

type TraceLineState = { status?: TraceStatus, emphasis?: TraceEmphasis };

/** The state of the enclosing `TraceLine`; its icon and title read their color and weight from it. */
const TraceLineContext = React.createContext<TraceLineState>({});

/**
 * A list of steps, each one line. It is a `Stack` made only of DS components and carries no stylesheet.
 * Compose a line from `TraceLine`, `TraceIcon`, `TraceTitle` and `TraceDescription`; wrap a line in a link, a
 * button, a `DialogTrigger` or a `TraceCollapsible` to make it act.
 */
function Trace({ ...props }: StackProps): React.JSX.Element {
  return <Stack gap="sm" align="start" width="full" data-slot="trace" {...props} />;
}

type TraceLineProps = StackProps & {
  /** `error` takes the destructive tone, `pending` the muted text level, and `running` shimmers the title. */
  status?: TraceStatus;
  /**
   * `quiet` mutes the icon, for a step that only reads.
   * `strong` gives the icon the warning tone and the title a heavier role, for a step that cannot be undone.
   * An `error` line keeps its own tone.
   */
  emphasis?: TraceEmphasis;
};

function TraceLine({ status, emphasis, ...props }: TraceLineProps): React.JSX.Element {
  const state = React.useMemo(() => ({ status, emphasis }), [status, emphasis]);
  return (
    <TraceLineContext.Provider value={state}>
      <Stack
        orientation="horizontal"
        gap="xs"
        render={<Text variant="body" tone={status === 'error' ? 'destructive' : 'base'} toneLevel={status === 'pending' ? 'muted' : 'subtle'} />}
        data-slot="trace-line"
        data-status={status}
        data-emphasis={emphasis}
        {...props}
      />
    </TraceLineContext.Provider>
  );
}

type TraceIconProps = StackProps;

/** The line's mark: an `Icon` or a `Spinner`. It is hidden from assistive technology. */
function TraceIcon({ ...props }: TraceIconProps): React.JSX.Element {
  const { status, emphasis } = React.useContext(TraceLineContext);
  const isError = status === 'error';
  return (
    <Stack
      orientation="horizontal"
      gap="0"
      aria-hidden="true"
      render={
        <Text
          tone={!isError && emphasis === 'strong' ? 'warning' : undefined}
          toneLevel={isError || emphasis !== 'quiet' ? undefined : 'muted'}
        />
      }
      data-slot="trace-icon"
      {...props}
    />
  );
}

function TraceTitle({ className, ...props }: TextProps): React.JSX.Element {
  const { status, emphasis } = React.useContext(TraceLineContext);
  return (
    <Text
      variant={emphasis === 'strong' && status !== 'error' ? 'label' : undefined}
      overflow="truncate"
      className={cn(status === 'running' && 'shimmer', className)}
      data-slot="trace-title"
      {...props}
    />
  );
}

function TraceDescription({ ...props }: TextProps): React.JSX.Element {
  return <Text variant="caption" toneLevel="muted" numeric data-slot="trace-description" {...props} />;
}

type TraceCollapsibleProps = CollapsibleProps;

/** A line that opens to show its details. Put a `TraceLine` in the trigger and the details in the content. */
function TraceCollapsible({ ...props }: TraceCollapsibleProps): React.JSX.Element {
  return <Collapsible data-slot="trace-collapsible" {...props} />;
}

/** The trigger takes the line as its child and adds the chevron that turns while the content is open. */
function TraceCollapsibleTrigger({
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>): React.JSX.Element {
  return (
    <CollapsibleTrigger data-slot="trace-collapsible-trigger" render={<TextButton variant="ghost" />} {...props}>
      {children}
      <CollapsibleIcon />
    </CollapsibleTrigger>
  );
}

function TraceCollapsibleContent({ children, ...props }: CollapsiblePanelProps): React.JSX.Element {
  return (
    <CollapsiblePanel data-slot="trace-collapsible-content" {...props}>
      <CollapsibleGuide py="xs">
        {children}
      </CollapsibleGuide>
    </CollapsiblePanel>
  );
}

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
};
export type { TraceCollapsibleProps, TraceEmphasis, TraceIconProps, TraceLineProps, TraceStatus };
