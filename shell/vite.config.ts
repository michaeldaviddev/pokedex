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
      name: 'shell',
      remotes: {
        mfeDetail: 'http://localhost:3001/assets/remoteEntry.js',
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
})
