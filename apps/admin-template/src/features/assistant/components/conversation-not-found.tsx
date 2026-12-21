import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { Link } from 'react-router';

import { NEW_CHAT_PATH } from '../model/paths';

/** What the page shows for an id that names no conversation. */
export function ConversationNotFound(): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="bot" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>Conversation not found</Empty.Title>
        <Empty.Description>It may never have existed, or the link is wrong.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <LinkButton render={<Link to={NEW_CHAT_PATH} />}>Start a new chat</LinkButton>
      </Empty.Content>
    </Empty.Root>
  );
}
