'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import { Fieldset as FieldsetPrimitive } from '@base-ui/react/fieldset';
import type { ReactNode } from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Separator } from '../separator/Separator';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';
import { Text, type TextProps } from '../text/Text';

type FieldOrientation = 'vertical' | 'horizontal' | 'responsive'
type FieldLegendVariant = 'legend' | 'label'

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

function FieldSet({ className, ...props }: FieldSetProps): React.JSX.Element {
  return (
    <Stack<'fieldset'>
      gap="md"
      render={<FieldsetPrimitive.Root />}
      data-slot="field-set"
      className={cn('field-set', className)}
      {...props}
    />
  );
}

function FieldLegend({
  className,
  variant = 'legend',
  ...props
}: Omit<TextProps, 'variant' | 'render'> & { variant?: FieldLegendVariant }): React.JSX.Element {
  return (
    <Text
      variant={variant === 'legend' ? 'body-lg' : 'body'}
      render={<FieldsetPrimitive.Legend />}
      data-slot="field-legend"
      data-legend-variant={variant}
      className={cn('field-legend', className)}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: FieldStackProps): React.JSX.Element {
  return (
    <Stack
      gap="lg"
      width="full"
      data-slot="field-group"
      className={cn('field-group', className)}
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
      data-field-orientation={orientation}
      orientation={orientation === 'horizontal' ? 'horizontal' : 'vertical'}
      className={cn('field', className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      gap="xs"
      data-slot="field-content"
      className={cn('field-content', className)}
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
      className={cn('label', 'field-label', className)}
      {...props}
    />
  );
}

/**
 * A bordered card that is one `<label>` around a whole `Field`, so a click anywhere on it picks the control inside.
 * It is not a `FieldLabel`: Base UI labels must sit inside a `Field`, and the card wraps one.
 */
function FieldChoiceCard({ className, ...props }: Omit<TextProps<'label'>, 'variant' | 'render'>): React.JSX.Element {
  return (
    <Text<'label'>
      variant="body"
      render={<label />}
      data-slot="field-choice-card"
      className={cn('label', 'field-choice-card', className)}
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
      className={cn('field-title', className)}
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
      className={cn('field-description', className)}
      {...props}
    />
  );
}

/** The description of a `FieldSet`, under its legend. A `FieldDescription` belongs inside a `Field`. */
function FieldSetDescription({ className, ...props }: Omit<TextProps, 'variant' | 'render'>): React.JSX.Element {
  return (
    <Text
      variant="description"
      render={<p />}
      data-slot="field-description"
      className={cn('field-description', className)}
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
      className={cn('field-separator', className)}
      {...props}
    >
      <Separator />
      {children ? <>
          <Text
            variant="body"
            toneLevel="muted"
            align="center"
            data-slot="field-separator-content"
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
    <Stack render={<ul />} gap="xs" className="field-error-list">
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
              className={cn('field-error', className)}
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
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldSetDescription,
  FieldTitle,
};
export type { FieldLegendVariant, FieldOrientation, FieldSetProps, FieldStackProps, FieldStateProps };
