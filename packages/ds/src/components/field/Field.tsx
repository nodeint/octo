'use client';

import type { ReactNode } from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Label } from '../label/Label';
import { Separator } from '../separator/Separator';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';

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
      render={<fieldset />}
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
}: React.ComponentProps<'legend'> & { variant?: FieldLegendVariant }): React.JSX.Element {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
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

function Field({
  className,
  orientation = 'vertical',
  ...props
}: OmitFromUnion<FieldStackProps, 'orientation'> & {
  orientation?: FieldOrientation
}): React.JSX.Element {
  return (
    <Stack
      width="full"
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
}: React.ComponentProps<typeof Label>): React.JSX.Element {
  return (
    <Label
      data-slot="field-label"
      className={cn('field-label', className)}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      data-slot="field-label"
      className={cn('field-title', className)}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return (
    <p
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
          <span
            className="field-separator-content"
            data-slot="field-separator-content"
          >
            {children}
          </span>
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
}: React.ComponentProps<'div'> & {
  errors?: FieldMessage[]
}): React.JSX.Element | null {
  const content = fieldErrorContent(children, errors);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn('field-error', className)}
      {...props}
    >
      {content}
    </div>
  );
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
};
export type { FieldLegendVariant, FieldOrientation, FieldSetProps, FieldStackProps };
