import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    // project root is workspace root, source is in ./src
    root: '.',
    plugins: [react()],
    server: {
        port: 5176,
    },
})
