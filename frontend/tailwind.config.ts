import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        sp: {
          teal: '#177894',
          tealDark: '#116179',
          accent: '#F6A01A',
          gray: '#f5f7fa'
        }
      }
    }
  },
  plugins: []
}

export default config

