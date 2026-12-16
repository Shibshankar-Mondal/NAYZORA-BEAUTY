import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const rootDir = process.cwd();

  return {
    base: './',

    plugins: [
      {
        name: 'copy-static-nayzora-site',
        apply: 'build' as const,

        closeBundle() {
          const distDir = path.resolve(rootDir, 'dist');
          fs.mkdirSync(distDir, { recursive: true });

          // Copy all root HTML files
          for (const entry of fs.readdirSync(rootDir)) {
            if (entry.endsWith('.html')) {
              fs.copyFileSync(
                path.join(rootDir, entry),
                path.join(distDir, entry)
              );
            }
          }

          // Copy static folders
          for (const folder of ['css', 'js', 'assets']) {
            const srcFolder = path.join(rootDir, folder);
            const destFolder = path.join(distDir, folder);

            if (fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, {
                recursive: true,
                force: true
              });
            }
          }

          // Copy src/assets
          const srcGenAssets = path.join(rootDir, 'src', 'assets');
          const distGenAssets = path.join(distDir, 'src', 'assets');

          if (fs.existsSync(srcGenAssets)) {
            fs.cpSync(srcGenAssets, distGenAssets, {
              recursive: true,
              force: true
            });
          }
        }
      }
    ],

    server: {
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {}
    },

    preview: {
      allowedHosts: true
    }
  };
});