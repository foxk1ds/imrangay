// Small rule set on purpose: real mistakes and unsafe code fail the check, style does not.
import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
export default [
  { ignores: ['dist/**', 'node_modules/**', 'public/**', 'supabase/functions/**'] },
  {
    files: ['**/*.{ts,tsx,js,mjs,mts}'],
    languageOptions: { parser: ts.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    plugins: { 'react-hooks': hooks, ts: ts.plugin },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', 'no-script-url': 'error',
      'no-debugger': 'error', 'no-dupe-keys': 'error', 'no-dupe-else-if': 'error', 'no-unreachable': 'error', 'no-constant-condition': ['error', { checkLoops: false }],
      'no-self-assign': 'error', 'no-unsafe-finally': 'error', 'use-isnan': 'error', 'valid-typeof': 'error', 'no-var': 'error',
      'no-restricted-syntax': ['error',
        { selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']", message: 'Text from people or AI must never be inserted as HTML.' },
        { selector: "AssignmentExpression[left.property.name=/^(innerHTML|outerHTML)$/]", message: 'Text from people or AI must never be inserted as HTML.' }]
    }
  },
  { files: ['src/**'], rules: { 'no-console': ['error', { allow: ['warn', 'error'] }] } }
];
