import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://servermikro.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
