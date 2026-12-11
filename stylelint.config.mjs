import { DATA_HOOK_BASELINE } from './scripts/lint/stylelint/data-hook-baseline.mjs';

/**
 * Token axis and selector checks for `@workspace/ds` and `@workspace/ui`. Local only; CI does not run it.
 * Components read theme roles, never a raw color scale; `theme/` and `layout/` do not read each other.
 * Components select a part by its `data-<component>` attribute; files in the baseline have not migrated yet.
 */
export default {
  plugins: ['./scripts/lint/stylelint/plugin.mjs'],
  rules: {
    'octo/token-tier': true,
    'octo/no-theme-selector': true,
    'octo/data-hook-selector': true,
  },
  overrides: [
    {
      files: DATA_HOOK_BASELINE,
      rules: { 'octo/data-hook-selector': null },
    },
  ],
};
