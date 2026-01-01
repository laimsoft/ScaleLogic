import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load environment variables (only VITE_* are exposed to client)
  loadEnv(mode, process.cwd(), '');

  return {
    // ✅ Required for GitHub Pages (must match repo name exactly)
    base: '/ScaleLogic/',

    server: {
      port: 3000,
      host: true,
    },

    plugins: [react()],

    // ✅ Keep alias if you are using @ imports
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
