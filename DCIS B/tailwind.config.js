/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#0D0F1A',
          2: '#141627',
          3: '#1C1F35',
        },
        card: {
          DEFAULT: '#1E2140',
          2: '#252847',
        },
        brand: {
          purple: '#6C3FE8',
          blue: '#4F8EF7',
        },
        border: {
          DEFAULT: '#2E3260',
          2: '#3D4280',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6C3FE8, #4F8EF7)',
        'sidebar-gradient': 'linear-gradient(180deg, #0E1030 0%, #0D0F1A 100%)',
      },
    },
  },
  plugins: [],
}
