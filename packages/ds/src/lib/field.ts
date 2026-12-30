/**
 * Attributes of a field-like control (input, textarea, select trigger, OTP slot, toolbar input). The skin they select
 * is styles/recipes/field-control.css; the paint is always the field emphasis, so only the size varies per control.
 */

/** A step of the control size scale, as `data-field-size` reads it. */
type FieldSize = 'xs' | 'sm' | 'md' | 'lg';

type FieldControlProps = {
  'data-field-control': 'root',
  'data-tone': 'base',
  'data-emphasis': 'field',
  'data-field-size': FieldSize | undefined,
};

/**
 * The attributes every field-like control sets. `size` is omitted when undefined, so a control that takes its size
 * from a parent (an OTP slot inside a sized Root) keeps inheriting it.
 */
function fieldControlProps(size?: FieldSize): FieldControlProps {
  return {
    'data-field-control': 'root',
    'data-tone': 'base',
    'data-emphasis': 'field',
    'data-field-size': size,
  };
}

export { fieldControlProps };
export type { FieldControlProps, FieldSize };
