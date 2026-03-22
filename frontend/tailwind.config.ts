import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sidebar: '#171717',
        'chat-bg': '#212121',
        'input-bg': '#2f2f2f',
        border: '#404040',
      },
    },
  },
  plugins: [],
};

export default config;
