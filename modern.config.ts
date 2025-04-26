import { resolve } from 'node:path';
import { appTools, defineConfig } from '@modern-js/app-tools';

// https://modernjs.dev/en/configure/app/usage
export default defineConfig({
  runtime: {
    router: true,
  },
  server: {
    ssr: false,
    port: 23000,
  },
  output: {
    disableTsChecker: true,
    target: 'web',
    minify: false,
    distPath: {
      root: resolve(__dirname, '.build/dist'),
    },
    tempDir: resolve(__dirname, '.build/temp'),
  },
  plugins: [
    appTools({
      bundler: 'rspack', // Set to 'webpack' to enable webpack
    }),
  ],
});
