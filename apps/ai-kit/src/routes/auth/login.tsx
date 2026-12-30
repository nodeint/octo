import { Badge } from '@workspace/ds/badge';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field } from '@workspace/ds/field';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { LinkButton } from '@workspace/ds/link-button';
import { SensitiveInput } from '@workspace/ds/sensitive-input';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import type { Route } from './+types/login';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Sign in' }];
}

export default function Login(): React.ReactElement {
  return (
    <Box variant="glass" radius="lg" py="xl" px="2xl" width="full" maxWidth="2xl">
      <Stack gap="xl">
        <Stack gap="xs">
          <Text render={<h1 />} variant="title-lg">Welcome back.</Text>
          <Text variant="body" emphasis="subtle">Sign in to pick up where you left off.</Text>
        </Stack>

        <Stack gap="sm">
          <Button variant="glass">
            <Icon name="key-round" />
            Continue with passkey
            <Badge variant="secondary" size="sm" ms="auto" >Last used</Badge>
          </Button>
          <Button variant="glass">
            <Icon name="shield-check" />
            Continue with work SSO
            <Box ms="auto">
              <Icon name="arrow-right" />
            </Box>
          </Button>
        </Stack>

        <Field.Separator>
          <Separator />
          <Field.SeparatorContent>or with email</Field.SeparatorContent>
          <Separator />
        </Field.Separator>

        <Stack gap="lg">
          <Field.Root>
            <Field.Label htmlFor="login-email">Work email</Field.Label>
            <InputGroup.Root variant="glass" px="0">
              <InputGroup.Addon ps="sm">
                <Icon name="mail" />
              </InputGroup.Addon>
              <Input id="login-email" name="email" type="email" autoComplete="email" placeholder="name@company.com" required />
              <InputGroup.Addon align="inline-end">
                <Icon name="check" />
              </InputGroup.Addon>
            </InputGroup.Root>
          </Field.Root>

          <Field.Root>
            <Flex align="center" justify="space-between">
              <Field.Label htmlFor="login-password">Password</Field.Label>
              <LinkButton render={<Link to="/auth/forgot-password" />}>Forgot password?</LinkButton>
            </Flex>
            <SensitiveInput.Root variant="glass">
              <InputGroup.Addon>
                <Icon name="lock" />
              </InputGroup.Addon>
              <SensitiveInput.Input id="login-password" name="password" autoComplete="current-password" placeholder="Password" required />
              <InputGroup.Addon align="inline-end">
                <SensitiveInput.Toggle aria-label="Show password">
                  <Icon name="eye" />
                </SensitiveInput.Toggle>
              </InputGroup.Addon>
            </SensitiveInput.Root>
          </Field.Root>

          <Field.Root orientation="horizontal">
            <Checkbox.Root id="keep-signed-in" name="remember" defaultChecked />
            <Field.Label htmlFor="keep-signed-in">Keep me signed in on this device for 30 days</Field.Label>
          </Field.Root>

          <Button type="submit" radius="pill">
            Sign in
            <Icon name="arrow-right" />
          </Button>
        </Stack>

        <Text emphasis="subtle" align="center">
          {'New to Mo? '}
          <LinkButton render={<Link to="/auth/register" />}>Create an account</LinkButton>
        </Text>
      </Stack>
    </Box>
  );
}
