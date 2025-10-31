// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import { globalIgnores } from 'eslint/config'

export default withNuxt({
  rules: {
    '@typescript-eslint/no-explicit-any': 'off'
  }
}, [globalIgnores(['./sdk/'])])
