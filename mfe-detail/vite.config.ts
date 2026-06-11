import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    federation({
      name: 'mfeDetail',
      filename: 'remoteEntry.js',
      exposes: {
        './DetailPage': './src/pages/DetailPage.tsx',
      },
      shared: ['react', 'react-dom', '@tanstack/react-query'],
    }),
  ],
  server: { port: 3001 },
  build: {
    target: 'esnext',
    modulePreload: false,
    minify: false,
  },
})
