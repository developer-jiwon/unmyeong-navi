import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'unmyeong-navi',
  brand: {
    displayName: '운명나비',
    primaryColor: '#E8B730',
    icon: '',
  },
  webViewProps: {
    type: 'partner',
  },
  web: {
    host: 'localhost',
    port: 3000,
    commands: {
      dev: 'npx http-server dist -p 3000',
      build: 'node build.js',
    },
    outdir: 'dist',
  },
  permissions: [],
});
