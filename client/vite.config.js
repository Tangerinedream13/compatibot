import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The vendor chunk (React, Chakra, Emotion, Framer Motion) is ~600 kB
    // minified / ~200 kB gzipped and cached for a year; the app chunk is ~30 kB.
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        // Libraries change far less often than app code, so give them their own
        // long-cached chunk: a deploy then only invalidates the small app chunk.
        codeSplitting: {
          groups: [{ name: 'vendor', test: /node_modules/ }],
        },
      },
    },
  },
})
