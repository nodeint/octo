import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Form, Link } from 'react-router';

import { AuthPanel } from '~/components/auth-panel';
import { AuthTerms } from '~/components/auth-terms';
import { PasswordField } from '~/components/password-field';

import type { Route } from './+types/register';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Create account' }];
}

export default function Register(): React.ReactElement {
  return (
    <>
    <AuthPanel
      title="Create an account"
      description="Fill in the details below to get started."
      footer={(
        <>
          {'Already have an account? '}
          <LinkButton render={<Link to="/login" />}>Sign in</LinkButton>
        </>
      )}
    >
      <Stack render={<Form method="post" />} gap="lg">
        <Field.Root>
          <Field.Label htmlFor="register-name">Full name</Field.Label>
          <Input id="register-name" name="name" autoComplete="name" placeholder="Evil Rabbit" required />
        </Field.Root>
        <Field.Root>
          <Field.Label htmlFor="register-email">Email</Field.Label>
          <Input id="register-email" name="email" type="email" autoComplete="email" placeholder="m@example.com" required />
        </Field.Root>
        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          autoComplete="new-password"
          description="Use at least 8 characters."
        />
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
        />
        <Button type="submit">Create account</Button>
      </Stack>
    </AuthPanel>
    <AuthTerms />
    </>
  );
}
