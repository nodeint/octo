'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import { Fieldset as FieldsetPrimitive } from '@base-ui/react/fieldset';

import type { OmitFromUnion } from '../../lib/paint';
import { Box } from '../box';
import { Stack } from '../stack';
import { Text } from '../text';

type Orientation = 'vertical' | 'horizontal' | 'responsive'
type SetTitleVariant = 'legend' | 'label'

/** `Field.Group` and the other stack parts fill their container, so they take no `bleed` and no `width`. */
type StackProps<Element extends React.ElementType = 'div'> = OmitFromUnion<
  Stack.Props<Element>,
  'bleed' | 'width'
>

/**
 * A group of related fields with a title, rendered as a `fieldset`. Pass `render` with a `Stack` to change its
 * spacing. Put a `Field.SetHeader` first in it.
 */
function Set({ className, render, ...props }: Set.Props): React.JSX.Element {
  return (
    <FieldsetPrimitive.Root
      data-field="set"
      className={className}
      render={render ?? <Stack render={<fieldset />} gap="xl" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Set.Props`
namespace Set {
  export type Props = FieldsetPrimitive.Root.Props;
}

/** The title of a `Field.Set`, rendered as its legend. Put it with a `Field.SetDescription` in a `Field.SetHeader`. */
function SetTitle({ className, variant = 'legend', render, ...props }: SetTitle.Props): React.JSX.Element {
  return (
    <FieldsetPrimitive.Legend
      data-field="set-title"
      className={className}
      render={render ?? <Text variant={variant === 'legend' ? 'body-lg' : 'body'} render={<div />} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.SetTitle.Props`
namespace SetTitle {
  export type Props = FieldsetPrimitive.Legend.Props & {
    variant?: SetTitleVariant
  };
}

/** Groups a `Field.SetTitle` and a `Field.SetDescription` so they sit closer than the fields of the set. */
function SetHeader({ className, ...props }: SetHeader.Props): React.JSX.Element {
  return <Stack gap="0" data-field="set-header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.SetHeader.Props`
namespace SetHeader {
  export type Props = StackProps;
}

/** The description of a `Field.Set`, under its title. A `Field.Description` belongs inside a `Field.Root`. */
function SetDescription({ className, ...props }: SetDescription.Props): React.JSX.Element {
  return (
    <Text
      variant="description"
      render={<p />}
      data-field="set-description"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.SetDescription.Props`
namespace SetDescription {
  export type Props = Omit<Text.Props, 'variant' | 'render'>;
}

function Group({ className, ...props }: Group.Props): React.JSX.Element {
  return (
    <Stack
      gap="md"
      width="full"
      data-field="group"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Group.Props`
namespace Group {
  export type Props = StackProps;
}

/**
 * A control with its label, description and error. It is a `Stack` by default, so `orientation` sets the stack
 * direction; pass `render` with a `Stack` to set its spacing. The field passes `invalid` and `disabled` to the control,
 * the label and the error, so set them here once and not on each part.
 */
function Root({
  className,
  orientation = 'vertical',
  render,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <FieldPrimitive.Root
      role="group"
      data-field="root"
      data-field-orientation={orientation}
      className={className}
      render={render ?? <Stack width="full" gap="sm" orientation={orientation === 'horizontal' ? 'horizontal' : 'vertical'} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Root.Props`
namespace Root {
  export type Props = FieldPrimitive.Root.Props & {
    orientation?: Orientation
  };
}

function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return (
    <Stack
      gap="sm"
      data-field="content"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Content.Props`
namespace Content {
  export type Props = Stack.Props;
}

/** Groups a `Field.Label` and a `Field.Description` close together, apart from the control and the error. */
function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return (
    <Stack
      gap="0"
      data-field="header"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Header.Props`
namespace Header {
  export type Props = Stack.Props;
}

function Label({ className, render, ...props }: Label.Props): React.JSX.Element {
  return (
    <FieldPrimitive.Label
      data-field="label"
      data-label="root"
      className={className}
      render={render ?? <Text variant="body" render={<label />} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Label.Props`
namespace Label {
  export type Props = FieldPrimitive.Label.Props;
}

/**
 * A bordered card that is one `<label>` around a whole `Field.Root`, so a click anywhere on it picks the control
 * inside. It is not a `Field.Label`: Base UI labels must sit inside a field, and the card wraps one.
 */
function ChoiceCard({ className, ...props }: ChoiceCard.Props): React.JSX.Element {
  return (
    <Box<'label'>
      render={<label />}
      p="md"
      bordered
      radius="sm"
      width="full"
      data-field="choice-card"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.ChoiceCard.Props`
namespace ChoiceCard {
  export type Props = OmitFromUnion<Box.Props<'label'>, 'render' | 'bleed' | 'width'>;
}

function Title({ className, render, ...props }: Title.Props): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      render={render ?? <Text variant="label" />}
      data-field="title"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Title.Props`
namespace Title {
  export type Props = Stack.Props;
}

function Description({ className, render, ...props }: Description.Props): React.JSX.Element {
  return (
    <FieldPrimitive.Description
      data-field="description"
      className={className}
      render={render ?? <Text variant="description" render={<p />} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Description.Props`
namespace Description {
  export type Props = FieldPrimitive.Description.Props;
}

/**
 * A row that divides fields, with an optional `Field.SeparatorContent` between two `Separator`s. The separators and
 * the content are the consumer's: `<Field.Separator><Separator /><Field.SeparatorContent>or</Field.SeparatorContent>
 * <Separator /></Field.Separator>`.
 */
function Separator({ className, ...props }: Separator.Props): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      data-field="separator"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Separator.Props`
namespace Separator {
  export type Props = StackProps;
}

/** The text in the middle of a `Field.Separator`. */
function SeparatorContent({ className, ...props }: SeparatorContent.Props): React.JSX.Element {
  return (
    <Text
      variant="body"
      emphasis="subtle"
      align="center"
      data-field="separator-content"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.SeparatorContent.Props`
namespace SeparatorContent {
  export type Props = Omit<Text.Props, 'variant' | 'render'>;
}

/** Several error messages as a bulleted list. Put it inside a `Field.Error`, with an `li` for each message. */
function ErrorList({ className, render, ...props }: ErrorList.Props): React.JSX.Element {
  return (
    <Stack
      render={render ?? <ul />}
      gap="sm"
      data-field="error-list"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.ErrorList.Props`
namespace ErrorList {
  export type Props = Stack.Props;
}

/**
 * The error message, shown while the field is invalid: `invalid` on the `Field.Root` or a failed validation.
 * It renders nothing while the field is valid.
 */
function Error({ className, render, match = true, ...props }: Error.Props): React.JSX.Element | null {
  // Field.Validity folds the Field's `invalid` prop into the validity, so the error follows the one state source.
  return (
    <FieldPrimitive.Validity>
      {({ validity }) => validity.valid === false
        ? (
            <FieldPrimitive.Error
              match={match}
              role="alert"
              data-field="error"
              className={className}
              render={render ?? <Text variant="body" tone="destructive" render={<div />} />}
              {...props}
            />
          )
        : null}
    </FieldPrimitive.Validity>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Field.Error.Props`
namespace Error {
  export type Props = FieldPrimitive.Error.Props;
}

export type { Orientation, SetTitleVariant };
export {
  ChoiceCard,
  Content,
  Description,
  Error,
  ErrorList,
  Group,
  Header,
  Label,
  Root,
  Separator,
  SeparatorContent,
  Set,
  SetDescription,
  SetHeader,
  SetTitle,
  Title,
};
