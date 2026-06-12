import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './services/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#17202a',
        community: {
          green: '#007f73',
          mint: '#dff8ee',
          amber: '#f8b133',
          coral: '#f26b5e',
          blue: '#2f6fbb',
        },
      },
      boxShadow: {
        soft: '0 18px 55px rgba(23, 32, 42, 0.10)',
      },
      animation: {
        floatIn: 'floatIn 650ms ease-out both',
        pulseSoft: 'pulseSoft 1.6s ease-in-out infinite',
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.55' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
