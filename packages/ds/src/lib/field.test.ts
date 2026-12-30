import { describe, expect, test } from 'vitest';

import { fieldControlProps } from './field';

describe('fieldControlProps', () => {
  test('sets the size when the control names one', () => {
    expect(fieldControlProps('sm')).toEqual({
      'data-field-control': 'root',
      'data-tone': 'base',
      'data-emphasis': 'field',
      'data-field-size': 'sm',
    });
  });

  test('leaves the size unset when the control takes it from a parent', () => {
    expect(fieldControlProps()['data-field-size']).toBeUndefined();
  });
});
