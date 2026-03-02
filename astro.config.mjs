// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    build: {
      // Inline small assets to reduce HTTP requests
      assetsInlineLimit: 4096,
      // Enable CSS code splitting
      cssCodeSplit: true,
      // Optimize chunk splitting
      rollupOptions: {
        output: {
          // Separate vendor chunks for better caching
          manualChunks: {
            'anime': ['animejs'],
            'lenis': ['lenis'],
          },
        },
      },
    },
  },
  build: {
    // Inline stylesheets under 4KB for faster FCP
    inlineStylesheets: 'auto',
  },
  image: {
    // Optimize image quality for smaller files
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        limitInputPixels: false,
      },
    },
  },
  compressHTML: true,
});
