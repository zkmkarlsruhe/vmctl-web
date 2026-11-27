// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// autopsy.vmctl.org — pillar site. Static output, all assets self-hosted.
export default defineConfig({
  site: 'https://autopsy.vmctl.org',
  outDir: '../../dist/autopsy',
  integrations: [sitemap()],
});
