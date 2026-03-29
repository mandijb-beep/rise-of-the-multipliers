import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f7f2ea',
        rosewood: '#6f4a4a',
        mauve: '#e8dce6',
        pine: '#3f5e4f',
        apricot: '#f3c9a6'
      },
      boxShadow: {
        soft: '0 10px 40px rgba(98, 65, 52, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
