// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        exportType: 'default',
        ref: true,
        svgo: false,
        titleProp: true,
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false,
                },
              },
            },
            {
              name: 'convertColors',
              params: {
                currentColor: true,
              },
            },
            'removeDimensions',
            'removeStyleElement',
          ],
        },
      },
      include: '**/*.svg',
    }),
  ],
  server: {
    port: 5175,
    host: true,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});