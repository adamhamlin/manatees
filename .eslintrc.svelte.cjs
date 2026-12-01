const { rules } = require('./.eslintrc.js');

module.exports = {
  parser: 'svelte-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 2022,
    sourceType: 'module',
    extraFileExtensions: ['.svelte'],
  },
  rules: {
    'no-restricted-properties': rules['no-restricted-properties'],
    'no-restricted-syntax': rules['no-restricted-syntax'],
  },
};
