import { defineConfig } from 'vite'

export default defineConfig({
    publicDir: 'static',
    build: { outDir: 'public', sourcemap: false },
    server: { proxy: { '/sport-sections': 'http://localhost:3000' } },
})
