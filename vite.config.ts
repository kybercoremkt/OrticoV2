import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Vital for using Gemini SDK in client-side Vite without errors
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
    },
  };
});