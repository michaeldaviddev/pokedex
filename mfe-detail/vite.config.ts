import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// import babel from '@rolldown/plugin-babel'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    // babel({ presets: [reactCompilerPreset()] }),
    federation({
      name: 'mfeDetail',
      filename: 'remoteEntry.js',
      exposes: {
        './DetailPage': './src/pages/DetailPage.tsx',
      },
      /* shared: {
        react: { 
          singleton: true, 
          requiredVersion: '^19.2.6',
          eager: true,
        },
        'react-dom': { 
          singleton: true, 
          requiredVersion: '^19.2.6',
          eager: true,
        },
      } as any, */
      shared: ['react', 'react-dom'],
    }),
  ],
  server: { port: 3001 },
  build: {
    target: 'esnext',
    modulePreload: false,
    minify: false,
  },
})
