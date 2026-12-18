import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// « npm run build »        -> dossier dist/ à mettre en ligne
// « npm run build:apercu » -> une seule page HTML autonome, pour montrer le site
export default defineConfig(({ mode }) =>
  mode === 'apercu'
    ? { plugins: [react(), viteSingleFile()], publicDir: false, build: { outDir: 'dist-apercu' } }
    : { plugins: [react()] }
)
