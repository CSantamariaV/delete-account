import type { Config } from 'tailwindcss';
import { tailwindPlugin, getUDSContent } from '@yahoo/uds/tailwind/plugin';
import { defaultTokensConfig } from '@yahoo/uds/defaultTokensConfig';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    ...getUDSContent(),
  ],
  plugins: [
    tailwindPlugin({
      config: defaultTokensConfig,
    }),
  ],
};

export default config;
