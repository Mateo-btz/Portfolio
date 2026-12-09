import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Même dossier de sortie qu'avec Create React App, pour ne rien changer au déploiement
    outDir: 'build',
  },
});
