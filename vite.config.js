import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000, // Your desired port
    allowedHosts: [
      'polite-schools-run.loca.lt', // Add your LocalTunnel domain here
      // You can add more allowed hosts if needed
    ],
  },
  plugins: [react()],
});
