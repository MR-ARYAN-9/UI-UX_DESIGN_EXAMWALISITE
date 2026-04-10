import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        accent: '#22C55E',
        background: '#020617',
        surface: '#0F172A',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0, 0, 0, 0.15)',
        'soft-lg': '0 20px 40px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
export default config
