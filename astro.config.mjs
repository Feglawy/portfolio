import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Static output: works on Cloudflare Pages with no adapter.
export default defineConfig({
  integrations: [react()],
});
