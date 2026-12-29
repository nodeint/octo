import { Button } from '@workspace/ds/button';
import { Popover } from '@workspace/ds/popover';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { AccountActionResult } from '../../../model/account-action';
import { useAccountSubmit } from './use-account-submit';

export type FieldErrors = Extract<AccountActionResult, { ok: false }>['fieldErrors'];

type ActionCardProps = Readonly<{
  /** The route action that applies the form. */
  actionPath: string
  title: string
  submitLabel: string
  isDestructive?: boolean
  /** Holds the submit back while the form is not ready, such as while a picture is being read. */
  isBusy?: boolean
  onClose: () => void
  /** The fields of the form. It gets the errors of the last submit. */
  children: (errors: FieldErrors) => React.ReactNode
}>;

export function toErrors(result: AccountActionResult | undefined): FieldErrors {
  return result?.ok === false ? result.fieldErrors : {};
}

/** The form inside a row's popover. It closes itself once the change is saved. */
export function ActionCard(props: ActionCardProps): React.JSX.Element {
  const { actionPath, title, submitLabel, isDestructive = false, isBusy = false, onClose, children } = props;
  const fetcher = useAccountSubmit(onClose);
  const isSaving = fetcher.state !== 'idle';
  const submitPaint = isDestructive
    ? { variant: 'destructive' as const }
    : { tone: 'base' as const, emphasis: 'surface' as const, contrast: true };

  return (
    <Stack<'form'> render={<fetcher.Form method="post" action={actionPath} />} gap="md">
      <Popover.Title render={<Text variant="label" />}>{title}</Popover.Title>
      {children(toErrors(fetcher.data))}
      <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
        <Button variant="ghost" disabled={isSaving} onClick={onClose}>Cancel</Button>
        <Button type="submit" {...submitPaint} disabled={isSaving || isBusy}>
          {isSaving ? <Spinner /> : null}
          {submitLabel}
        </Button>
      </Stack>
    </Stack>
  );
}
