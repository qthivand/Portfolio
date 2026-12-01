import { defineConfig } from 'vite';
import { cpSync, existsSync } from 'node:fs';

// Copie le dossier docs/ (CV, rapports PDF) tel quel dans dist/ lors du build,
// pour que les liens /docs/... fonctionnent aussi sur la version construite.
const copyDocs = () => ({
  name: 'copy-docs',
  closeBundle() {
    if (existsSync('docs')) cpSync('docs', 'dist/docs', { recursive: true });
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [copyDocs()],
  server: {
    host: '0.0.0.0',
    hmr: true,
  },
});
