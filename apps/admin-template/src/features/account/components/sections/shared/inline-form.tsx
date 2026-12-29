import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';

import { type FieldErrors, toErrors } from './action-card';
import { useAccountSubmit } from './use-account-submit';

type InlineFormProps = Readonly<{
  /** The route action that applies the form. */
  actionPath: string
  submitLabel: string
  onClose: () => void
  /** The fields of the form. It gets the errors of the last submit. */
  children: (errors: FieldErrors) => React.ReactNode
}>;

/** The form inside a collapsible panel of a row. It closes itself once the change is saved. */
export function InlineForm({ actionPath, submitLabel, onClose, children }: InlineFormProps): React.JSX.Element {
  const fetcher = useAccountSubmit(onClose);
  const isSaving = fetcher.state !== 'idle';

  return (
    <Box pt="xs">
      <Stack<'form'> render={<fetcher.Form method="post" action={actionPath} />} bordered radius="lg" p="lg" gap="md">
        {children(toErrors(fetcher.data))}
        <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
          <Button variant="ghost" disabled={isSaving} onClick={onClose}>Cancel</Button>
          <Button type="submit" tone="base" emphasis="surface" contrast disabled={isSaving}>
            {isSaving ? <Spinner /> : null}
            {submitLabel}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
