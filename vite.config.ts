import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import rawPlugin from 'vite-plugin-raw'
import glsl from "vite-plugin-glsl"

export default defineConfig({
  plugins: [
    react(),
    // rawPlugin({
    //   fileRegex: /\.glsl$/,
    // }),
    glsl()
  ],
  // optimizeDeps: {
  //   include: ['sheryjs'],
  // },
  // ssr: {
  //   noExternal: ['sheryjs'],
  // },
})
                