import tseslint from 'typescript-eslint';

const hardWaits = [
  { selector: "CallExpression[callee.property.name='waitForTimeout']", message: 'No hard waits.' },
  { selector: "CallExpression[callee.name='setTimeout']", message: 'No hard waits.' },
];

const specLocators = {
  selector: 'CallExpression[callee.property.name=/^(locator|getBy.+)$/]',
  message: 'Put locators in a page object.',
};

export default tseslint.config(
  { ignores: ['node_modules', 'playwright-report', 'test-results', '**/*.mjs'] },
  ...tseslint.configs.recommendedTypeChecked,
  { languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } } },
  { rules: { 'no-restricted-syntax': ['error', ...hardWaits] } },
  {
    files: ['tests/**/*.ts'],
    rules: { 'no-restricted-syntax': ['error', ...hardWaits, specLocators] },
  },
);
