import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { LinkButton } from '@workspace/ds/link-button';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Form, Link } from 'react-router';

import { AuthPanel } from '~/components/auth-panel';
import { AuthTerms } from '~/components/auth-terms';
import { PasswordField } from '~/components/password-field';

import type { Route } from './+types/login';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Login' }];
}

export default function Login(): React.ReactElement {
  return (
    <>
    <AuthPanel
      title="Welcome back"
      description="Sign in with your Apple or Google account"
      footer={(
        <>
          {'Don’t have an account? '}
          <LinkButton render={<Link to="/register" />}>Create one</LinkButton>
        </>
      )}
    >
      <Stack gap="md">
        <Button variant="outline">Login with Apple</Button>
        <Button variant="outline">Login with Google</Button>
      </Stack>
      <Field.Separator>
        <Separator />
        <Field.SeparatorContent>Or continue with</Field.SeparatorContent>
        <Separator />
      </Field.Separator>
      <Stack render={<Form method="post" />} gap="lg">
        <Field.Root>
          <Field.Label htmlFor="login-email">Email</Field.Label>
          <Input id="login-email" name="email" type="email" autoComplete="email" placeholder="m@example.com" required />
        </Field.Root>
        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          autoComplete="current-password"
          labelAction={<LinkButton render={<Link to="/forgot-password" />}>Forgot your password?</LinkButton>}
        />
        <Button type="submit">Login</Button>
      </Stack>
    </AuthPanel>
    <AuthTerms />
    </>
  );
}
