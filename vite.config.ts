import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { STRIPPED_MODULES, strippedModule } from './scripts/strip-answers';

// VITE_SERVER_GRADING=on: Placement and Mock Test questions reach the browser without answers or explanations, and the
// database checks the answers (record_answers, migrations 8 and 16). Only turn it on once those migrations are installed.
function serverGrading(root: string): Plugin {
  return {
    name: 'levelup-server-grading', enforce: 'pre',
    async load(id) {
      const file = id.split('?')[0];
      if (!STRIPPED_MODULES.includes(path.relative(root, file).split(path.sep).join('/'))) return null;
      const { tsImport } = await import('tsx/esm/api');
      return strippedModule(await tsImport(pathToFileURL(file).href, import.meta.url));
    }
  };
}

export default defineConfig(({ mode }) => {
  const root = process.cwd(), on = loadEnv(mode, root, 'VITE_').VITE_SERVER_GRADING === 'on' || process.env.VITE_SERVER_GRADING === 'on';
  return {
    plugins: [react(), ...(on ? [serverGrading(root)] : [])],
    server: { host: true, port: 5173 },
    build: { outDir: 'dist', sourcemap: false }
  };
});
