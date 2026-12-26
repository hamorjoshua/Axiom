import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'Perihelion',
      shortName: 'Axiom',
      description: 'The pilot with less elapsed time always moves next. A single burn may give away three moves.',
      bar: '#315b7d',
      paper: '#faf9f5',
    }),
  ],
})
