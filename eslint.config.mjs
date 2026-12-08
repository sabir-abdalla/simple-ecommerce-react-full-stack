import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';


export default [
  js.configs.recommended,
  react.configs.flat.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    settings: {
      react: {
        version: 'detect'
      }
    },
    rules: {
      'no-console': 'off'
    }
  }
];
