// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// exhibition.vmctl.org — pillar site. Static output, all assets self-hosted.
export default defineConfig({
  site: 'https://exhibition.vmctl.org',
  outDir: '../../dist/exhibition',
  integrations: [sitemap()],
});
