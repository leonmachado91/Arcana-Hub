import nextConfig from 'eslint-config-next'

const config = [
  // Next.js recommended + TypeScript + core-web-vitals rules in flat config format.
  ...nextConfig,
  {
    // Ignore generated database types (binary-ish) that trip the parser.
    ignores: ['lib/database.types.ts'],
  },
]

export default config
