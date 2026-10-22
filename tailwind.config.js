/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        background1: 'rgba(20, 20, 25, 0.75)',
        shadow1: '0px 7px 14px rgba(0, 0, 0, .35), 0px 0px 3.12708px rgba(0, 0, 0, .45), 0px 0px .931014px rgba(0, 0, 0, .55)',
        shadow2: '0 0 0 1px rgba(255,255,255,0.08)',
        border1: 'rgba(255,255,255,0.12)',
        border2: 'rgba(255,255,255,0.08)',
        text1: '#f0f0f5',
        text2: '#c7c7d4',
        glass: 'rgba(255,255,255,0.05)',
        glassBorder: 'rgba(255,255,255,0.1)',
      },
    },
    borderWidth: {
      '0.5': '0.5px',
    },
  },
  plugins: [],
};
