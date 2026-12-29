import path from 'node:path';

import { expect, test } from 'vitest';

import { classifyFile, findLegacyHooks } from './plugin.mjs';

test('derives the styles directory of a component on a Windows path', () => {
  expect(classifyFile(String.raw`C:\repo\packages\ui\src\components\x\X.css`, path.win32)).toEqual({
    kind: 'consumer',
    stylesDir: String.raw`C:\repo\packages\ui\src\styles`,
  });
});

test('derives the axis of a token file on a Windows path', () => {
  expect(classifyFile(String.raw`C:\repo\packages\ui\src\styles\theme\a.css`, path.win32)).toEqual({
    kind: 'token',
    axis: 'theme',
    stylesDir: String.raw`C:\repo\packages\ui\src\styles`,
  });
});

test('derives the layout axis of dimension.css on a POSIX path', () => {
  expect(classifyFile('/repo/packages/ds/src/styles/dimension.css', path.posix)).toEqual({
    kind: 'token',
    axis: 'layout',
    stylesDir: '/repo/packages/ds/src/styles',
  });
});

test('derives the theme axis of a swatches file on a POSIX path', () => {
  expect(classifyFile('/repo/packages/ds/src/styles/swatches/blue.css', path.posix)).toEqual({
    kind: 'token',
    axis: 'theme',
    stylesDir: '/repo/packages/ds/src/styles',
  });
});

test('classifies global.css as a consumer', () => {
  expect(classifyFile('/r/src/styles/global.css', path.posix)).toEqual({
    kind: 'consumer',
    stylesDir: '/r/src/styles',
  });
});

test('classifies utilities.css as a consumer that may select .dark', () => {
  expect(classifyFile('/r/src/styles/utilities.css', path.posix)).toEqual({
    kind: 'consumer',
    utilities: true,
    stylesDir: '/r/src/styles',
  });
});

test('classifies files under styles/recipes as consumers', () => {
  expect(classifyFile('/r/packages/ds/src/styles/recipes/action.css', path.posix)).toEqual({
    kind: 'consumer',
    recipe: true,
    stylesDir: '/r/packages/ds/src/styles',
  });
});

test('ignores unchecked style files and unrelated paths', () => {
  expect(classifyFile('/r/src/styles/appearance/p.css', path.posix)).toBeUndefined();
  expect(classifyFile('/r/src/styles/typography.css', path.posix)).toBeUndefined();
  expect(classifyFile('/r/src/styles/components.css', path.posix)).toBeUndefined();
  expect(classifyFile('/r/other/x.css', path.posix)).toBeUndefined();
});

test('finds classes and data-slot inside :is() and a nested selector', () => {
  expect(findLegacyHooks(':is(.toolbar, .toolbar-group) > [data-slot="select-trigger"]')).toEqual([
    '.toolbar',
    '.toolbar-group',
    '[data-slot]',
  ]);
  expect(findLegacyHooks('&.list-item:has(> .list-item-trigger)')).toEqual(['.list-item', '.list-item-trigger']);
});

test('accepts data-component attributes, states and other attributes', () => {
  expect(findLegacyHooks("[data-list='item'][aria-expanded='true']:not([data-disabled], :hover)")).toEqual([]);
});

test('does not read a dot inside an attribute value as a class', () => {
  expect(findLegacyHooks("[data-x='a.b']")).toEqual([]);
});
