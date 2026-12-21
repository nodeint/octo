import { Badge } from '@workspace/ds/badge';
import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import type { Dot } from '@workspace/ds/dot';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { Link } from 'react-router';

import { type ProposalActions, useProposalActions } from '../hooks/use-proposal-actions';
import type { Answer } from '../model/conversation';
import {
  isDecided,
  OPERATION_STATUS_LABELS,
  type OperationPlan,
  type OperationState,
  type OperationStatus,
  parseProposalArguments,
  type Proposal,
  type ProposalArguments,
} from '../model/proposal';
import type { FunctionCallItem } from '../model/responses';

const TONES: Readonly<Record<OperationStatus, Dot.Tone>> = {
  pending: 'info',
  skipped: 'base',
  rejected: 'base',
  approved: 'warning',
  running: 'info',
  done: 'success',
  failed: 'destructive',
};

type ProposalCardProps = Readonly<{
  item: FunctionCallItem
  /** `undefined` while the answer is streaming, and for an answer that did not complete. */
  proposal: Proposal | undefined
  conversationId: string | null
  answerStatus: Answer['status']
}>;

type OperationRowProps = Readonly<{ plan: OperationPlan, state: OperationState | undefined, isRunning: boolean }>;

function OperationRow({ plan, state, isRunning }: OperationRowProps): React.JSX.Element {
  const status: OperationStatus = isRunning ? 'running' : state?.status ?? 'pending';
  const error = state?.error ?? null;
  return (
    <Stack gap="xxs" render={<li />}>
      <Flex align="center" justify="space-between" gap="sm" wrap="wrap">
        <LinkButton render={<Link to={plan.target.to} />}>{plan.target.label}</LinkButton>
        {state === undefined ? null : <Badge tone={TONES[status]} emphasis="solid-subtle">{OPERATION_STATUS_LABELS[status]}</Badge>}
      </Flex>
      <Flex align="center" gap="xs" wrap="wrap">
        <Text variant="body-sm" emphasis="muted">{plan.current}</Text>
        <Icon name="arrow-right" aria-hidden />
        <Text variant="body-sm">{plan.next}</Text>
      </Flex>
      {error === null ? null : <Text variant="body-sm" tone="destructive">{error}</Text>}
    </Stack>
  );
}

type FooterProps = Readonly<{
  plan: ProposalArguments
  proposal: Proposal
  actions: ProposalActions
}>;

function Footer({ plan, proposal, actions }: FooterProps): React.JSX.Element | null {
  const { isBusy, approve, reject, run } = actions;
  if (!isDecided(proposal)) {
    const ids = plan.operations.map((operation) => operation.id);
    return (
      <Card.Footer>
        <Button variant="outline" disabled={isBusy} onClick={() => void reject()}>Reject</Button>
        <Button
          variant={plan.isDestructive ? 'destructive' : undefined}
          disabled={isBusy}
          onClick={() => void approve(ids)}
        >
          Approve
        </Button>
      </Card.Footer>
    );
  }
  const waiting = proposal.operations.filter((operation) => operation.status === 'approved').map((operation) => operation.id);
  if (waiting.length === 0) {
    return null;
  }
  return (
    <Card.Footer>
      <Text variant="body-sm" emphasis="muted">
        {isBusy ? 'Running the approved changes.' : 'Approved changes are waiting to run.'}
      </Text>
      <Button disabled={isBusy} onClick={() => void run(waiting)}>
        {isBusy ? <Spinner aria-label="Running" /> : <Icon name="play" />} Continue
      </Button>
    </Card.Footer>
  );
}

function Note({ children }: { children: string }): React.JSX.Element {
  return <Text variant="body-sm" emphasis="muted">{children}</Text>;
}

/** The note shown in place of the buttons when the proposal cannot be decided now. */
function noteFor(answerStatus: Answer['status']): string {
  return answerStatus === 'cancelled' || answerStatus === 'failed'
    ? 'This proposal cannot be decided because its answer did not finish.'
    : 'The proposal can be decided once the answer is complete.';
}

type Buttons = 'none' | 'decide' | 'continue';

/** Which buttons the footer shows for the saved state. */
function buttonsOf(proposal: Proposal | undefined): Buttons {
  if (proposal === undefined) {
    return 'none';
  }
  if (!isDecided(proposal)) {
    return 'decide';
  }
  return proposal.operations.some((operation) => operation.status === 'approved') ? 'continue' : 'none';
}

/** A proposal that waits for the admin: each change with its current and new value, then Reject and Approve. */
export function ProposalCard(props: ProposalCardProps): React.JSX.Element | null {
  const { item, proposal, conversationId, answerStatus } = props;
  const plan = parseProposalArguments(item.arguments);
  const actions = useProposalActions(conversationId ?? '', item.call_id);
  const statusRef = React.useRef<HTMLDivElement>(null);
  const buttons = buttonsOf(proposal);
  const lastButtons = React.useRef(buttons);
  React.useEffect(() => {
    // The buttons that took the press go away once it is decided or run, so focus moves to the card's status line. A
    // card that already showed these buttons when it appeared does not take focus.
    const hasChanged = buttons !== lastButtons.current;
    lastButtons.current = buttons;
    const isFocusLost = document.activeElement === null || document.activeElement === document.body;
    if (hasChanged && (isFocusLost || actions.isBusy)) {
      statusRef.current?.focus();
    }
  }, [buttons, actions.isBusy]);
  if (plan === null) {
    return null;
  }
  const isDecidable = proposal !== undefined && conversationId !== null;
  const stateOf = (id: string): OperationState | undefined => (
    proposal?.operations.find((operation) => operation.id === id)
  );
  return (
    <Card.Root size="sm">
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{plan.title}</Card.Title>
          <Card.Description>Proposed change. Nothing happens until you approve.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Stack gap="md">
          {plan.warning === null
            ? null
            : (
                <Banner.Root variant="warning">
                  <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
                  <Banner.Content><Banner.Title>{plan.warning}</Banner.Title></Banner.Content>
                </Banner.Root>
              )}
          <Stack gap="md" render={<ul />}>
            {plan.operations.map((operation) => (
              <OperationRow
                key={operation.id}
                plan={operation}
                state={stateOf(operation.id)}
                isRunning={actions.runningId === operation.id}
              />
            ))}
          </Stack>
          <Box ref={statusRef} tabIndex={-1} aria-live="polite">
            {actions.error === null ? null : <Text variant="body-sm" tone="destructive">{actions.error}</Text>}
          </Box>
          {isDecidable ? null : <Note>{noteFor(answerStatus)}</Note>}
        </Stack>
      </Card.Content>
      {isDecidable ? <Footer plan={plan} proposal={proposal} actions={actions} /> : null}
    </Card.Root>
  );
}
