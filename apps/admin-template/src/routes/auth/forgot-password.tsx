import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Form, Link } from 'react-router';

import { AuthPanel } from '~/components/auth-panel';

import type { Route } from './+types/forgot-password';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Forgot password' }];
}

export default function ForgotPassword(): React.ReactElement {
  return (
    <AuthPanel
      title="Forgot your password?"
      description="Enter your email and we will send you a link to reset it."
      footer={<LinkButton render={<Link to="/login" />}>Back to sign in</LinkButton>}
    >
      <Stack render={<Form method="post" />} gap="lg">
        <Field.Root>
          <Field.Label htmlFor="forgot-password-email">Email</Field.Label>
          <Input id="forgot-password-email" name="email" type="email" autoComplete="email" placeholder="m@example.com" required />
        </Field.Root>
        <Button type="submit">Send reset link</Button>
      </Stack>
    </AuthPanel>
  );
}
