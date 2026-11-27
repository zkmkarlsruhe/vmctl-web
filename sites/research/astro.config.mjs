// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// research.vmctl.org — pillar site. Static output, all assets self-hosted.
export default defineConfig({
  site: 'https://research.vmctl.org',
  outDir: '../../dist/research',
  integrations: [sitemap()],
});
