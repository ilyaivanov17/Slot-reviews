import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://slot-reviews.com',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto'
  },
  compressHTML: true
});
