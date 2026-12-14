import { Button } from '@workspace/ds/button';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Form, Link } from 'react-router';

import { AuthPanel } from '~/components/auth-panel';
import { PasswordField } from '~/components/password-field';

import type { Route } from './+types/reset-password';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Reset password' }];
}

export default function ResetPassword(): React.ReactElement {
  return (
    <AuthPanel
      title="Reset your password"
      description="Choose a new password for your account."
      footer={<LinkButton render={<Link to="/login" />}>Back to sign in</LinkButton>}
    >
      <Stack render={<Form method="post" />} gap="lg">
        <PasswordField
          id="reset-password-password"
          name="password"
          label="New password"
          autoComplete="new-password"
          description="Use at least 8 characters."
        />
        <PasswordField
          id="reset-password-confirm-password"
          name="confirmPassword"
          label="Confirm new password"
          autoComplete="new-password"
        />
        <Button type="submit">Reset password</Button>
      </Stack>
    </AuthPanel>
  );
}
