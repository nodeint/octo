import { Badge } from '@workspace/ds/badge';
import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import { Checkbox } from '@workspace/ds/checkbox';
import type { Dot } from '@workspace/ds/dot';
import { Field } from '@workspace/ds/field';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { RadioGroup } from '@workspace/ds/radio-group';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { Link } from 'react-router';

import { formatMoney } from '../../plans/model/plan-money';
import { type ProposalActions, useProposalActions } from '../hooks/use-proposal-actions';
import type { Answer } from '../model/conversation';
import {
  findSharedValues,
  isDecided,
  OPERATION_STATUS_LABELS,
  type OperationPlan,
  type OperationState,
  type OperationStatus,
  parseProposalArguments,
  type PlanOption,
  type Pricing,
  type Proposal,
  type ProposalArguments,
  summarizeOperations,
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

const INTERVAL_SUFFIXES = { month: 'a month', year: 'a year' } as const;

function formatPrice(cents: number, pricing: Pricing): string {
  return `${formatMoney(cents)} ${INTERVAL_SUFFIXES[pricing.interval]}`;
}

/** The text of the old and new value; with prices, each one shows what the item pays for its own interval. */
type Values = Readonly<{ current: string, next: string }>;

function describeValues(plan: OperationPlan, chosen: PlanOption | undefined): Values {
  const { pricing } = plan;
  if (pricing === null) {
    return { current: plan.current, next: plan.next };
  }
  const price = chosen === undefined ? undefined : pricing.byPlan[chosen.id];
  return {
    current: `${plan.current} · ${formatPrice(pricing.current, pricing)}`,
    next: chosen === undefined || price === undefined ? plan.next : `${chosen.name} · ${formatPrice(price, pricing)}`,
  };
}

type Selection = Readonly<{
  isPicked: boolean
  isDisabled: boolean
  onChange: (isPicked: boolean) => void
}>;

type OperationRowProps = Readonly<{
  plan: OperationPlan
  state: OperationState | undefined
  isRunning: boolean
  /** The plan the admin picked, or the one saved with the decision. */
  chosen: PlanOption | undefined
  /** The card's header already shows the change, because every operation makes the same one. */
  isValuesShared: boolean
  /** `null` once the proposal is decided, or when it has a single change. */
  selection: Selection | null
}>;

function Transition({ values }: { values: Values }): React.JSX.Element {
  return (
    <Flex align="center" gap="xs" wrap="wrap">
      <Text variant="body-sm" emphasis="muted">{values.current}</Text>
      <Icon name="arrow-right" aria-hidden />
      <Text variant="body-sm">{values.next}</Text>
    </Flex>
  );
}

function OperationRow(props: OperationRowProps): React.JSX.Element {
  const { plan, state, isRunning, chosen, isValuesShared, selection } = props;
  const status: OperationStatus = isRunning ? 'running' : state?.status ?? 'pending';
  const error = state?.error ?? null;
  const values = describeValues(plan, chosen);
  return (
    <Flex gap="sm" render={<li />}>
      {selection === null
        ? null
        : (
            <Checkbox.Root
              aria-label={`Include ${plan.target.label}`}
              checked={selection.isPicked}
              disabled={selection.isDisabled}
              onCheckedChange={selection.onChange}
            />
          )}
      <Stack gap="xxs" flex="1" minWidth="0">
        <Flex align="center" justify="space-between" gap="sm">
          <LinkButton tone="base" render={<Link to={plan.target.to} />}>{plan.target.label}</LinkButton>
          {state === undefined ? null : <Badge tone={TONES[status]} emphasis="solid-subtle">{OPERATION_STATUS_LABELS[status]}</Badge>}
        </Flex>
        {isValuesShared ? null : <Transition values={values} />}
        {error === null ? null : <Text variant="body-sm" tone="destructive">{error}</Text>}
      </Stack>
    </Flex>
  );
}

type PlanChoiceProps = Readonly<{
  options: readonly PlanOption[]
  /** The picked plan's id, or empty text while none is picked. */
  value: string
  isDisabled: boolean
  onChange: (planId: string) => void
}>;

/** One plan for every picked item. Nothing is preselected. */
function PlanChoice({ options, value, isDisabled, onChange }: PlanChoiceProps): React.JSX.Element {
  // Several proposals can be open in one conversation, so each card's controls need ids of their own.
  const idPrefix = React.useId();
  return (
    <Field.Set>
      <Field.SetTitle>Move to plan</Field.SetTitle>
      <RadioGroup.Root
        value={value}
        disabled={isDisabled}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            onChange(next);
          }
        }}
      >
        {options.map((option) => (
          <Field.Root key={option.id} orientation="horizontal">
            <RadioGroup.Item value={option.id} id={`${idPrefix}-${option.id}`} />
            <Field.Label htmlFor={`${idPrefix}-${option.id}`}>{option.name}</Field.Label>
          </Field.Root>
        ))}
      </RadioGroup.Root>
    </Field.Set>
  );
}

type FooterProps = Readonly<{
  plan: ProposalArguments
  proposal: Proposal
  actions: ProposalActions
  picked: ReadonlySet<string>
  planId: string | null
}>;

function Footer({ plan, proposal, actions, picked, planId }: FooterProps): React.JSX.Element | null {
  const { isBusy, approve, reject, run } = actions;
  if (!isDecided(proposal)) {
    const ids = plan.operations.map((operation) => operation.id).filter((id) => picked.has(id));
    const isPlanMissing = plan.planChoice !== null && planId === null;
    return (
      <Card.Footer>
        <Button variant="outline" disabled={isBusy} onClick={() => void reject()}>Reject</Button>
        <Button
          variant={plan.isDestructive ? 'destructive' : undefined}
          disabled={isBusy || ids.length === 0 || isPlanMissing}
          onClick={() => void approve(ids, planId)}
        >
          {ids.length === plan.operations.length ? 'Approve' : `Approve ${ids.length}`}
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

/**
 * The buttons that took the press go away once it is decided or run, so focus moves to the card's status line. A card
 * that already showed these buttons when it appeared does not take focus.
 */
function useStatusFocus(buttons: Buttons, isBusy: boolean): React.RefObject<HTMLDivElement | null> {
  const statusRef = React.useRef<HTMLDivElement>(null);
  const lastButtons = React.useRef(buttons);
  React.useEffect(() => {
    const hasChanged = buttons !== lastButtons.current;
    lastButtons.current = buttons;
    const isFocusLost = document.activeElement === null || document.activeElement === document.body;
    if (hasChanged && (isFocusLost || isBusy)) {
      statusRef.current?.focus();
    }
  }, [buttons, isBusy]);
  return statusRef;
}

type Picking = Readonly<{ picked: ReadonlySet<string>, toggle: (id: string, isPicked: boolean) => void }>;

/** The changes the admin includes. Every one is included until the admin clears it. */
function usePicking(ids: readonly string[]): Picking {
  const [cleared, setCleared] = React.useState<ReadonlySet<string>>(new Set());
  const picked = new Set(ids.filter((id) => !cleared.has(id)));
  const toggle = (id: string, isPicked: boolean): void => {
    const next = new Set(cleared);
    if (isPicked) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setCleared(next);
  };
  return { picked, toggle };
}

/** Before a decision the card says nothing happens yet; after it, what became of the changes. */
function describe(proposal: Proposal | undefined): string {
  return proposal !== undefined && isDecided(proposal)
    ? summarizeOperations(proposal)
    : 'Proposed change. Nothing happens until you approve.';
}

/** A proposal that waits for the admin: each change with its current and new value, then Reject and Approve. */
export function ProposalCard(props: ProposalCardProps): React.JSX.Element | null {
  const { item, proposal, conversationId, answerStatus } = props;
  const plan = parseProposalArguments(item.arguments);
  const actions = useProposalActions(conversationId ?? '', item.call_id);
  const { picked, toggle } = usePicking(plan?.operations.map((operation) => operation.id) ?? []);
  const [planId, setPlanId] = React.useState<string | null>(null);
  const statusRef = useStatusFocus(buttonsOf(proposal), actions.isBusy);
  if (plan === null) {
    return null;
  }
  const sharedValues = findSharedValues(plan);
  const isDecidable = proposal !== undefined && conversationId !== null;
  const isOpen = isDecidable && !isDecided(proposal);
  const optionOf = (id: string | null | undefined): PlanOption | undefined => (
    plan.planChoice?.find((option) => option.id === id)
  );
  const stateOf = (id: string): OperationState | undefined => (
    proposal?.operations.find((operation) => operation.id === id)
  );
  return (
    <Card.Root size="sm">
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{plan.title}</Card.Title>
          <Card.Description>{describe(proposal)}</Card.Description>
          {sharedValues === null ? null : <Transition values={sharedValues} />}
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
                isValuesShared={sharedValues !== null}
                chosen={optionOf(stateOf(operation.id)?.planId ?? (isOpen ? planId : null))}
                selection={isOpen && plan.operations.length > 1
                  ? {
                      isPicked: picked.has(operation.id),
                      isDisabled: actions.isBusy,
                      onChange: (isPicked) => toggle(operation.id, isPicked),
                    }
                  : null}
              />
            ))}
          </Stack>
          {isOpen && plan.planChoice !== null
            ? <PlanChoice options={plan.planChoice} value={planId ?? ''} isDisabled={actions.isBusy} onChange={setPlanId} />
            : null}
          <Box ref={statusRef} tabIndex={-1} aria-live="polite">
            {actions.error === null ? null : <Text variant="body-sm" tone="destructive">{actions.error}</Text>}
          </Box>
          {isDecidable ? null : <Note>{noteFor(answerStatus)}</Note>}
        </Stack>
      </Card.Content>
      {isDecidable
        ? <Footer plan={plan} proposal={proposal} actions={actions} picked={picked} planId={planId} />
        : null}
    </Card.Root>
  );
}
