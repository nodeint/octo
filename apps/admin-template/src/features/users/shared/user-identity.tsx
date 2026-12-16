import { Avatar } from '@workspace/ds/avatar';
import { TextHighlight } from '@workspace/ds/text-highlight';

import type { User } from '../model/user';

const INITIALS_LENGTH = 2;

function toInitials(name: string): string {
  return name
    .split(/\s+/u)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, INITIALS_LENGTH)
    .toUpperCase();
}

/** Text with the parts that match `query` marked. */
export function Highlighted({ text, query }: { text: string, query: string }): React.JSX.Element {
  return (
    <TextHighlight.Root>
      {TextHighlight.split(text, query).map((segment, index) => (
        segment.highlighted
          ? <TextHighlight.Mark key={`${index}-${segment.text}`}>{segment.text}</TextHighlight.Mark>
          : segment.text
      ))}
    </TextHighlight.Root>
  );
}

export function UserAvatar({ user, size }: { user: User, size?: Avatar.Root.Props['size'] }): React.JSX.Element {
  return (
    <Avatar.Root size={size}>
      {user.avatarUrl === null ? null : <Avatar.Image src={user.avatarUrl} alt="" />}
      <Avatar.Fallback tone={user.color}>{toInitials(user.name)}</Avatar.Fallback>
    </Avatar.Root>
  );
}
