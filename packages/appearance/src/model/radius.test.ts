import { describe, expect, test } from 'vitest';

import { findRadius, toRadiusChange } from './radius';

describe('findRadius', () => {
  test.each(['small', 'default', 'large', 'pill'] as const)('finds the %s preset it applied', (radius) => {
    expect(findRadius(toRadiusChange(radius))).toBe(radius);
  });

  test('matches no preset for a mix of radii', () => {
    expect(findRadius({ surfaceRadius: 'small', controlRadius: 'pill' })).toBeNull();
  });
});
