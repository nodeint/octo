'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import { Fieldset as FieldsetPrimitive } from '@base-ui/react/fieldset';
import type { ReactNode } from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Separator } from '../separator/Separator';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';
import { Text, type TextProps } from '../text/Text';

type FieldOrientation = 'vertical' | 'horizontal' | 'responsive'
type FieldSetTitleVariant = 'legend' | 'label'

/** `Field` and `FieldGroup` fill their container, so they take no `bleed` and no `width`. */
type FieldStackProps<Element extends React.ElementType = 'div'> = OmitFromUnion<
  StackProps<Element>,
  'bleed' | 'width'
>

/**
 * The native props of a `fieldset` (`disabled`, `form`, `name`) next to the Stack props.
 * `render` stays a `fieldset`.
 */
type FieldSetProps = OmitFromUnion<FieldStackProps<'fieldset'>, 'render'>;

function FieldSet(props: FieldSetProps): React.JSX.Element {
  return (
    <Stack<'fieldset'>
      gap="xl"
      render={<FieldsetPrimitive.Root />}
      data-slot="field-set"
      data-field="set"
      {...props}
    />
  );
}

/** The title of a `FieldSet`, rendered as its `legend`. Put it with a `FieldSetDescription` in a `FieldSetHeader`. */
function FieldSetTitle({
  variant = 'legend',
  ...props
}: Omit<TextProps, 'variant' | 'render'> & { variant?: FieldSetTitleVariant }): React.JSX.Element {
  return (
    <Text
      variant={variant === 'legend' ? 'body-lg' : 'body'}
      render={<FieldsetPrimitive.Legend />}
      data-slot="field-set-title"
      data-field="set-title"
      {...props}
    />
  );
}

/** Groups a `FieldSetTitle` and a `FieldSetDescription` so they sit closer than the fields of the set. */
function FieldSetHeader({ ...props }: FieldStackProps): React.JSX.Element {
  return <Stack gap="0" data-slot="field-set-header" data-field="set-header" {...props} />;
}

function FieldGroup({ className, ...props }: FieldStackProps): React.JSX.Element {
  return (
    <Stack
      gap="md"
      width="full"
      data-slot="field-group"
      data-field="group"
      className={className}
      {...props}
    />
  );
}

/**
 * Validation and state props of Base UI `Field.Root`. The field passes its state to the control and the label,
 * so `invalid` and `disabled` are set here once and not on each part.
 */
type FieldStateProps = Pick<
  FieldPrimitive.Root.Props,
  'invalid' | 'disabled' | 'name' | 'validate' | 'validationMode' | 'validationDebounceTime' | 'dirty' | 'touched'
>

function Field({
  className,
  orientation = 'vertical',
  ...props
}: OmitFromUnion<FieldStackProps, 'orientation'> & FieldStateProps & {
  orientation?: FieldOrientation
}): React.JSX.Element {
  return (
    <Stack
      width="full"
      render={<FieldPrimitive.Root />}
      role="group"
      data-slot="field"
      data-field="root"
      data-field-orientation={orientation}
      orientation={orientation === 'horizontal' ? 'horizontal' : 'vertical'}
      className={className}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      gap="sm"
      data-slot="field-content"
      data-field="content"
      className={className}
      {...props}
    />
  );
}

/** Groups a `FieldLabel` and a `FieldDescription` so they sit close together, apart from the control and the error. */
function FieldHeader({ className, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      gap="0"
      data-slot="field-header"
      data-field="header"
      className={className}
      {...props}
    />
  );
}

function FieldLabel({
  className,
  ...props
}: Omit<TextProps<'label'>, 'variant' | 'render'>): React.JSX.Element {
  return (
    <Text<'label'>
      variant="body"
      render={<FieldPrimitive.Label />}
      data-slot="field-label"
      data-field="label"
      className={cn('label', className)}
      {...props}
    />
  );
}

/**
 * A bordered card that is one `<label>` around a whole `Field`, so a click anywhere on it picks the control inside.
 * It is not a `FieldLabel`: Base UI labels must sit inside a `Field`, and the card wraps one.
 */
function FieldChoiceCard({
  className,
  ...props
}: OmitFromUnion<BoxProps<'label'>, 'render' | 'bleed' | 'width'>): React.JSX.Element {
  return (
    <Box<'label'>
      render={<label />}
      p="md"
      bordered
      radius="sm"
      width="full"
      data-slot="field-choice-card"
      data-field="choice-card"
      className={className}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      render={<Text variant="label" />}
      data-slot="field-label"
      data-field="title"
      className={className}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: Omit<TextProps, 'variant' | 'render'>): React.JSX.Element {
  return (
    <Text
      variant="description"
      render={<FieldPrimitive.Description />}
      data-slot="field-description"
      data-field="description"
      className={className}
      {...props}
    />
  );
}

/** The description of a `FieldSet`, under its title. A `FieldDescription` belongs inside a `Field`. */
function FieldSetDescription({ className, ...props }: Omit<TextProps, 'variant' | 'render'>): React.JSX.Element {
  return (
    <Text
      variant="description"
      render={<p />}
      data-slot="field-description"
      data-field="description"
      className={className}
      {...props}
    />
  );
}

function FieldSeparator({
  children,
  className,
  ...props
}: FieldStackProps & {
  children?: React.ReactNode
}): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      data-slot="field-separator"
      data-field="separator"
      className={className}
      {...props}
    >
      <Separator />
      {children ? <>
          <Text
            variant="body"
            emphasis="muted"
            align="center"
            data-slot="field-separator-content"
            data-field="separator-content"
          >
            {children}
          </Text>
          <Separator />
        </> : null}
    </Stack>
  );
}

type FieldMessage = { message?: string } | undefined

function fieldMessageEntry(error: FieldMessage): [string | undefined, FieldMessage] {
  return [error?.message, error];
}

function FieldErrorList({ errors }: { errors: FieldMessage[] }) {
  return (
    <Stack render={<ul />} gap="sm" data-field="error-list">
      {errors.map((error, index) =>
        error?.message && <li key={index}>{error.message}</li>
      )}
    </Stack>
  );
}

function fieldErrorContent(
  children: ReactNode,
  errors: FieldMessage[] | undefined,
): ReactNode {
  if (children) {
    return children;
  }
  if (!errors) {
    return null;
  }
  if (errors.length === 0) {
    return null;
  }

  const uniqueErrors = [...new Map(errors.map(fieldMessageEntry)).values()];
  if (uniqueErrors.length === 1) {
    return uniqueErrors[0]?.message;
  }
  return <FieldErrorList errors={uniqueErrors} />;
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: Omit<TextProps, 'variant' | 'tone' | 'render'> & {
  errors?: FieldMessage[]
}): React.JSX.Element | null {
  const content = fieldErrorContent(children, errors);

  if (!content) {
    return null;
  }

  // Field.Validity folds the Field's `invalid` prop into the validity, so the error follows the one state source.
  return (
    <FieldPrimitive.Validity>
      {({ validity }) => validity.valid === false
        ? (
            <Text
              variant="body"
              tone="destructive"
              render={<FieldPrimitive.Error match />}
              role="alert"
              data-slot="field-error"
              data-field="error"
              className={className}
              {...props}
            >
              {content}
            </Text>
          )
        : null}
    </FieldPrimitive.Validity>
  );
}

export {
  Field,
  FieldChoiceCard,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldHeader,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldSetDescription,
  FieldSetHeader,
  FieldSetTitle,
  FieldTitle,
};
export type { FieldOrientation, FieldSetProps, FieldSetTitleVariant, FieldStackProps, FieldStateProps };
