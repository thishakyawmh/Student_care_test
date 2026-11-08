import type { Config } from 'tailwindcss';
import { studentCareTailwindPreset } from '../../packages/design-tokens/src/tailwind-preset';

const config: Config = {
  presets: [studentCareTailwindPreset as any],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/shared-ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;

