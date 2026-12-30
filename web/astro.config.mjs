import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://beginbegin.co.uk',
  image: { domains: ['cdn.sanity.io'] },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Oswald',
      cssVariable: '--font-oswald',
      weights: [400, 500, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
  ],
});
