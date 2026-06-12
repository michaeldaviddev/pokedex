import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    federation({
      name: 'mfeHistory',
      filename: 'remoteEntry.js',
      exposes: {
        './HistoryPage': './src/pages/HistoryPage.tsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  server: { port: 3002 },
  build: {
    target: 'esnext',
    modulePreload: false,
    minify: false,
  },
})
