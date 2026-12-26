import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Architect of Reality',
      shortName: 'Axiom',
      description: 'Rewrite the laws of a five-by-five world.',
      bar: '#315b7d',
      paper: '#faf9f5',
    }),
  ],
})
