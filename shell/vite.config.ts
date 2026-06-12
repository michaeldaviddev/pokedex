import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    federation({
      name: 'shell',
      remotes: {
        mfeDetail: 'http://localhost:3001/assets/remoteEntry.js',
        mfeHistory: 'http://localhost:3002/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', '@tanstack/react-query', 'zustand'],
    }),
  ],
})
