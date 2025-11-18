import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  
  // --- 1. React/Browser Configuration ---
  {
    files: ['**/*.{js,jsx}'],
    excludedFiles: ['server.js', 'src/hooks/useDarkMode.js'], // Optional: Exclude server/hook files if they cause issues
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser, // Browser environment
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },

  // 🚀 --- 2. Node.js Server Configuration (FIX) ---
  {
    files: ['server.js'], // Target only your server file
    languageOptions: {
      ecmaVersion: 2020,
      // 💥 CRITICAL FIX: Enable Node.js globals (like 'require')
      globals: globals.node, 
    },
    // Optional: Add recommended Node.js rules if needed
    // rules: {
    //   'no-console': 'off', 
    // },
  }
]);