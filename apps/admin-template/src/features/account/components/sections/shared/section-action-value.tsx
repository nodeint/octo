import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';

import { SectionValue } from './section-row';

type SectionActionValueProps = Readonly<{
  isMobile: boolean
  /** The label of the button that changes the value. */
  actionLabel: string
  actionIcon?: Icon.Props['name']
  onAction: () => void
  children: React.ReactNode
}>;

/** A value with the button that changes it: at the end of the line, or on a line of its own on a phone. */
export function SectionActionValue({
  isMobile,
  actionLabel,
  actionIcon,
  onAction,
  children,
}: SectionActionValueProps): React.JSX.Element {
  function renderButton(isFlush: boolean): React.JSX.Element {
    return (
      <Button variant="subtle" flush={isFlush ? 'start' : undefined} onClick={onAction}>
        {actionLabel}
        {actionIcon === undefined ? null : <Icon name={actionIcon} />}
      </Button>
    );
  }

  return (
    <>
      <SectionValue action={isMobile ? undefined : renderButton(false)}>{children}</SectionValue>
      {isMobile && <SectionValue>{renderButton(true)}</SectionValue>}
    </>
  );
}
