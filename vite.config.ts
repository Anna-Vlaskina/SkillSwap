// vite.config.ts - ПРАВИЛЬНЫЙ ВАРИАНТ
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        exportType: 'default', // Экспорт как React компоненты по умолчанию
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
            // Заменяем цвета на currentColor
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
      include: '**/*.svg', // Обрабатываем все SVG файлы/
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
