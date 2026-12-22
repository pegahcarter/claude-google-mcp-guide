import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so copies of the template work under any repository name.
export default defineConfig({ base: './', plugins: [react()] })
