// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// vmctl.org — family hub. Static output, no runtime, all assets self-hosted
// (family rule: no external CDNs/web fonts).
export default defineConfig({
  site: 'https://vmctl.org',
  outDir: '../../dist/hub',
  integrations: [sitemap()],
});
