/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './assets/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd',
          400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9',
          800: '#5b21b6', 900: '#4c1d95'
        },
        dark: {
          50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1',
          400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155',
          800: '#1e293b', 900: '#0f172a', 950: '#020617'
        }
      },
      screens: { xs: '475px' }
    }
  },
  // Classes construites dynamiquement dans app.js (ProjectRenderer) :
  // bg-{color}-100, text-{color}-{600|800}, dark:bg-{color}-900/30, dark:text-{color}-300
  safelist: [
    {
      pattern: /^(bg|text)-(rose|green|blue|amber|purple|indigo)-(100|600|800)$/
    },
    {
      pattern: /^dark:(bg|text)-(rose|green|blue|amber|purple|indigo)-(300|900\/30)$/
    },
    {
      pattern: /^from-(rose|green|blue|amber|purple|indigo)-(400|500|600)$/
    },
    {
      pattern: /^to-(amber|emerald|indigo|orange|cyan|pink|purple)-(500|600)$/
    }
  ]
};
